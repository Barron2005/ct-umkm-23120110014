# 04 · Algorithm Design: Flowchart dan Pseudocode per Fitur Wajib

**Minggu:** PTS−1 · **Dinilai di:** PTS, kriteria *Algorithm (flowchart + pseudocode)* (15 poin)

> [!TIP]
> **Pilar CT yang dilatih: Algorithm Design.** Setiap Fitur Wajib ditulis sebagai langkah yang cukup kaku untuk diterjemahkan ke kode, dan cukup jelas untuk dibaca pemilik UMKM. Bagian kasus tepi melatih **Evaluation**: kamu mencari di mana algoritmamu bisa salah sebelum kodenya ada.

## 1. Yang harus ada

Untuk **setiap** Fitur Wajib (FW1, FW2, dan seterusnya, sama dengan README bagian 5), ada empat bagian:

- [ ] **Input dan output**: data apa yang masuk (nama atribut dari `03`) dan apa yang keluar, termasuk pesan galat.
- [ ] **1 flowchart Mermaid** dengan node `Mulai` dan `Selesai`, dan **minimal 1 keputusan** (belah ketupat) yang punya **tepat 2 cabang berlabel** (misalnya `Ya` dan `Tidak`).
- [ ] **Pseudocode** yang memakai **nama atribut yang sama persis** dengan model data di `03`.
- [ ] **Minimal 1 kasus tepi**, dengan hasil yang diharapkan.

Ditambah satu bagian untuk seluruh file:

- [ ] **1 uji tangan** untuk FW yang paling rumit: satu contoh input yang kamu jalankan sendiri baris demi baris sampai keluar output.

## 2. Cara mengerjakan

### 2.1 Aturan pseudocode

- Kata kunci: `JIKA ... MAKA ... SELAIN ITU`, `UNTUK SETIAP ... DALAM ...`, `SELAMA`, `KEMBALIKAN`. Nama proses ditulis `NAMA_PROSES(input)`.
- Satu langkah satu baris. Isi blok ditulis menjorok.
- Tidak ada kata yang tidak bisa diprogram: "secukupnya", "segera", "biasanya", "kalau perlu".
- Angka aturan ditulis jelas, dan asalnya ada di `03` (misalnya `estimasiHari` dari pola P2).

### 2.2 Aturan flowchart

- Oval untuk mulai dan selesai: `S(["Mulai"])`. Kotak untuk langkah: `A["Hitung total"]`. Belah ketupat untuk keputusan: `D{"Stok kurang dari 5?"}`.
- Setiap keputusan punya tepat 2 cabang berlabel: `D -- "Ya" --> ...` dan `D -- "Tidak" --> ...`. Cabang tanpa label adalah tempat bug bersembunyi.
- Perulangan digambar sebagai panah yang kembali ke keputusan sebelumnya.
- Label selalu diberi tanda kutip, dan jangan memakai `end` sebagai ID node.

### 2.3 Mencari kasus tepi

Bug paling sering muncul di batas, bukan di tengah. Tanyakan untuk setiap input:

- Bagaimana kalau kosong, nol, atau negatif?
- Bagaimana kalau tepat di batas aturan, dan satu langkah di luar batas?
- Bagaimana kalau datanya sangat banyak atau sangat besar?
- Bagaimana kalau ada dua pilihan sekaligus, atau data yang sama dimasukkan dua kali?
- Bagaimana kalau hasilnya jatuh di hari libur atau jam tutup?

Kasus tepi di sini menjadi bahan kasus uji di `05-testing.md`.

## 3. Contoh pengisian

> [!NOTE]
> Kasus netral **Servis Jam Tangan Pak Darto**. **Data fiktif untuk keperluan pembelajaran.** Contoh ini hanya menunjukkan **satu** fitur (FW2), dan FW2 juga dipilih untuk uji tangan karena paling rumit. File milikmu memuat empat bagian untuk **setiap** FW, ditambah satu uji tangan.

### FW2 · Janji ambil otomatis

**Input:** `tglMasuk` (tanggal), `kodePekerjaan` (daftar kode), tabel `JENIS_PEKERJAAN` (`kode`, `estimasiHari`).
**Output:** `janjiAmbil` (tanggal), atau pesan galat. Kios tutup hari Minggu, jadi lama pengerjaan dihitung dalam hari kerja.

**Flowchart**

