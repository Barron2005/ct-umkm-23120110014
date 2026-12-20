# AI Prompt Journal

**Minggu:** sepanjang proyek, dari kickoff sampai PAS · **Dinilai di:** PTS, kriteria *AI Prompt Journal* (30 poin) dan PAS, kriteria *AI Prompt Journal lanjutan* (15 poin)

> [!TIP]
> **Pilar CT yang dilatih: Evaluation**, ditambah pilar apa pun yang sedang kamu kerjakan saat bertanya ke AI. AI boleh dipakai sebebasnya. Nilaimu datang dari **menemukan dan membuktikan** kesalahannya, bukan dari seberapa sering kamu bertanya.

## 1. Yang harus ada

**Sampai PTS (rilis `v-pts`)**

- [ ] **Minimal 5 entri**, termasuk **minimal 3 kesalahan AI** yang ditemukan dan dikoreksi dengan bukti (aturannya di bawah).

**Sampai PAS (rilis `v-pas`)**

- [ ] **Minimal 3 entri baru** setelah rilis `v-pts`, termasuk **minimal 1 kesalahan AI baru** yang ditemukan dan dikoreksi dengan bukti.

**Setiap entri** memuat tujuh bagian ini, dengan urutan ini: **Tanggal · Tujuan · Prompt · Ringkasan jawaban AI · Penilaian saya · Koreksi & alasan · Pilar CT.**

**Satu entri dihitung sebagai "kesalahan AI dikoreksi"** kalau memenuhi ketiganya:

1. Penilaian saya: `salah` atau `kurang`.
2. Koreksi & alasan menulis **jawaban yang benar** dan **bukti pemeriksaan** yang bisa diulang orang lain: output kode yang kamu jalankan, kode baris data dari `01` (misalnya T05), uji tangan, atau jawaban narasumber.
3. Koreksi itu **dipakai**: sebut file atau commit tempat hasil koreksinya ada.

Penilaian `salah` atau `kurang` tanpa bukti tidak dihitung sebagai kesalahan AI. Dosen boleh menanyakan entri mana pun saat tanya jawab PAS, jadi tulis hanya yang benar-benar kamu alami dan pahami.

Anjuran (tidak dinilai sebagai minimum): sebarkan entri PTS ke minimal 3 pilar CT berbeda, supaya AI dipakai di setiap tahap blueprint, bukan hanya untuk kode.

## 2. Cara mengerjakan

1. **Tulis entri saat itu juga**, bukan di akhir minggu. Prompt dan jawabannya cepat terlupa.
2. **Salin prompt persis** seperti yang kamu kirim. Sebut nama tool AI-nya di awal. Prompt yang sangat panjang boleh dipotong dengan `[...]`, asal bagian pentingnya tetap ada.
3. **Ringkas jawaban AI** dengan kalimatmu sendiri, maksimal 5 kalimat. Kode boleh ditempel kalau pendek.
4. **Periksa sebelum menilai.** Jalankan kodenya, hitung ulang dari datamu, atau telusuri pseudocode-nya dengan satu contoh. Jangan menilai `benar` hanya karena jawabannya terdengar meyakinkan.
5. **Pilih satu pilar CT** yang paling dilatih di entri itu: Decomposition, Pattern Recognition, Abstraction, Algorithm Design, atau Evaluation.
6. Isi tabel rekap di bagian 5 setiap kali menambah entri.

Kesalahan AI yang sering ditemukan mahasiswa:

- Salah menghitung dari tabel yang ditempel ("7 dari 20", padahal 5).
- Mengarang jawaban narasumber atau data yang terdengar masuk akal.
- Flowchart dengan keputusan yang hanya punya satu cabang, atau cabang tanpa label.
- Memakai nama atribut yang tidak ada di model datamu.
- Kode yang lulus untuk contoh biasa tetapi gagal di kasus tepi: input kosong, data dihapus, hari libur.
- Menyebut sumber atau angka statistik yang tidak bisa dicek.

## 3. Contoh pengisian

> [!NOTE]
> Kasus netral **Servis Jam Tangan Pak Darto**. **Data fiktif untuk keperluan pembelajaran.** Contoh ini adalah satu entri fase PTS. Kesalahan AI-nya halus: kodenya berjalan tanpa error dan lulus untuk contoh biasa.

