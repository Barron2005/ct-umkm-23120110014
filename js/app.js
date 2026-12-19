/*
 * app.js: aplikasi stok toko kelontong.
 * Alurnya selalu sama:  STATE (data)  ->  RENDER (tampilan)  ->  EVENTS (aksi pengguna)
 * Setiap aksi mengubah data lewat db, lalu memanggil loadData() dan render() lagi.
 * Perhitungan dan pemeriksaan input ada di js/stok.js (tanpa DOM, supaya bisa diuji).
 */

// ===== 1. PENGATURAN =====
const db = CTStorage.open('kelontong-23120110014');
const BARANG = 'barang';        // koleksi BARANG di docs/03
const RIWAYAT = 'catatan_stok'; // koleksi CATATAN_STOK di docs/03
const SAMPLE_URL = 'data/sample.json';

// ===== 2. STATE =====
const state = {
  barang: [],  // salinan koleksi barang dari db
  riwayat: [], // salinan koleksi catatan_stok dari db
};

// Elemen halaman yang dipakai berulang kali
const el = {
  stokForm: document.getElementById('stok-form'),
  stokKode: document.getElementById('stok-kode'),
  stokJenis: document.getElementById('stok-jenis'),
  stokJumlah: document.getElementById('stok-jumlah'),
  stokError: document.getElementById('stok-error'),
  barangForm: document.getElementById('barang-form'),
  barangKode: document.getElementById('barang-kode'),
  barangNama: document.getElementById('barang-nama'),
  barangStok: document.getElementById('barang-stok'),
  barangBatas: document.getElementById('barang-batas'),
  barangError: document.getElementById('barang-error'),
  peringatanList: document.getElementById('peringatan-list'),
  peringatanCount: document.getElementById('peringatan-count'),
  peringatanEmpty: document.getElementById('peringatan-empty'),
  peringatanError: document.getElementById('peringatan-error'),
  barangList: document.getElementById('barang-list'),
  barangCount: document.getElementById('barang-count'),
  barangEmpty: document.getElementById('barang-empty'),
  riwayatList: document.getElementById('riwayat-list'),
  riwayatEmpty: document.getElementById('riwayat-empty'),
  exportBtn: document.getElementById('export-btn'),
  importBtn: document.getElementById('import-btn'),
  fileInput: document.getElementById('import-file'),
  resetBtn: document.getElementById('reset-btn'),
  status: document.getElementById('status'),
};

// Data dari file impor bisa tidak lengkap atau salah tipe.
// Dua fungsi ini memastikan setiap data punya atribut dengan tipe yang benar.
function toBarang(item) {
  return {
    id: item.id,
    kodeBarang: typeof item.kodeBarang === 'string' ? item.kodeBarang : '',
    nama: typeof item.nama === 'string' ? item.nama : '',
    stok: Number.isInteger(item.stok) ? item.stok : 0,
    batasMinimum: Number.isInteger(item.batasMinimum) ? item.batasMinimum : null,
  };
}

function toRiwayat(item) {
  return {
    id: item.id,
    kodeBarang: typeof item.kodeBarang === 'string' ? item.kodeBarang : '',
    jenis: typeof item.jenis === 'string' ? item.jenis : '',
    jumlah: Number.isInteger(item.jumlah) ? item.jumlah : 0,
    tanggal: typeof item.tanggal === 'string' ? item.tanggal : '',
  };
}

function loadData() {
  state.barang = db.list(BARANG).map(toBarang);
  state.riwayat = db.list(RIWAYAT).map(toRiwayat);
}

function hariIni() {
  const d = new Date();
  const dua = (n) => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + dua(d.getMonth() + 1) + '-' + dua(d.getDate());
}

// ===== 3. RENDER =====
function render() {
  renderPeringatan();
  renderBarang();
  renderPilihanBarang();
  renderRiwayat();
}

// FW2: peringatan stok habis atau menipis (perhitungannya ada di cekPeringatan, js/stok.js)
function renderPeringatan() {
  const hasil = cekPeringatan(state.barang);
  el.peringatanError.hidden = hasil.ok;
  if (!hasil.ok) {
    el.peringatanError.textContent = hasil.pesan;
    el.peringatanList.replaceChildren();
    el.peringatanEmpty.hidden = true;
    el.peringatanCount.textContent = '';
    return;
  }
  el.peringatanList.replaceChildren(...hasil.peringatan.map(renderItemPeringatan));
  el.peringatanEmpty.hidden = hasil.peringatan.length > 0;
  el.peringatanCount.textContent = hasil.peringatan.length + ' barang';
}

