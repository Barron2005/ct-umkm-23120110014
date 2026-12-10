# 01 · Data Lapangan

**Minggu:** PTS−4 · **Dinilai di:** PTS, kriteria *Pattern & data lapangan* (15 poin, bersama bagian pola di `03`)

> [!TIP]
> **Pilar CT yang dilatih: Pattern Recognition.** Pola hanya bisa ditemukan dari data yang nyata. Minggu ini kamu mengumpulkan bahan mentahnya: kejadian, angka, dan kutipan. Kamu belum menyimpulkan apa-apa; menghitung pola dilakukan di `03`.

## 1. Yang harus ada

Pilih **satu jalur**. Minimum terpenuhi kalau satu jalur lengkap. Dua jalur yang sama-sama setengah jadi (misalnya 2 narasumber dan 10 transaksi) **tidak** memenuhi minimum.

**Jalur A: minimal 3 narasumber**

- [ ] 3 orang berbeda (kode `N1`, `N2`, `N3`) yang benar-benar terlibat dengan jenis UMKM kasusmu: pemilik, karyawan, atau pelanggan tetap.
- [ ] Setiap narasumber menjawab **minimal 5 pertanyaan** tentang kejadian yang sudah terjadi (bukan pendapat atau rencana).
- [ ] Setiap narasumber punya **minimal 1 kutipan langsung**.

**Jalur B: minimal 20 data transaksi**

- [ ] **20 baris** transaksi nyata (kode `T01` sampai `T20`), dari catatan pemilik (dengan izin) atau dari pengamatanmu langsung.
- [ ] Setiap baris punya **minimal 5 kolom** terisi.

**Kedua jalur**

- [ ] Bagian "Sumber dan izin" terisi: dari mana data didapat, bagaimana caranya, dan izin yang diberikan.
- [ ] **Minimal 3 temuan awal**, masing-masing menyebut kode buktinya (misalnya `N2`, `T05`).
- [ ] Tidak ada data pribadi (lihat 2.3).

Data yang dikarang, oleh kamu sendiri atau oleh AI, tidak dihitung. Nilai plus: minimal satu narasumber (Jalur A) adalah **pemilik** UMKM nyata yang sejenis dengan kasusmu, dan izinnya tercatat. Plus ini menaikkan nilai satu tingkat, hanya kalau hitungan polamu di `03` cocok dengan data di file ini.

## 2. Cara mengerjakan

### 2.1 Wawancara singkat: tanya kejadian, bukan pendapat

Pakai tiga aturan dari Rob Fitzpatrick, *The Mom Test* (2013):

1. Bicarakan hidup dan pekerjaan mereka, bukan ide aplikasimu.
2. Tanyakan kejadian spesifik yang sudah terjadi, bukan pendapat atau rencana ke depan.
3. Lebih banyak mendengar daripada bicara.

Orang cenderung menjawab "iya, bagus" kalau ditanya pendapat, supaya sopan. Kejadian nyata lebih sulit dikarang. Bandingkan:

| Pertanyaan buruk (pendapat atau masa depan) | Pertanyaan baik (kejadian nyata) |
|---|---|
| "Bapak butuh aplikasi tiket servis?" | "Kapan terakhir ada jam pelanggan yang tertukar? Ceritakan dari awal." |
| "Janji ambil sering meleset, ya?" | "Minggu lalu, berapa pelanggan yang datang tapi jamnya belum jadi?" |
| "Berapa lama biasanya servis mesin?" | "Jam terakhir yang diservis mesinnya, masuk hari apa dan selesai hari apa?" |
| "Kalau ada aplikasinya, Bapak mau pakai?" | "Sekarang titipan jam dicatat di mana? Boleh saya lihat?" |

Tips praktis:

- 10 sampai 15 menit per narasumber cukup. Siapkan 6 sampai 8 pertanyaan, pakai minimal 5.
- Setiap jawaban yang menarik, susul dengan "Lalu apa yang Bapak/Ibu lakukan?" atau "Itu terjadi berapa kali bulan ini?"
- Catat angka, nama hari, dan kejadian. Jangan mencatat kesimpulanmu sendiri sebagai jawaban.
- Jangan menceritakan ide aplikasimu sampai wawancara selesai.