```mermaid
flowchart TD
    S(["Mulai"]) --> I["Baca tglMasuk dan kodePekerjaan"]
    I --> D1{"kodePekerjaan kosong?"}
    D1 -- "Ya" --> E1["Tampilkan galat: Pilih minimal satu pekerjaan"]
    E1 --> X(["Selesai"])
    D1 -- "Tidak" --> L0["lama ← 0"]
    L0 --> D2{"Masih ada kode yang belum dicek?"}
    D2 -- "Ya" --> D3{"Kode ada di JENIS_PEKERJAAN?"}
    D3 -- "Tidak" --> E2["Tampilkan galat: Pekerjaan tidak dikenal"]
    E2 --> X
    D3 -- "Ya" --> M["lama ← MAKS(lama, estimasiHari)"]
    M --> D2
    D2 -- "Tidak" --> J0["janjiAmbil ← tglMasuk; sisa ← lama"]
    J0 --> D4{"sisa > 0?"}
    D4 -- "Ya" --> J1["janjiAmbil ← janjiAmbil + 1 hari"]
    J1 --> D5{"janjiAmbil hari Minggu?"}
    D5 -- "Ya" --> D4
    D5 -- "Tidak" --> J2["sisa ← sisa - 1"]
    J2 --> D4
    D4 -- "Tidak" --> O["Tampilkan janjiAmbil"]
    O --> X
```

**Pseudocode**

```text
HITUNG_JANJI_AMBIL(tglMasuk, kodePekerjaan, JENIS_PEKERJAAN)
  JIKA kodePekerjaan kosong MAKA
    KEMBALIKAN galat "Pilih minimal satu pekerjaan"
  lama ← 0
  UNTUK SETIAP kode DALAM kodePekerjaan
    JIKA kode tidak ada di JENIS_PEKERJAAN MAKA
      KEMBALIKAN galat "Pekerjaan tidak dikenal: " + kode
    lama ← MAKS(lama, JENIS_PEKERJAAN[kode].estimasiHari)
  janjiAmbil ← tglMasuk
  sisa ← lama
  SELAMA sisa > 0
    janjiAmbil ← janjiAmbil + 1 hari
    JIKA janjiAmbil bukan hari Minggu MAKA
      sisa ← sisa - 1
  KEMBALIKAN janjiAmbil
```

`MAKS`, bukan jumlah: jam T11 (mesin dan kaca) selesai dalam 4 hari kerja, sama dengan lama mesin saja. Cek ke data `01`: dengan aturan ini, 20 dari 20 tiket contoh selesai paling lambat pada janji ambilnya.

**Kasus tepi**

| ID | Kasus | Hasil yang diharapkan | Sumber aturan |
|---|---|---|---|
| K1 | `kodePekerjaan` kosong | Galat "Pilih minimal satu pekerjaan"; tiket tidak disimpan | FW1: setiap tiket memuat pekerjaan |
| K2 | Masuk Sabtu, pekerjaan `KCA` (1 hari) | `janjiAmbil` = Senin, Minggu dilewati | Kios tutup Minggu (`01`) |
| K3 | Pekerjaan `MSN` dan `KCA` sekaligus | `lama` = 4, bukan 5 | Pola P2 dan tiket T11 |

**Uji tangan (FW2, fitur paling rumit):** masuk Rabu, `kodePekerjaan` = `["MSN", "KCA"]`

| Langkah | `lama` | `janjiAmbil` | `sisa` |
|---|---|---|---|
| Kode `MSN`: MAKS(0, 4) | 4 | | |
| Kode `KCA`: MAKS(4, 1) | 4 | | |
| Mulai hitung hari | 4 | Rabu | 4 |
| +1 hari | 4 | Kamis | 3 |
| +1 hari | 4 | Jumat | 2 |
| +1 hari | 4 | Sabtu | 1 |
| +1 hari, Minggu dilewati | 4 | Minggu | 1 |
| +1 hari | 4 | Senin | 0 |

Output: `janjiAmbil` = **Senin**.

## 4. Cek sebelum commit

- [ ] Setiap FW di README punya bagian di file ini.
- [ ] Setiap flowchart punya Mulai, Selesai, dan keputusan dengan dua cabang berlabel, serta tampil sebagai gambar di github.com.
- [ ] Nama atribut di pseudocode sama persis dengan model data di `03`.
- [ ] Setiap FW punya minimal 1 kasus tepi, dan ada 1 uji tangan untuk FW paling rumit yang sudah kujalankan sendiri.
- [ ] Langkah dan keputusan di flowchart sama dengan pseudocode-nya (cek diri, supaya kode nanti tidak bingung mengikuti yang mana).

## 5. Isianmu

Semua yang ada di bawah judul ini adalah isianmu, dan hanya bagian ini yang diperiksa dosen. Jangan menghapus judul ini dan jangan menambah bagian baru sesudahnya.

Salin blok FW di bawah ini sekali untuk setiap FW. Nomori kasus tepi berurutan di seluruh file (K1, K2, dan seterusnya). Uji tangan ditulis sekali saja, di bagian paling bawah.

### FW1 · `Catat stok masuk/keluar`

