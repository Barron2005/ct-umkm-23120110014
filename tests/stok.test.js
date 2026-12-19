// Jalankan dari folder repo: node tests/stok.test.js
const assert = require('node:assert');
const { keAngka, catatStok, cekBarangBaru, cekPeringatan } = require('../js/stok.js');

const minyak = { kodeBarang: 'MGR1L', stok: 5 };

// Kasus normal
assert.deepStrictEqual(catatStok(minyak, 'masuk', 3), { ok: true, stokBaru: 8 });
assert.deepStrictEqual(catatStok(minyak, 'keluar', 2), { ok: true, stokBaru: 3 });
assert.deepStrictEqual(catatStok(minyak, 'keluar', 5), { ok: true, stokBaru: 0 }); // tepat habis, masih boleh

// Kasus tepi (samakan dengan tabel K1 sampai K4 di docs/04)
assert.strictEqual(catatStok(null, 'masuk', 1).ok, false);       // kode barang tidak ada
assert.strictEqual(catatStok(minyak, 'pindah', 1).ok, false);    // jenis tidak valid
assert.strictEqual(catatStok(minyak, 'masuk', 0).ok, false);     // jumlah nol
assert.strictEqual(catatStok(minyak, 'masuk', -2).ok, false);    // jumlah negatif
assert.strictEqual(catatStok(minyak, 'masuk', 2.5).ok, false);   // jumlah bukan bilangan bulat
assert.strictEqual(catatStok(minyak, 'masuk', keAngka('')).ok, false); // isian kosong
assert.strictEqual(catatStok(minyak, 'keluar', 6).ok, false);    // keluar lebih banyak dari stok
assert.strictEqual(minyak.stok, 5);                              // data asli tidak berubah

// Tambah barang
const ada = [{ kodeBarang: 'GLA05' }];
assert.strictEqual(cekBarangBaru({ kodeBarang: ' kps01 ', nama: 'Kopi sachet', stok: '4', batasMinimum: '5' }, ada).barang.kodeBarang, 'KPS01');
assert.strictEqual(cekBarangBaru({ kodeBarang: 'gla05', nama: 'Gula', stok: '1', batasMinimum: '1' }, ada).ok, false); // kode kembar
assert.strictEqual(cekBarangBaru({ kodeBarang: 'X1', nama: '', stok: '1', batasMinimum: '1' }, ada).ok, false);        // nama kosong
assert.strictEqual(cekBarangBaru({ kodeBarang: 'X1', nama: 'Teh', stok: '', batasMinimum: '1' }, ada).ok, false);      // stok kosong
assert.strictEqual(cekBarangBaru({ kodeBarang: 'X1', nama: 'Teh', stok: '1', batasMinimum: '-1' }, ada).ok, false);    // batas negatif

// FW2: peringatan stok (data sama dengan uji tangan di docs/04)
const gudang = [
  { kodeBarang: 'MGR1L', nama: 'Minyak goreng 1L', stok: 0, batasMinimum: 6 },
  { kodeBarang: 'GLA05', nama: 'Gula pasir kemasan kecil', stok: 6, batasMinimum: 6 },
  { kodeBarang: 'KPS01', nama: 'Kopi sachet', stok: 4, batasMinimum: 5 },
];
const hasil = cekPeringatan(gudang);
assert.strictEqual(hasil.ok, true);
assert.deepStrictEqual(hasil.peringatan.map((p) => p.kodeBarang + ':' + p.tingkat), ['MGR1L:habis', 'KPS01:menipis']);
assert.deepStrictEqual(cekPeringatan([]), { ok: true, peringatan: [] });                  // daftar kosong
assert.deepStrictEqual(cekPeringatan([{ kodeBarang: 'A', nama: 'A', stok: 6, batasMinimum: 6 }]).peringatan, []); // stok = batas: aman
assert.strictEqual(cekPeringatan([{ kodeBarang: 'A', nama: 'A', stok: 1, batasMinimum: null }]).ok, false);       // batas belum diatur
assert.strictEqual(cekPeringatan([{ kodeBarang: 'A', nama: 'A', stok: 1, batasMinimum: -1 }]).ok, false);        // batas negatif
assert.strictEqual(cekPeringatan([{ kodeBarang: 'A', nama: 'A', stok: 0, batasMinimum: 0 }]).peringatan[0].tingkat, 'habis'); // stok 0 selalu habis

console.log('Semua tes lulus.');