### 2.2 Mengumpulkan 20 transaksi

1. Tentukan kolom dulu (minimal 5), misalnya waktu, barang atau jasa, jumlah, harga, dan catatan masalah.
2. Ambil 20 transaksi **berturut-turut**, bukan memilih yang menarik saja. Pilihan yang disaring membuat pola palsu.
3. Tulis sumbernya: buku nota pemilik, rekap kasir, atau pengamatan langsung di jam tertentu.

### 2.3 Izin dan privasi

Repo kamu **public**. Siapa pun bisa membacanya.

- Minta izin lisan, jelaskan bahwa data dipakai untuk tugas kuliah dan akan tampil di internet tanpa nama. Tulis hasilnya: `Izin: ya (lisan)`.
- Pakai kode: narasumber `N1`, pelanggan `P-01`, transaksi `T01`.
- **Jangan** menulis nama lengkap, nomor HP, alamat rumah, plat nomor, atau foto wajah. Jangan mengunggah foto nota yang memuat nama atau nomor pelanggan.
- Nama usaha hanya ditulis kalau pemiliknya mengizinkan. Kalau tidak, tulis jenis dan wilayahnya, misalnya "laundry kiloan dekat kampus".

Dasar hukumnya: UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi.

> [!CAUTION]
> **Data pribadi nyata di repo menurunkan nilai.** Kalau nama lengkap, nomor HP, alamat rumah, plat nomor, atau foto wajah narasumber atau pelanggan ada di file mana pun di repo, kriteria *Pattern & data lapangan* di PTS langsung bernilai Kurang. Di PAS, data pribadi nyata di repo atau di video membuat kriteria *Prototipe* langsung Kurang.

### 2.4 Peran AI minggu ini

AI boleh membantu menyusun daftar pertanyaan atau memeriksa apakah pertanyaanmu menanyakan pendapat. AI **tidak boleh** mengarang jawaban atau transaksi. Catat pemakaiannya di `prompt-journal.md`.

## 3. Contoh pengisian

> [!NOTE]
> Kasus netral **Servis Jam Tangan Pak Darto** (kios servis jam kecil; masalahnya: jam pelanggan tertukar dan janji ambil sering meleset). Kasus ini tidak ada di bank kasus. **Data fiktif untuk keperluan pembelajaran.** Contoh ini memakai Jalur B.

**Jalur:** B (transaksi)

**Sumber dan izin:** buku nota Pak Darto, 20 tiket berturut-turut sejak Senin pekan pertama pengamatan. Disalin di kios dengan izin lisan Pak Darto (`Izin: ya (lisan)`). Nama dan nomor HP pelanggan tidak disalin. Hari ditulis sebagai "hari ke-": hari ke-1 = Senin, hari ke-7 = Minggu (kios tutup).

<details>
<summary><b>Lihat 20 baris transaksi contoh</b></summary>

