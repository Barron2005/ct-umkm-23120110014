# 05 · Pengujian

**Minggu:** PAS−2 · **Dinilai di:** PAS, kriteria *Pengujian* (15 poin)

> [!TIP]
> **Pilar CT yang dilatih: Evaluation.** Kamu membuktikan aplikasi bekerja dengan menjalankannya, bukan dengan yakin. Kasus uji yang gagal bukan aib; kasus uji gagal yang tidak ditindaklanjuti adalah masalah.

## 1. Yang harus ada

- [ ] **Minimal 5 kasus uji** dalam tabel dengan kolom: ID · Fitur · Langkah/Input · Hasil yang diharapkan · Hasil aktual · Lulus/Gagal · Tindak lanjut.
- [ ] **Minimal 2 kasus tepi atau ekstrem**, ditandai `(tepi)` atau `(ekstrem)` di kolom Fitur.
- [ ] **Setiap FW punya minimal 1 kasus uji.**
- [ ] **Setiap kasus Gagal punya tindak lanjut**: penyebab, perbaikan (dengan commit), dan hasil uji ulang. Kalau belum diperbaiki, tulis alasannya.

Hasil aktual ditulis setelah menjalankan aplikasi di link live, dan baris "Lingkungan uji" membantu dosen mengulang ujimu. Keduanya adalah cara kerja yang diharapkan (lihat bagian 2), bukan butir minimum terpisah.

## 2. Cara mengerjakan

1. **Ambil bahan dari `04-algorithm.md`.** Setiap kasus tepi di sana adalah calon kasus uji. Tambahkan satu kasus "jalur normal" per FW.
2. **Tulis hasil yang diharapkan sebelum menjalankan aplikasi.** Kalau ditulis sesudahnya, kamu cenderung menyesuaikan dengan apa yang muncul.
3. **Langkah harus bisa diulang orang lain.** Tulis data persis yang dimasukkan dan tombol yang diklik, bukan "isi form dengan benar".
4. **Uji di link live, di HP kalau bisa.** Hasil aktual berasal dari menjalankan aplikasi di link live (Netlify), bukan disalin dari hasil yang diharapkan. Tulis link, perangkat, dan versi commit di baris "Lingkungan uji". Pemilik UMKM memakai HP. Jangan lupa uji muat ulang halaman: data harus tetap ada.
5. **Catat yang gagal apa adanya.** Kolom Lulus/Gagal berisi hasil percobaan pertama. Perbaikan dan uji ulang ditulis di kolom Tindak lanjut.
6. **Perbarui README bagian 5**: FW yang lulus ujinya berstatus `Teruji`, dan kode kasus ujinya ditulis di sana.

Kalau kamu menulis uji otomatis untuk fungsi milikmu di folder `tests/`, jalankan dengan `node --test tests/` dan masukkan sebagai satu baris di tabel. Uji otomatis tidak menggantikan uji di link live.

## 3. Contoh pengisian

> [!NOTE]
> Kasus netral **Servis Jam Tangan Pak Darto**. **Data fiktif untuk keperluan pembelajaran.** Kasus tepi K1 sampai K3 berasal dari contoh di `04-algorithm.md`.

**Lingkungan uji:** link live `https://servisjam-<NIM>.netlify.app` · HP Android, Chrome · versi commit `<hash>`

| ID | Fitur | Langkah/Input | Hasil yang diharapkan | Hasil aktual | Lulus/Gagal | Tindak lanjut |
|---|---|---|---|---|---|---|
| U01 | FW1 | Buat 3 tiket (D-001, D-002, D-003). Hapus D-002. Buat 1 tiket baru. | Tiket baru D-004; tidak ada dua tiket bernomor sama | D-004 | Lulus | |
| U02 | FW2 (tepi) | Tiket masuk Sabtu, pekerjaan Ganti kaca (K2) | Janji ambil Senin | Senin | Lulus | |
| U03 | FW2 (tepi) | Tiket masuk Rabu, pekerjaan Servis mesin dan Ganti kaca (K3) | Janji ambil Senin (lama 4 hari kerja) | Selasa | Gagal | Kode menjumlahkan estimasi (4 + 1 = 5 hari), padahal pseudocode memakai MAKS. Diperbaiki di commit `<hash>`. Uji ulang: Senin, Lulus. Dicatat di journal J07. |
| U04 | FW2 (tepi) | Klik Simpan tanpa memilih pekerjaan (K1) | Pesan "Pilih minimal satu pekerjaan"; tiket tidak tersimpan | Pesan muncul, jumlah tiket tetap | Lulus | |
| U05 | FW3 | Hari ini Selasa. Tiket belum diambil: D-004 janji Senin (menginap), D-005 janji Kamis (menginap), D-006 janji Selasa (siap). Buka daftar. | Urutan D-004, D-006, D-005; D-004 bertanda Terlambat | Sesuai harapan | Lulus | |
| U06 | FW1 | Buat tiket D-007. Muat ulang halaman, lalu tutup dan buka lagi browser. Buat 1 tiket baru. | D-007 masih ada; tiket baru D-008 | D-007 ada; tiket baru D-008 | Lulus | |

Cek minimum: 6 kasus uji; 3 kasus tepi (U02, U03, U04); FW1 diuji di U01 dan U06, FW2 di U02 sampai U04, FW3 di U05; satu kasus Gagal dengan tindak lanjut.

## 4. Cek sebelum commit