### J03 · Nomor tiket otomatis untuk FW1

**Tanggal:** `<tanggal sesi kerja>`, minggu PTS−1

**Tujuan:** Mendapatkan cara membuat nomor tiket berikutnya untuk FW1, lalu menuliskannya di pseudocode FW1.

**Prompt:**

> (tool AI: `<nama tool>`) Saya membuat aplikasi tiket servis jam untuk kios kecil. Data tiket disimpan di localStorage sebagai array objek dengan atribut noTiket, panggilan, ciriJam. Buatkan fungsi JavaScript buatNoTiket(daftarTiket) yang menghasilkan nomor tiket berikutnya dengan format D-001, D-002, dan seterusnya. Nomor tiket tidak boleh dipakai ulang.

**Ringkasan jawaban AI:** AI memberi fungsi yang mengambil panjang daftar tiket, menambah 1, lalu menambahkan nol di depan. Menurut AI, nomornya "selalu bertambah sehingga tidak akan dipakai ulang".

```js
function buatNoTiket(daftarTiket) {
  const urut = daftarTiket.length + 1;
  return "D-" + String(urut).padStart(3, "0");
}
```

**Penilaian saya:** salah

**Koreksi & alasan:**

Nomor hanya bertambah selama tidak ada tiket yang dihapus. Saya menyalin fungsi dari AI ke file `uji-tiket.js`, menambahkan tiga baris di bawah ini (satu tiket dihapus), lalu menjalankan `node uji-tiket.js`:

```js
let daftar = [{ noTiket: "D-001" }, { noTiket: "D-002" }, { noTiket: "D-003" }];
daftar = daftar.filter((t) => t.noTiket !== "D-002"); // D-002 dihapus (salah input)
console.log(buatNoTiket(daftar)); // nomor baru
```

Output: `D-003`. Nomor itu sudah dipakai jam lain. Di kios, label kertas D-003 masih terikat di jam lama, jadi dua jam berlabel sama: persis masalah jam tertukar di pola P3.

Ada dua cara memperbaiki, dan masing-masing sendirian masih bolong:

- "Nomor terbesar di data + 1": kalau tiket terakhir (D-003) yang dihapus, nomor D-003 keluar lagi.
- Penghitung `nomorTerakhir` yang hanya naik: kalau cadangan JSON diimpor di HP lain, penghitung di HP itu masih 0, jadi nomor D-001 keluar lagi padahal sudah ada di data.

Koreksinya memakai keduanya: nomor baru = yang terbesar di antara `nomorTerakhir` dan nomor di data, ditambah 1. `nomorTerakhir` disimpan di koleksi data yang sama (misalnya koleksi `pengaturan`), supaya ikut terekspor. Saya menjalankan `node koreksi-tiket.js`:

```js
const assert = require("node:assert");

// Versi koreksi: lanjut dari yang terbesar di antara penghitung dan nomor yang ada di data
function nomorDari(noTiket) {
  return Number(noTiket.slice(2)); // "D-017" menjadi 17
}

function buatNoTiket(daftarTiket, nomorTerakhir) {
  let terbesar = nomorTerakhir;
  for (const t of daftarTiket) {
    terbesar = Math.max(terbesar, nomorDari(t.noTiket));
  }
  const urut = terbesar + 1;
  return { noTiket: "D-" + String(urut).padStart(3, "0"), nomorTerakhir: urut };
}

const tiga = [{ noTiket: "D-001" }, { noTiket: "D-002" }, { noTiket: "D-003" }];

// 1. D-002 dihapus
let daftar = tiga.filter((t) => t.noTiket !== "D-002");
assert.strictEqual(buatNoTiket(daftar, 3).noTiket, "D-004");

// 2. Tiket terakhir (D-003) dihapus: nomor D-003 tidak boleh keluar lagi
daftar = tiga.filter((t) => t.noTiket !== "D-003");
assert.strictEqual(buatNoTiket(daftar, 3).noTiket, "D-004");

// 3. Cadangan diimpor di HP lain: penghitung di HP itu masih 0
assert.strictEqual(buatNoTiket(tiga, 0).noTiket, "D-004");

// 4. Lewat 999
assert.strictEqual(buatNoTiket([{ noTiket: "D-999" }], 999).noTiket, "D-1000");
assert.strictEqual(buatNoTiket([{ noTiket: "D-1000" }], 0).noTiket, "D-1001");

console.log("semua uji lulus");
```