function renderItemPeringatan(item) {
  const li = document.createElement('li');
  li.className = 'note is-' + item.tingkat;
  const text = document.createElement('div');
  const title = document.createElement('h3');
  title.className = 'note-title';
  title.textContent = item.nama + ' (' + item.kodeBarang + ') - ' + (item.tingkat === 'habis' ? 'HABIS' : 'Menipis');
  const info = document.createElement('p');
  info.className = 'note-body';
  info.textContent = 'Stok: ' + item.stok + ' · Batas minimum: ' + item.batasMinimum;
  text.append(title, info);
  li.append(text);
  return li;
}

// textContent (bukan innerHTML) supaya isi data tidak dijalankan sebagai HTML
function renderBarang() {
  el.barangList.replaceChildren(...state.barang.map(renderItemBarang));
  el.barangEmpty.hidden = state.barang.length > 0;
  el.barangCount.textContent = state.barang.length + ' barang';
}

function renderItemBarang(barang) {
  const li = document.createElement('li');
  li.className = 'note';
  const text = document.createElement('div');
  const title = document.createElement('h3');
  title.className = 'note-title';
  title.textContent = barang.nama + ' (' + barang.kodeBarang + ')';
  const info = document.createElement('p');
  info.className = 'note-body';
  const batas = barang.batasMinimum === null ? '-' : barang.batasMinimum;
  info.textContent = 'Stok: ' + barang.stok + ' · Batas minimum: ' + batas;
  text.append(title, info);
  li.append(text);
  return li;
}

// Daftar pilihan barang di formulir catat stok. Pilihan yang sedang dipilih dipertahankan.
function renderPilihanBarang() {
  const dipilih = el.stokKode.value;
  const pilihan = state.barang.map((barang) => {
    const option = document.createElement('option');
    option.value = barang.kodeBarang;
    option.textContent = barang.kodeBarang + ' - ' + barang.nama;
    return option;
  });
  el.stokKode.replaceChildren(...pilihan);
  if (state.barang.some((barang) => barang.kodeBarang === dipilih)) {
    el.stokKode.value = dipilih;
  }
}

function renderRiwayat() {
  const urut = state.riwayat.slice().reverse(); // terbaru di atas
  el.riwayatList.replaceChildren(...urut.map(renderItemRiwayat));
  el.riwayatEmpty.hidden = urut.length > 0;
}

function renderItemRiwayat(catatan) {
  const barang = state.barang.find((b) => b.kodeBarang === catatan.kodeBarang);
  const nama = barang ? barang.nama : catatan.kodeBarang;
  const tanda = catatan.jenis === 'masuk' ? '+' : '-';

  const li = document.createElement('li');
  li.className = 'note';
  const text = document.createElement('div');
  const title = document.createElement('h3');
  title.className = 'note-title';
  title.textContent = nama + ': ' + tanda + catatan.jumlah;
  const info = document.createElement('p');
  info.className = 'note-body';
  info.textContent = catatan.tanggal + ' · ' + catatan.jenis;
  text.append(title, info);
  li.append(text);
  return li;
}

let statusTimer;
function showStatus(message, type) {
  clearTimeout(statusTimer);
  el.status.textContent = message;
  el.status.className = 'status' + (type ? ' is-' + type : '');
  const ms = type === 'error' ? 8000 : 4000; // pesan error tampil lebih lama
  statusTimer = setTimeout(() => { el.status.textContent = ''; }, ms);
}

// Error tampil di layar (untuk pengguna) dan di Console (untuk kamu saat debugging)
function showError(context, err) {
  console.error(context, err);
  showStatus(context + ' ' + err.message, 'error');
}

// Pesan salah di bawah isian formulir. Pesan kosong = sembunyikan.
function showFieldError(p, input, message) {
  p.textContent = message;
  p.hidden = message === '';
  input.setAttribute('aria-invalid', String(message !== ''));
}

// ===== 4. AKSI =====
// FW1: catat stok masuk atau keluar
function saveStok() {
  const kodeBarang = el.stokKode.value;
  const jenis = el.stokJenis.value;
  const jumlah = keAngka(el.stokJumlah.value);
  const barang = state.barang.find((b) => b.kodeBarang === kodeBarang) || null;

  const hasil = catatStok(barang, jenis, jumlah); // pemeriksaan dan hitungan ada di stok.js
  if (!hasil.ok) {
    showFieldError(el.stokError, el.stokJumlah, hasil.pesan);
    el.stokJumlah.focus();
    return;
  }
  showFieldError(el.stokError, el.stokJumlah, '');

  db.update(BARANG, barang.id, { stok: hasil.stokBaru });
  db.create(RIWAYAT, { kodeBarang: kodeBarang, jenis: jenis, jumlah: jumlah, tanggal: hariIni() });

  el.stokForm.reset();
  loadData();
  render();
  showStatus('Stok ' + barang.nama + ' sekarang ' + hasil.stokBaru + '.', 'success');
}