- [ ] Ada minimal 5 kasus uji, dan minimal 2 di antaranya bertanda `(tepi)` atau `(ekstrem)`.
- [ ] Setiap FW di README muncul minimal sekali di kolom Fitur.
- [ ] Hasil aktual kutulis setelah menjalankan aplikasi di link live.
- [ ] Setiap kasus Gagal punya penyebab, perbaikan dengan commit, dan hasil uji ulang (atau alasan belum diperbaiki).
- [ ] Status FW di README bagian 5 sudah diperbarui.

## 5. Isianmu

Semua yang ada di bawah judul ini adalah isianmu, dan hanya bagian ini yang diperiksa dosen. Jangan menghapus judul ini dan jangan menambah bagian baru sesudahnya.

**Lingkungan uji:** link live `https://ct-umkm-23120110014.netlify.app` · perangkat dan browser `laptop ASUS Windows, browser Chrome ` · versi commit `701dc77` · data awal: tombol "Kembalikan data contoh" (MGR1L stok 0 batas 6, GLA05 stok 6 batas 6, KPS01 stok 4 batas 5), diklik sebelum tiap kasus

| ID | Fitur | Langkah/Input | Hasil yang diharapkan | Hasil aktual | Lulus/Gagal | Tindak lanjut |
|---|---|---|---|---|---|---|
| U01 | FW1 | Catat stok: barang MGR1L Minyak goreng 1L, jenis Masuk, jumlah 3, klik Catat stok. | Stok Minyak goreng 1L jadi 3. Riwayat stok bertambah satu baris "+3 · masuk" bertanggal hari ini. | `Stok Minyak goreng 1L jadi 3, muncul pesan hijau "Stok Minyak goreng 1L sekarang 3." Riwayat bertambah satu baris "Minyak goreng 1L: +3" dengan tanggal hari ini dan keterangan masuk. Di Peringatan stok, Minyak goreng berubah dari HABIS menjadi Menipis.` | `Lulus` | 
| U02 | FW1 | Barang GLA05 Gula pasir, jenis Keluar, jumlah 2. | Stok Gula pasir jadi 4. Riwayat bertambah satu baris "-2 · keluar". | `Stok Gula pasir jadi 4 (pesan "Stok Gula pasir kemasan kecil sekarang 4."). Riwayat bertambah satu baris "Gula pasir kemasan kecil: -2", keterangan keluar. Gula pasir muncul di Peringatan stok sebagai Menipis.` | `Lulus` |
| U03 | FW1 (tepi) | Barang GLA05 Gula pasir (stok 6), jenis Keluar, jumlah 99. | Pesan "Stok tidak cukup, tersisa 6." Stok tetap 6. Riwayat tidak bertambah. | `Muncul pesan merah "Stok tidak cukup, tersisa 6." Stok Gula pasir tetap 6. Riwayat tidak bertambah.` | `Lulus` |
| U04 | FW1 (tepi) | Barang KPS01 Kopi sachet, jenis Masuk, jumlah 0. | Pesan "Jumlah harus bilangan bulat minimal 1." Stok tetap 4. Riwayat tidak bertambah. | `Muncul pesan merah "Jumlah harus bilangan bulat minimal 1." Stok Kopi sachet tetap 4. Riwayat tidak bertambah.` | `Lulus` | 
| U05 | FW1 (tepi) | Barang KPS01 Kopi sachet (stok 4), jenis Keluar, jumlah 4. | Diterima, stok jadi 0. Peringatan stok menampilkan Kopi sachet berstatus HABIS. | `Diterima, stok Kopi sachet jadi 0 (pesan "Stok Kopi sachet sekarang 0."). Di Peringatan stok, Kopi sachet berstatus HABIS.` | `Lulus` | 
| U06 | FW2 (tepi) | Klik Kembalikan data contoh, lalu lihat panel Peringatan stok. | Dua barang: Minyak goreng 1L HABIS (stok 0, batas 6) dan Kopi sachet Menipis (stok 4, batas 5). Gula pasir (stok 6, batas 6) tidak muncul. | `Panel Peringatan stok menampilkan 2 barang: Minyak goreng 1L (MGR1L) HABIS dengan stok 0 batas 6, dan Kopi sachet (KPS01) Menipis dengan stok 4 batas 5. Gula pasir (stok 6, batas 6) tidak muncul.` | `Lulus` | 
| U07 | FW2 | Catat Masuk 6 untuk Minyak goreng 1L, lalu Masuk 1 untuk Kopi sachet. | Panel Peringatan stok menampilkan "Semua stok aman." | `Setelah Masuk 6 untuk Minyak goreng 1L dan Masuk 1 untuk Kopi sachet, panel Peringatan stok menampilkan "Semua stok aman." (0 barang). Daftar barang: Minyak goreng 6 dari batas 6, Gula pasir 6 dari 6, Kopi sachet 5 dari 5.` | `Lulus` | 
| U08 | FW1 | Catat Masuk 3 untuk Minyak goreng 1L. Muat ulang halaman, lalu tutup dan buka lagi browser. | Stok Minyak goreng 1L tetap 3 dan baris riwayatnya masih ada. | `Setelah Masuk 3, muat ulang halaman, lalu tutup dan buka lagi browser, stok Minyak goreng 1L tetap 3 dan baris riwayatnya masih ada.` | `Lulus` | 
| U09 | FW1 dan FW2 (otomatis) | Di terminal VS Code: `node tests/stok.test.js` | Muncul "Semua tes lulus." | `Terminal menampilkan "Semua tes lulus."` | `Lulus` | 

Kolom Tindak lanjut boleh kosong hanya untuk kasus yang Lulus.