Output: `semua uji lulus`. Keempat uji mewakili hapus di tengah, hapus tiket terakhir, impor di HP lain, dan nomor di atas 999. Koreksi ini dipakai di pseudocode FW1 (`04-algorithm.md`) dan menjadi kasus uji U01 di `05-testing.md`.

**Pilar CT:** Evaluation

## 4. Cek sebelum commit

- [ ] Setiap entri punya ketujuh bagian, dengan prompt yang disalin persis.
- [ ] Setiap penilaian `salah` atau `kurang` punya bukti pemeriksaan yang bisa diulang dan menyebut file atau commit tempat koreksinya dipakai.
- [ ] Tabel rekap sesuai dengan isi entri.
- [ ] Menjelang PTS: minimal 5 entri, termasuk 3 kesalahan AI dikoreksi. Menjelang PAS: minimal 3 entri baru, termasuk 1 kesalahan AI baru.

## 5. Isianmu

Semua yang ada di bawah judul ini adalah isianmu, dan hanya bagian ini yang diperiksa dosen. Jangan menghapus judul ini dan jangan menambah bagian baru sesudahnya.

### Rekap

| Fase | Jumlah entri | Kesalahan AI dikoreksi (kode entri) | Pilar CT yang tercakup |
|---|---|---|---|
| PTS | 3 | J01, J02, J03 | Evaluation, Pattern Recognition |
| PAS | 3 | J04, J05 | Evaluation, Decomposition, Algorithm Design |
### Fase PTS

#### J01 · `Peran narasumber untuk warung Madura`

**Tanggal:** `9 Desember 2026 (prompt), dikoreksi 10 Desember 2026`, minggu `minggu pengerjaan blueprint (setelah tanggal PTS, 3 Desember`

**Tujuan:** `Menentukan siapa tiga narasumber untuk Jalur A di `docs/01-data-lapangan.md` setelah saya pindah dari Jalur B (transaksi).`

**Prompt:**

> (tool AI: `Claude`) `pak gw jadinya narasumber aja deh jangan transaksi`

**Ringkasan jawaban AI:** `AI menjelaskan syarat Jalur A dengan benar (3 orang berbeda, masing-masing minimal 5 pertanyaan dan 1 kutipan) dan menyusun daftar pertanyaan. Untuk narasumbernya, AI menyarankan tiga peran: pemilik toko, penjaga atau karyawan, dan pembeli langganan.`

**Penilaian saya:** `kurang`

**Koreksi & alasan:** `Tiga peran itu tidak cocok untuk toko yang saya datangi, yaitu warung Madura. Di sana pemilik sekaligus penjaga, jadi "pemilik" dan "penjaga" adalah orang yang sama dan tidak boleh dihitung dua narasumber, karena syarat Jalur A adalah 3 orang berbeda (`docs/01` bagian 1). Saya menanyakan ini ke AI pada 10 Desember, lalu AI mengoreksi susunannya menjadi satu pemilik-penjaga dan dua pelanggan tetap dengan latar belakang berbeda. Pemeriksaan: N1 adalah pemilik sekaligus penjaga (sepupunya yang jaga malam tidak saya wawancarai), N2 karyawan swasta, N3 ibu rumah tangga, jadi ada 3 orang berbeda. Koreksi dipakai di `docs/01-data-lapangan.md` bagian 5.3A (peran N1, N2, N3), commit 422c1eb.`

**Pilar CT:** `Evaluation`

#### J02 · Daftar pertanyaan wawancara

**Tanggal:** 10 Desember 2026, minggu pengerjaan blueprint (setelah tanggal PTS, 3 Desember)

**Tujuan:** Mendapatkan daftar pertanyaan berurutan untuk mewawancarai pemilik dan pelanggan tetap tentang barang yang habis, sesuai aturan `docs/01`.

**Prompt:**

> (tool AI: `Claude`) `untuk pertanyaan yang gw pake menurut lu gmn yang sesuai sama tugas gw ini tapi pertanyaannya terurut ya`