| Kode | Masuk (hari ke-) | Pekerjaan | Ciri jam | Janji ambil (hari ke-) | Selesai (hari ke-) | Biaya (Rp) | Catatan |
|---|---|---|---|---|---|---|---|
| T01 | 1 | Baterai | analog perak, rantai | 1 | 1 | 25.000 | |
| T02 | 1 | Mesin | analog hitam, kulit | 3 | 4 | 150.000 | pelanggan datang hari ke-3, belum jadi |
| T03 | 2 | Tali | digital hitam, karet | 2 | 2 | 35.000 | |
| T04 | 2 | Kaca | analog emas, rantai | 4 | 3 | 60.000 | |
| T05 | 2 | Baterai | digital biru, karet | 2 | 2 | 25.000 | |
| T06 | 3 | Mesin | analog hitam, kulit | 5 | 8 | 150.000 | tertukar dengan T02 |
| T07 | 3 | Baterai | analog putih, kulit | 3 | 3 | 25.000 | |
| T08 | 4 | Kaca | digital hitam, karet | 6 | 5 | 60.000 | |
| T09 | 4 | Baterai | analog perak, rantai | 4 | 4 | 25.000 | |
| T10 | 4 | Tali | analog cokelat, kulit | 4 | 4 | 40.000 | |
| T11 | 5 | Mesin + Kaca | analog perak, rantai | 8 | 10 | 200.000 | pelanggan tanya lewat WA 2 kali |
| T12 | 5 | Baterai | digital hitam, karet | 5 | 5 | 25.000 | |
| T13 | 6 | Kaca | analog emas, kulit | 8 | 8 | 60.000 | |
| T14 | 6 | Baterai | analog hitam, kulit | 6 | 6 | 25.000 | |
| T15 | 8 | Mesin | analog hitam, kulit | 10 | 11 | 150.000 | hampir tertukar dengan T16 |
| T16 | 8 | Kaca | analog hitam, kulit | 10 | 9 | 60.000 | hampir tertukar dengan T15 |
| T17 | 9 | Tali | digital putih, karet | 9 | 9 | 35.000 | |
| T18 | 9 | Baterai | analog emas, rantai | 9 | 9 | 25.000 | |
| T19 | 10 | Mesin | digital hitam, karet | 12 | 13 | 150.000 | |
| T20 | 11 | Baterai | analog perak, kulit | 11 | 11 | 25.000 | |

</details>

**Temuan awal**

| Kode | Temuan | Bukti |
|---|---|---|
| TA1 | Ganti baterai dan ganti tali selalu selesai di hari yang sama dengan hari masuk. | T01, T03, T05, T07, T09, T10, T12, T14, T17, T18, T20 |
| TA2 | Janji ambil yang meleset selalu pekerjaan mesin. | T02, T06, T11, T15, T19 |
| TA3 | Jam yang tertukar atau hampir tertukar sama-sama analog hitam bertali kulit, dan semuanya menginap. | T02, T06, T15, T16 |

Perhatikan: temuan awal hanya menyebut apa yang terlihat. Menghitung dan menyimpulkan baru dilakukan di `03`.

## 4. Cek sebelum commit

- [ ] Satu jalur sudah lengkap: 3 narasumber dengan masing-masing 5 pertanyaan dan 1 kutipan, **atau** 20 baris transaksi dengan 5 kolom.
- [ ] Setiap pertanyaan menanyakan kejadian yang sudah terjadi, bukan pendapat atau rencana.
- [ ] Ada 3 temuan awal dan setiap temuan menyebut kode buktinya.
- [ ] Tidak ada nama lengkap, nomor HP, alamat, plat nomor, atau foto wajah di file ini.
- [ ] Bagian jalur yang tidak dipakai (5.3A atau 5.3B) sudah dihapus.

## 5. Isianmu

Semua yang ada di bawah judul ini adalah isianmu, dan hanya bagian ini yang diperiksa dosen. Jangan menghapus judul ini dan jangan menambah bagian baru sesudahnya.

### 5.1 Jalur yang dipilih

`A (narasumber)`

### 5.2 Sumber dan izin

`Data berasal dari wawancara tatap muka dengan 3 orang di sebuah warung Madura pinggir jalan (nama warung dan nama narasumber tidak ditulis). Wawancara dilakukan pada 10 Desember 2026, sekitar satu minggu setelah PTS, antara kira-kira pukul [ISI JAM MULAI] dan 10.00 (jam perkiraan, tidak dicatat saat wawancara). N1 adalah pemilik sekaligus penjaga warung, N2 dan N3 adalah pelanggan tetap. Caranya tanya jawab langsung dengan daftar pertanyaan yang disiapkan lebih dulu. Jawaban dicatat apa adanya, dan kutipan diambil dari satu jawaban tanpa diubah. Izin: ya (lisan). Ketiganya memberi izin setelah saya menjelaskan bahwa data dipakai untuk tugas kuliah dan hanya peran yang ditulis. Satu calon narasumber lain menolak dan tidak dimasukkan. Tanya ulang ke N1 pada [ISI TANGGAL DAN JAM] untuk memastikan jadwal jaga: N1 menyatakan dirinya yang bertugas pada Senin 7 Desember, tetapi hari itu ia menitipkan warung ke sepupunya, sehingga yang dilihat N2 pukul 20.00 adalah sepupunya.`

