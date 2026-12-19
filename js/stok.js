/*
 * stok.js: perhitungan dan pemeriksaan input untuk FW1 (tanpa DOM).
 * Nama atribut sama dengan docs/03: kodeBarang, nama, stok, batasMinimum, jenis, jumlah.
 * Urutan cek di catatStok sama dengan flowchart docs/04.
 */

// Mengubah teks isian jadi angka. Isian kosong menjadi NaN (bukan 0).
function keAngka(teks) {
  const t = String(teks).trim();
  return t === '' ? NaN : Number(t);
}

// FW1: memeriksa satu catatan stok dan menghitung stok barunya.
// Tidak mengubah data apa pun. Hasil: { ok: true, stokBaru } atau { ok: false, pesan }.
function catatStok(barang, jenis, jumlah) {
  if (!barang) return { ok: false, pesan: 'Kode barang tidak ditemukan.' };
  if (jenis !== 'masuk' && jenis !== 'keluar') {
    return { ok: false, pesan: 'Jenis harus masuk atau keluar.' };
  }
  if (!Number.isInteger(jumlah) || jumlah < 1) {
    return { ok: false, pesan: 'Jumlah harus bilangan bulat minimal 1.' };
  }
  if (jenis === 'keluar' && jumlah > barang.stok) {
    return { ok: false, pesan: 'Stok tidak cukup, tersisa ' + barang.stok + '.' };
  }
  const stokBaru = jenis === 'masuk' ? barang.stok + jumlah : barang.stok - jumlah;
  return { ok: true, stokBaru: stokBaru };
}

// Memeriksa isian formulir "Tambah barang". Hasil: { ok: true, barang } atau { ok: false, pesan }.
function cekBarangBaru(input, daftarBarang) {
  const kodeBarang = String(input.kodeBarang || '').trim().toUpperCase();
  const nama = String(input.nama || '').trim();
  const stok = keAngka(input.stok);
  const batasMinimum = keAngka(input.batasMinimum);
  if (kodeBarang === '') return { ok: false, pesan: 'Kode barang wajib diisi.' };
  if (daftarBarang.some(function (b) { return b.kodeBarang === kodeBarang; })) {
    return { ok: false, pesan: 'Kode barang ' + kodeBarang + ' sudah dipakai.' };
  }
  if (nama === '') return { ok: false, pesan: 'Nama barang wajib diisi.' };
  if (!Number.isInteger(stok) || stok < 0) {
    return { ok: false, pesan: 'Stok awal harus bilangan bulat, minimal 0.' };
  }
  if (!Number.isInteger(batasMinimum) || batasMinimum < 0) {
    return { ok: false, pesan: 'Batas minimum harus bilangan bulat, minimal 0.' };
  }
  return { ok: true, barang: { kodeBarang: kodeBarang, nama: nama, stok: stok, batasMinimum: batasMinimum } };
}

// FW2: mencari barang yang stoknya habis atau di bawah batas minimum.
// Tidak mengubah data. Hasil: { ok: true, peringatan: [...] } atau { ok: false, pesan }.
// habis = stok 0. menipis = stok lebih kecil dari batasMinimum (sama dengan batas belum menipis).
function cekPeringatan(daftarBarang) {
  const peringatan = [];
  for (const barang of daftarBarang) {
    if (!Number.isInteger(barang.batasMinimum) || barang.batasMinimum < 0) {
      return { ok: false, pesan: 'Batas minimum barang ' + barang.kodeBarang + ' belum diatur atau negatif.' };
    }
    let tingkat = null;
    if (barang.stok === 0) tingkat = 'habis';
    else if (barang.stok < barang.batasMinimum) tingkat = 'menipis';
    if (tingkat !== null) {
      peringatan.push({
        kodeBarang: barang.kodeBarang,
        nama: barang.nama,
        stok: barang.stok,
        batasMinimum: barang.batasMinimum,
        tingkat: tingkat,
      });
    }
  }
  return { ok: true, peringatan: peringatan };
}

// Di browser, fungsi di atas langsung dipakai app.js. Di Node, diambil lewat require().
if (typeof module !== 'undefined') module.exports = { keAngka, catatStok, cekBarangBaru, cekPeringatan };