function saveBarang() {
  const hasil = cekBarangBaru({
    kodeBarang: el.barangKode.value,
    nama: el.barangNama.value,
    stok: el.barangStok.value,
    batasMinimum: el.barangBatas.value,
  }, state.barang);
  if (!hasil.ok) {
    showFieldError(el.barangError, el.barangKode, hasil.pesan);
    el.barangKode.focus();
    return;
  }
  showFieldError(el.barangError, el.barangKode, '');

  db.create(BARANG, hasil.barang);
  el.barangForm.reset();
  loadData();
  render();
  showStatus('Barang ' + hasil.barang.nama + ' ditambahkan.', 'success');
}

function resetForms() {
  el.stokForm.reset();
  el.barangForm.reset();
  showFieldError(el.stokError, el.stokJumlah, '');
  showFieldError(el.barangError, el.barangKode, '');
}

function readImportFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      db.importJSON(reader.result);
    } catch (err) {
      showError('Impor dibatalkan.', err); // data lama tetap utuh
      return;
    }
    resetForms();
    loadData();
    render();
    showStatus('Impor berhasil: ' + state.barang.length + ' barang.', 'success');
  };
  reader.onerror = () => showError('Impor dibatalkan.', new Error('File tidak bisa dibaca.'));
  reader.readAsText(file);
}

// Mengambil teks data/sample.json. Hasilnya null kalau browser tidak bisa mengambil
// file itu, misalnya karena index.html dibuka langsung (file://) atau file tidak ada.
async function fetchSampleText() {
  if (location.protocol === 'file:') return null; // file://: browser memblokir fetch, jadi tidak dicoba
  try {
    const response = await fetch(SAMPLE_URL);
    if (response.ok) return await response.text();
    console.warn(SAMPLE_URL + ' tidak bisa diambil (status ' + response.status + ').');
  } catch (err) {
    console.warn(SAMPLE_URL + ' tidak bisa diambil.', err);
  }
  return null;
}

async function resetSample() {
  if (!confirm('Semua data diganti dengan data contoh. Lanjutkan?')) return;
  const text = await fetchSampleText();
  if (text === null) {
    showStatus('Data contoh hanya bisa dimuat lewat server lokal atau situs online, bukan file://.', 'error');
    return;
  }
  try {
    db.importJSON(text); // JSON rusak, bentuk salah, atau penyimpanan penuh: pesan dari storage.js
  } catch (err) {
    showError('Data contoh tidak dimuat.', err);
    return;
  }
  resetForms();
  loadData();
  render();
  showStatus('Data contoh dimuat ulang.', 'success');
}

// Wrapper: error dari db (misalnya penyimpanan penuh) tampil sebagai pesan, bukan crash
function safely(action) {
  return (...args) => {
    try {
      return action(...args);
    } catch (err) {
      showError('Gagal.', err);
    }
  };
}

// ===== 5. EVENTS =====
el.stokForm.addEventListener('submit', (event) => {
  event.preventDefault();
  safely(saveStok)();
});
el.barangForm.addEventListener('submit', (event) => {
  event.preventDefault();
  safely(saveBarang)();
});
el.exportBtn.addEventListener('click', safely(() => {
  db.downloadJSON(db.prefix + '-data.json');
  showStatus('File ' + db.prefix + '-data.json diunduh.', 'success');
}));
el.importBtn.addEventListener('click', () => el.fileInput.click());
el.fileInput.addEventListener('change', () => {
  const file = el.fileInput.files[0];
  el.fileInput.value = ''; // supaya file yang sama bisa dipilih lagi
  if (file && confirm('Impor akan mengganti semua data dengan isi file. Lanjutkan?')) {
    readImportFile(file);
  }
});
el.resetBtn.addEventListener('click', resetSample);

// ===== FITUR KAMU =====
// FW2 (peringatan stok di bawah batas minimum) ditambahkan di sini pada langkah berikutnya.

// ===== 6. MULAI =====
async function start() {
  loadData();
  render();
  const text = await fetchSampleText();
  if (text === null) return; // file:// atau sample.json tidak ada: lanjut tanpa data contoh
  try {
    if (db.seedOnce(CTStorage.parseJSON(text))) { // hanya pada kunjungan pertama
      loadData();
      render();
    }
  } catch (err) {
    showError('Data contoh tidak dimuat.', err);
  }
}
start();