**Ringkasan jawaban AI:** `AI memberi kalimat pembuka untuk minta izin, 8 pertanyaan untuk pemilik dan 7 untuk pelanggan, semuanya tentang kejadian yang sudah terjadi, serta tips pertanyaan lanjutan. Beberapa pertanyaan menawarkan pilihan jawaban ("menunggu, ganti barang, atau beli di tempat lain"; "di buku, diingat, atau dicek langsung di rak"), dan satu memakai frasa abstrak ("habis tanpa Bapak/Ibu sadari").`

**Penilaian saya:** `kurang`

**Koreksi & alasan:** `Di lapangan, pertanyaan yang abstrak atau berpilihan membuat narasumber bingung atau menjawab dengan pendapat umum. Dari catatan wawancara saya (Sesi Wawancara), narasumber bingung atau ragu pada 7 dari 22 pertanyaan (N1: 3 dari 8, N2: 2 dari 7, N3: 2 dari 7), dan menjawab dengan pendapat umum pada 3 pertanyaan lain (satu per narasumber). Pada ketujuh pertanyaan itu saya harus memberi contoh jawaban. Jawaban yang muncul setelah contoh saya mengulang isi contoh itu (N2 dan N3 pada pertanyaan perubahan kebiasaan belanja), padahal `docs/01` bagian 2.1 meminta pertanyaan tentang kejadian nyata tanpa memancing. Koreksi: jawaban yang dipicu contoh tidak saya pakai sebagai kutipan atau dasar pola. Yang dipakai hanya jawaban tentang kejadian yang diceritakan sendiri oleh narasumber. Dipakai di `docs/01-data-lapangan.md` (kutipan N1, N2, N3; commit 422c1eb) dan `docs/03-pattern-abstraction.md` (pola P1 sampai P3 dihitung dari kejadian). Untuk wawancara berikutnya, pertanyaan dibuat terbuka tanpa pilihan, misalnya "Ceritakan kejadian terakhir dari awal."`

**Pilar CT:** `Pattern Recognition`

#### J03 · Memilih kutipan langsung

**Tanggal:** 10 Desember 2026, minggu pengerjaan blueprint (setelah tanggal PTS, 3 Desember)

**Tujuan:** Memilih satu kutipan langsung per narasumber untuk `docs/01`, setelah kutipan awal saya digabung dari beberapa jawaban.

**Prompt:**

> (tool AI: `Claude`) `bentar gw bantah omongan lu dulu sebelum gw perbaikin jadi untuk perbaikan point 1. oke berarti kutipan harus satu jawaban tidak boleh di camour jawaban lain, N3 bukannya sama aja pak cuman di rubah aja kalimat nya beraarti harus sesuai jawaban si narasumber gitu ya [...]`

**Ringkasan jawaban AI:** `AI membenarkan bahwa kutipan harus satu jawaban dan persis ucapan narasumber, lalu menyarankan kutipan N1 dari Jawaban 4 serta N2 dan N3 dari Jawaban 7. Setelah saya mengirim isi `docs/01`, AI menarik saran untuk N2 dan N3.`

**Penilaian saya:** `kurang`

**Koreksi & alasan:** `Jawaban 7 N2 dan N3 muncul setelah saya memberi contoh jawaban ("mampir ke minimarket dulu", "beli di tukang sayur"), dan isinya mengulang contoh itu, padahal `docs/01` bagian 2.1 meminta kejadian nyata, bukan jawaban yang dipancing. Pemeriksaan: di catatan wawancara, Jawaban 7 N2 dan N3 didahului baris "Pewawancara membantu dengan contoh". Kutipan yang dipakai adalah kalimat yang menceritakan kejadian, yaitu N2 dari Jawaban 4 ("Akhirnya malam itu saya nggak jadi beli apa-apa di sini, ...") dan N3 dari Jawaban 4 ("Ya udah Ibu nggak jadi beli apa-apa di sini, ..."). Kedua kalimat itu persis sama dengan tulisan di catatan wawancara. Dipakai di `docs/01-data-lapangan.md` bagian 5.3A, commit 422c1eb.`

**Pilar CT:** `Evaluation`

### Fase PAS

#### J04 · Folder tes untuk FW1

**Tanggal:** 19 Desember 2026, minggu 14 sampai 20 Desember (setelah rilis v-pts, 11 Desember)

**Tujuan:** Mendapatkan fungsi `catatStok` untuk FW1 beserta tes otomatisnya dan cara menjalankannya.