**Input:** `kodeBarang` (teks), `jenis` (teks: `masuk` atau `keluar`), `jumlah` (angka), `tanggal` (tanggal), tabel `BARANG` (`kodeBarang`, `stok`).`
**Output:** `stok` terbaru (angka) dan satu catatan baru di `CATATAN_STOK` (`idCatatan`, `kodeBarang`, `jenis`, `jumlah`, `tanggal`), atau pesan galat: "Barang tidak dikenal", "Pilih masuk atau keluar", "Jumlah harus angka bulat lebih dari 0", "Stok tidak cukup".

**Flowchart**

```mermaid
flowchart TD
    S(["Mulai"]) --> I["Baca kodeBarang, jenis, jumlah, tanggal"]
    I --> D1{"kodeBarang ada di BARANG?"}
    D1 -- "Tidak" --> E1["Tampilkan galat: Barang tidak dikenal"]
    E1 --> X(["Selesai"])
    D1 -- "Ya" --> D2{"jenis adalah masuk atau keluar?"}
    D2 -- "Tidak" --> E2["Tampilkan galat: Pilih masuk atau keluar"]
    E2 --> X
    D2 -- "Ya" --> D3{"jumlah angka bulat dan lebih dari 0?"}
    D3 -- "Tidak" --> E3["Tampilkan galat: Jumlah harus angka bulat lebih dari 0"]
    E3 --> X
    D3 -- "Ya" --> D4{"jenis keluar dan jumlah lebih besar dari stok?"}
    D4 -- "Ya" --> E4["Tampilkan galat: Stok tidak cukup"]
    E4 --> X
    D4 -- "Tidak" --> D5{"jenis adalah masuk?"}
    D5 -- "Ya" --> U1["stok ← stok + jumlah"]
    D5 -- "Tidak" --> U2["stok ← stok - jumlah"]
    U1 --> C["Simpan catatan baru dengan idCatatan unik"]
    U2 --> C
    C --> P["Jalankan CEK_PERINGATAN(BARANG)"]
    P --> O["Tampilkan stok terbaru"]
    O --> X
```

**Pseudocode**

```text
CATAT_STOK(kodeBarang, jenis, jumlah, tanggal, BARANG)
  JIKA kodeBarang tidak ada di BARANG MAKA
    KEMBALIKAN galat "Barang tidak dikenal"
  JIKA jenis bukan "masuk" dan jenis bukan "keluar" MAKA
    KEMBALIKAN galat "Pilih masuk atau keluar"
  JIKA jumlah bukan angka bulat atau jumlah < 1 MAKA
    KEMBALIKAN galat "Jumlah harus angka bulat lebih dari 0"
  JIKA jenis = "keluar" dan jumlah > BARANG[kodeBarang].stok MAKA
    KEMBALIKAN galat "Stok tidak cukup"
  JIKA jenis = "masuk" MAKA
    BARANG[kodeBarang].stok ← BARANG[kodeBarang].stok + jumlah
  SELAIN ITU
    BARANG[kodeBarang].stok ← BARANG[kodeBarang].stok - jumlah
  idCatatan ← BUAT_ID_UNIK()
  SIMPAN catatan (idCatatan, kodeBarang, jenis, jumlah, tanggal)
  CEK_PERINGATAN(BARANG)
  KEMBALIKAN BARANG[kodeBarang].stok
```

**Kasus tepi**

| ID | Kasus | Hasil yang diharapkan | Sumber aturan |
|---|---|---|---|
| K1 | `jumlah` nol atau negatif | Galat "Jumlah harus angka bulat lebih dari 0"; `stok` dan catatan tidak berubah | FW1: setiap catatan harus mengubah stok |
| K2 | `jenis` = `keluar`, `jumlah` sama dengan `stok` (misalnya stok 3, keluar 3) | Diterima; `stok` jadi 0 dan peringatan "habis" muncul dari FW2 | P1: barang kosong membuat pembeli pergi, jadi peringatan harus muncul |
| K3 | `jenis` = `keluar`, `jumlah` lebih besar dari `stok` (stok 3, keluar 4) | Galat "Stok tidak cukup"; `stok` tetap 3 dan tidak ada catatan baru | FW1: `stok` tidak boleh negatif |
| K4 | `kodeBarang` tidak ada di `BARANG` | Galat "Barang tidak dikenal"; tidak ada catatan | Model data `03`: `kodeBarang` adalah PK |

### FW2 · `Peringatan stok di bawah batas minimum`

**Input:** tabel `BARANG` (`kodeBarang`, `nama`, `stok`, `batasMinimum`).
**Output:** `daftarPeringatan` (daftar berisi `nama`, `stok`, `batasMinimum`, dan `tingkat` yaitu `habis` atau `menipis`), atau pesan "Semua stok aman", atau galat "Batas minimum belum diisi: " diikuti `nama` barangnya.

**Flowchart**

```mermaid
flowchart TD
    S(["Mulai"]) --> I["Baca semua barang di BARANG"]
    I --> L0["daftarPeringatan ← kosong"]
    L0 --> D1{"Masih ada barang yang belum dicek?"}
    D1 -- "Tidak" --> D5{"daftarPeringatan kosong?"}
    D1 -- "Ya" --> D2{"batasMinimum kosong atau negatif?"}
    D2 -- "Ya" --> E1["Tampilkan galat: Batas minimum belum diisi"]
    E1 --> X(["Selesai"])
    D2 -- "Tidak" --> D3{"stok sama dengan 0?"}
    D3 -- "Ya" --> A1["Tambahkan barang ke daftarPeringatan, tingkat habis"]
    A1 --> D1
    D3 -- "Tidak" --> D4{"stok kurang dari batasMinimum?"}
    D4 -- "Ya" --> A2["Tambahkan barang ke daftarPeringatan, tingkat menipis"]
    A2 --> D1
    D4 -- "Tidak" --> D1
    D5 -- "Ya" --> O1["Tampilkan: Semua stok aman"]
    O1 --> X
    D5 -- "Tidak" --> O2["Tampilkan daftarPeringatan"]
    O2 --> X