### 5.3A Narasumber (hapus bagian ini kalau memakai Jalur B)

#### N1

| | |
|---|---|
| Peran | `Pemilik sekaligus penjaga warung Madura` |
| Hubungan dengan kasus | `Pemilik warung Madura (toko kelontong buka 24 jam) yang mengelola stok sendiri dan mengalami langsung barang habis tanpa disadari` |
| Cara dan lama | `Tatap muka di dalam warung, sekitar 10 menit ` |
| Izin | `ya (lisan)` |

| No | Pertanyaan | Jawaban ringkas |
|---|---|---|
| 1 | `Kapan terakhir kali ada barang yang ternyata habis tanpa Bapak sadari?` | `Senin sore, 7 Desember, sekitar pukul 16.00. Ia mengira masih ada sisa satu dus di tumpukan kardus belakang, ternyata kosong sejak Minggu malam.` |
| 2 | `Barang apa itu?` | `Minyak goreng kemasan 1 liter, yang paling sering dicari. Tepung terigu plastik seperempat juga habis.` |
| 3 | `Waktu itu, bagaimana Bapak baru tahu barangnya habis?` | `Baru tahu saat pembeli menanyakannya. Rak depan sudah kosong, dan dus cadangan di belakang yang ia kira masih berisi ternyata kosong.` |
| 4 | `Saat itu ada pembeli yang sedang mencari barang tersebut? Apa yang terjadi?` | `Seorang ibu langganan tidak jadi membeli minyak, hanya membayar telur dan mi, lalu pergi ke minimarket. N1 memesan 2 dus lewat WhatsApp ke agen, tetapi baru bisa dikirim Selasa pukul 09.00. Sampai malam sekitar 5 sampai 6 orang menanyakan minyak goreng lalu pergi karena kosong.` |
| 5 | `Dalam sebulan terakhir, barang apa saja yang paling sering habis?` | `Minyak goreng 1 liter, gula pasir kemasan seperempat dan setengah kilo, dua merek rokok terlaris, dan kopi sachet hitam. Kejadian habis mendadak sekitar 4 sampai 5 kali sejak awal Desember, paling sering Minggu malam atau Senin pagi karena agen tidak mengirim hari Minggu.` |
| 6 | `Pada kejadian hari Senin itu, apakah Bapak sempat melihat atau mencatat stok dulu?` | `Tidak sempat mencatat. Saat sore atau malam ramai ia sibuk melayani. Stok biasanya hanya dihafal dan dilirik sekilas saat sepi, tanpa buku. Barang yang habis saat jaga malam kadang tertutup kardus di belakang sehingga tidak kelihatan.` |
| 7 | `Kapan terakhir kali Bapak merasa rugi karena barang kosong, dan ruginya seperti apa?` | `Kamis malam, 3 Desember. Air mineral kemasan dus, minuman dingin, dan beberapa bungkus rokok habis bersamaan. Satu keluarga yang biasa membeli bekal perjalanan (sekitar Rp150.000 sampai Rp200.000) tidak jadi belanja dan pergi ke minimarket. Esok paginya N1 harus ke pasar membeli eceran dengan harga lebih mahal dan mengeluarkan uang bensin.`|

Kutipan langsung: "`Ya tahunya pas ada yang beli, kalau nggak ditanyain orang mah saya nggak ngeh.`"

#### N2

| | |
|---|---|
| Peran | `Pelanggan tetap (karyawan swasta)` |
| Hubungan dengan kasus | `Pelanggan tetap sekitar dua tahun, belanja 5 sampai 6 kali seminggu, dan pernah mendapati barang yang dicari kosong` |
| Cara dan lama | `Tatap muka di depan warung, sekitar 9 menit` |
| Izin | `ya (lisan)` |