**Prompt:**

> (tool AI: Claude) ini storage.js nya [lampiran: isi `js/storage.js`]

**Ringkasan jawaban AI:** AI menulis `js/stok.js`, `js/app.js`, `data/sample.json`, dan `stok.test.js`. AI menyuruh menaruh file tes di folder `tes/` dan menjalankannya dengan `node tes/stok.test.js`.

**Penilaian saya:** kurang

**Koreksi & alasan:** Folder di repo saya bernama `tests` (sudah berisi `storage.test.js`), bukan `tes`. Jalur `tes/stok.test.js` tidak ditemukan (galat `MODULE_NOT_FOUND`). Pemeriksaan: panel Explorer VS Code menunjukkan folder `tests`, dan `node tests/stok.test.js` menghasilkan "Semua tes lulus." Koreksi dipakai di `tests/stok.test.js` (commit Tambah fungsi catatStok dan tes FW1) dan baris U09 di `docs/05-testing.md`.

**Pilar CT:** Evaluation

#### J05 · Tata letak halaman bertumpuk

**Tanggal:** 19 Desember 2026, minggu 14 sampai 20 Desember (setelah rilis v-pts, 11 Desember)

**Tujuan:** Mengganti isi `index.html` dari aplikasi catatan contoh menjadi halaman stok (formulir catat stok, tambah barang, daftar, dan riwayat).

**Prompt:**

> (tool AI: Claude) ini untuk index.html [lampiran: isi `index.html`]

**Ringkasan jawaban AI:** AI memberi blok `<main>` baru dengan dua panel berkelas `area-form` dan dua panel berkelas `area-list`. AI sempat menyebut tata letak bisa bermasalah, tetapi tidak memperbaiki CSS-nya.

**Penilaian saya:** kurang

**Koreksi & alasan:** Di browser, panel Riwayat stok menimpa Daftar barang, dan formulir Catat stok tertutup oleh Tambah barang (screenshot Live Server, 19 Desember). Penyebabnya: di `css/style.css` setiap kelas `area-*` dipetakan ke satu kotak grid, sehingga dua panel berkelas sama menempati kotak yang sama. Koreksi: halaman dipecah menjadi dua kolom `.col` (kiri formulir, kanan peringatan, daftar, riwayat, dan cadangan data), aturan `grid-area` dihapus, dan selektor input diperluas ke `input[type="number"]` dan `select`. Pemeriksaan: setelah dimuat ulang semua panel tampil tanpa menumpuk, dan hasil yang sama terlihat di link live Netlify. Dipakai di `index.html` dan `css/style.css`, commit Pasang FW1 catat stok di halaman.

**Pilar CT:** Decomposition

#### J06 · Fungsi cekPeringatan untuk FW2

**Tanggal:** 19 Desember 2026, minggu 14 sampai 20 Desember (setelah rilis v-pts, 11 Desember)

**Tujuan:** Mendapatkan fungsi `cekPeringatan` untuk FW2 dan panel Peringatan stok.

**Prompt:**

> (tool AI: Claude) oke pak gas

**Ringkasan jawaban AI:** AI menulis `cekPeringatan` di `js/stok.js`: stok 0 berstatus habis, stok di bawah `batasMinimum` berstatus menipis, `batasMinimum` kosong atau negatif memberi galat, dan daftar kosong berarti aman. AI juga menulis tesnya dan panel Peringatan stok di halaman.

**Penilaian saya:** benar

**Koreksi & alasan:** Saya memeriksa sebelum menilai. `node tests/stok.test.js` menghasilkan "Semua tes lulus." dengan data uji tangan `docs/04` (MGR1L stok 0 batas 6, GLA05 stok 6 batas 6, KPS01 stok 4 batas 5): hanya MGR1L (habis) dan KPS01 (menipis) yang muncul, GLA05 tidak. Di link live, U06 dan U07 di `docs/05-testing.md` lulus. Kasus tepi K5 sampai K8 di `docs/04` saya cocokkan dengan perilaku fungsi dan tidak ada selisih. Dipakai di `js/stok.js` dan `tests/stok.test.js` (commit Tambah cekPeringatan untuk FW2 dan tesnya).

**Pilar CT:** Algorithm Design

Entri setelah rilis `v-pts` ditulis di sini, dengan format yang sama.