```

**Pseudocode**

```text
CEK_PERINGATAN(BARANG)
  daftarPeringatan ← daftar kosong
  UNTUK SETIAP barang DALAM BARANG
    JIKA barang.batasMinimum kosong atau barang.batasMinimum < 0 MAKA
      KEMBALIKAN galat "Batas minimum belum diisi: " + barang.nama
    JIKA barang.stok = 0 MAKA
      TAMBAHKAN (barang.nama, barang.stok, barang.batasMinimum, "habis") KE daftarPeringatan
    SELAIN ITU
      JIKA barang.stok < barang.batasMinimum MAKA
        TAMBAHKAN (barang.nama, barang.stok, barang.batasMinimum, "menipis") KE daftarPeringatan
  JIKA daftarPeringatan kosong MAKA
    KEMBALIKAN pesan "Semua stok aman"
  KEMBALIKAN daftarPeringatan
```

`stok = 0` selalu diberi peringatan "habis" walau `batasMinimum` bernilai 0, karena pada 4 dari 4 kejadian (P1) pembeli pergi saat barang kosong. Peringatan "menipis" hanya muncul kalau `stok` benar-benar di bawah `batasMinimum`, bukan sama dengan.

**Kasus tepi**

| ID | Kasus | Hasil yang diharapkan | Sumber aturan |
|---|---|---|---|
| K5 | `stok` sama dengan `batasMinimum` (stok 6, batas 6) | Tidak ada peringatan, karena tepat di batas bukan di bawah. Stok 5 dengan batas 6 menghasilkan peringatan "menipis". | FW2: "di bawah batas minimum" |
| K6 | `stok` 0 dan `batasMinimum` 0 | Tetap muncul peringatan "habis" | P1: 4 dari 4 pembeli pindah saat barang kosong |
| K7 | `batasMinimum` kosong atau negatif | Galat "Batas minimum belum diisi: " + `nama`; tidak ada peringatan yang dihasilkan | Model data `03`: `batasMinimum` dibaca FW2 |
| K8 | Tiga barang berada di bawah batas bersamaan | Ketiganya masuk `daftarPeringatan`, tidak ada yang terlewat | N1: air mineral dus, minuman dingin, dan rokok habis bersamaan pada Kamis |


### Uji tangan: FW `FW2`

Input yang dicoba: tiga barang di `BARANG`:
- `MGR1L` Minyak goreng 1 liter, `stok` 0, `batasMinimum` 6
- `GLA05` Gula pasir setengah kilo, `stok` 6, `batasMinimum` 6
- `KPS01` Kopi sachet hitam, `stok` 4, `batasMinimum` 5

| Langkah | `stok` | `batasMinimum` | `daftarPeringatan` |
|---|---|---|---|
| Mulai | | | kosong |
| Barang `MGR1L`: batas terisi; `stok` = 0, jadi "habis" | 0 | 6 | MGR1L habis |
| Barang `GLA05`: `stok` bukan 0; 6 kurang dari 6? Tidak, lewati | 6 | 6 | MGR1L habis |
| Barang `KPS01`: `stok` bukan 0; 4 kurang dari 5? Ya, "menipis" | 4 | 5 | MGR1L habis, KPS01 menipis |
| Tidak ada barang tersisa; daftar tidak kosong | | | MGR1L habis, KPS01 menipis |

Output: `daftarPeringatan` berisi Minyak goreng 1 liter (habis) dan Kopi sachet hitam (menipis).