| No | Pertanyaan | Jawaban ringkas |
|---|---|---|
| 1 | `Kapan terakhir kali barang yang Mas cari ternyata habis?` | `Senin malam, 7 Desember, sekitar pukul 20.00, setelah pulang kerja.` |
| 2 | `Barang apa itu?` | `Air mineral galon merek yang biasa diminum, dan minyak goreng 1 liter titipan penghuni kos sebelah. Keduanya kosong.` |
| 3 | `Waktu itu apa yang Mas lakukan: menunggu, ganti barang, atau beli di tempat lain?` | `Tidak menunggu karena sudah haus. Penjaga (sepupu pemilik) menawarkan galon merek lain tetapi ia tidak cocok. Ia hanya membeli sebungkus rokok, lalu naik motor ke minimarket di jalan raya untuk membeli galon dan minyak goreng. Ia kesal karena harus berputar balik memakai jas hujan.` |
| 4 | `Dalam sebulan terakhir, berapa kali itu terjadi?` | `Sekitar 3 sampai 4 kali sejak awal bulan: susu kaleng (Minggu malam dua minggu lalu), kopi rentengan (hari Sabtu), dan kejadian Senin malam itu.`|
| 5 | `Barang apa yang paling sering Mas dapati habis di toko ini?` | `Air mineral galon (terutama malam hari), rokok merek tertentu, dan kopi sachet hitam. Mi instan goreng varian pedas kadang kosong di akhir bulan.` |

Kutipan langsung: "`Akhirnya malam itu saya nggak jadi beli apa-apa di sini, cuma beli rokok sebungkus doang, terus saya naik motor lagi agak jauh ke minimarket depan jalan raya buat beli galon sama minyak goreng titipan teman.`"

#### N3

| | |
|---|---|
| Peran | `Pelanggan tetap (ibu rumah tangga)` |
| Hubungan dengan kasus | `Pelanggan tetap sekitar tiga tahun lebih, belanja 6 sampai 7 kali seminggu, dan pernah mendapati barang yang dicari kosong`|
| Cara dan lama | `Tatap muka di depan warung, sekitar 10 menit` |
| Izin | `ya (lisan)` |

| No | Pertanyaan | Jawaban ringkas |
|---|---|---|
| 1 | `Kapan terakhir kali barang yang Ibu cari ternyata habis?` | `Selasa pagi, 8 Desember, sekitar pukul 06.30, saat menyiapkan sarapan.` |
| 2 | `Barang apa itu?` | `Gas LPG 3 kg dan gula pasir kemasan setengah kilo. Keduanya kosong.` |
| 3 | `Waktu itu apa yang Ibu lakukan: menunggu, ganti barang, atau beli di tempat lain?` | `Tidak menunggu. Penjaga (sepupu pemilik) bilang gas sudah habis sejak subuh dan belum ada kiriman. Ia tidak jadi membeli apa-apa dan berjalan ke warung lain di ujung gang seberang yang masih punya gas, dengan harga Rp1.000 lebih mahal. Memasak telat sekitar setengah jam dan anaknya tidak sempat sarapan di rumah.` |
| 4 | `Dalam sebulan terakhir, berapa kali itu terjadi?` | `Sekitar 3 kali sejak awal bulan: santan sachet (minggu sebelumnya), tepung terigu seperempat (Rabu pekan lalu), dan gas serta gula pada Selasa itu.` |
| 5 | `Barang apa yang paling sering Ibu dapati habis di toko ini?` | `Gas 3 kg di pagi hari, gula pasir setengah kilo, dan minyak goreng 1 liter. Telur ayam kadang tinggal yang kecil atau habis kalau sudah sore.` |


Kutipan langsung: "`Ya udah Ibu nggak jadi beli apa-apa di sini, buru-buru jalan kaki agak jauh ke warung di ujung gang seberang sana.`"

### 5.4 Temuan awal

| Kode | Temuan | Bukti |
|---|---|---|
| TA1 | `Stok tidak dicatat, dan barang yang kosong baru diketahui saat ada pembeli yang mencarinya.` | `N1` |
| TA2 | `Pembeli yang mendapati barang kosong tidak jadi membeli di warung, lalu pindah ke minimarket atau warung lain.` | `N1, N2, N3` |
| TA3 | `Minyak goreng 1 liter disebut kosong oleh ketiga narasumber, gula pasir kemasan kecil oleh N1 dan N3, serta rokok merek tertentu dan kopi sachet oleh N1 dan N2.` | `N1, N2, N3` |
