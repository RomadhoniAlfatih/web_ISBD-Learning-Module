# ISBD Learning Space

Website pembelajaran statis untuk membantu mahasiswa dan dosen mengakses ringkasan materi mata kuliah Ilmu Sosial dan Budaya Dasar (ISBD). Materi disusun per pertemuan, dilengkapi pencarian, estimasi waktu baca, daftar isi bab, poin penting, referensi, dan fitur cetak atau simpan sebagai PDF.

## Tim pengembang

| Nama | Peran | Tanggung jawab |
| --- | --- | --- |
| Muhammad Rifqi Jastiartha (2409116117) | Full Stack Developer | Pengembangan UI dan penyusunan rangkaian & konteks website. |
| Muhammad Romadhoni Alfatih (2409116104) | Web Developer & Doccumentation | Formatting dan layouting halaman website, GitHub. |
| Dafa Firdaus (2409116093) | Project Manager | Koordinator Project & Pengelolaan proyek melalui GitHub dan dokumentasi. |

## Isi proyek

```text
ISBD-Learning/
├── index.html                # Beranda dan pintu masuk website
├── materi.html               # Daftar materi, pencarian, dan filter
├── detail-materi.html        # Kerangka halaman detail materi
├── tentang-isbd.html         # Pengenalan mata kuliah ISBD
├── tentang-website.html      # Informasi website, pengembang, dan mata kuliah
├── kredit-foto.html          # Kredit dan lisensi foto lokal
├── css/
│   └── style.css             # Gaya, tata letak responsif, dan gaya cetak
├── js/
│   ├── materials.js          # Data dan isi seluruh materi perkuliahan
│   └── script.js             # Navigasi, kartu, filter, detail, dan interaksi
├── assets/
│   ├── images/               # Gambar website
│   └── icons/                # Ikon atau aset ikon lokal
├── CONTRIBUTING.md           # Aturan pemeliharaan dan kontribusi
└── README.md                 # Dokumentasi utama
```

Folder `assets/images/` berisi foto lokal Kalimantan Timur dan motif dekoratif yang digunakan website. Atribusi, sumber, serta lisensi foto tercantum di halaman `kredit-foto.html`.

## Menjalankan website

Website tidak memerlukan proses build atau instalasi paket.

1. Buka folder proyek di Visual Studio Code.
2. Jalankan `index.html` melalui ekstensi Live Server, atau gunakan server lokal:

   ```bash
   python -m http.server 8000
   ```

3. Buka `http://localhost:8000` di browser.

Google Fonts dan ikon Lucide dimuat dari CDN, sehingga koneksi internet diperlukan agar font dan ikon tersebut tampil. Konten utama website tetap berupa file statis di proyek ini.

## Pengelolaan materi

Seluruh materi berada di `js/materials.js` dalam array `MATERIALS`. Pertahankan isi materi yang sudah ada saat memperbarui atau menambahkan materi.

Satu objek materi menggunakan properti berikut:

| Properti | Kegunaan |
| --- | --- |
| `id` | Identitas unik untuk tautan detail, gunakan huruf kecil dan tanda hubung. |
| `pertemuan` | Nomor atau rentang pertemuan, misalnya `"2–3"`. |
| `kategori` | Nilai filter internal: `"Sebelum UTS"` atau `"Setelah UTS"`. |
| `status` | `"tersedia"` untuk materi yang dapat dibaca atau `"segera"` untuk materi yang belum tersedia. |
| `title`, `desc`, `intro` | Judul, ringkasan kartu, dan pengantar materi. |
| `sections` | Sub-bab dengan judul `h` dan isi opsional `p`, `p2`, `items`, atau `ex`. |
| `kesimpulan` | Daftar poin penting di akhir materi. |
| `refs` | Daftar referensi atau sumber materi. |

Kategori internal tersebut mengendalikan filter materi. Di antarmuka, materi UTS ditampilkan sebagai cakupan pertemuan 1–8 dan materi UAS sebagai cakupan pertemuan 8–15. Jika susunan pertemuan atau cakupan ujian berubah, perbarui data dan label antarmuka yang terkait secara bersamaan.

Daftar materi diurutkan berdasarkan nomor awal `pertemuan`. Pastikan penulisan nomor tetap dapat dibaca sebagai angka pertama, dan jangan menggunakan `id` yang sama untuk dua materi. Waktu baca kartu dihitung otomatis dari teks materi dengan perkiraan 200 kata per menit; jumlah sub-bab mengikuti jumlah objek di `sections`.

## Pembagian tanggung jawab file

- **HTML**: kerangka dan konten halaman. Pertahankan tautan stylesheet, urutan pemuatan `materials.js` sebelum `script.js`, serta `data-page` yang digunakan untuk memilih perilaku halaman.
- **`js/materials.js`**: sumber data materi. Jangan menaruh manipulasi DOM di file ini dan jangan menghapus atau meringkas materi saat mengubah fitur.
- **`js/script.js`**: perilaku bersama, termasuk navigasi, daftar materi, filter, halaman detail, daftar isi, dan cetak.
- **`css/style.css`**: gaya visual seluruh halaman, tampilan responsif, dan aturan media cetak. Pertahankan palet warna serta font proyek.
- **`assets/`**: aset lokal yang digunakan website. Gunakan nama file deskriptif dan hindari menambahkan salinan aset yang tidak dipakai.
- **`README.md` dan `CONTRIBUTING.md`**: dokumentasi dan aturan pemeliharaan proyek.

## Pemeriksaan sebelum publikasi

- Buka beranda, daftar materi, halaman tentang, dan detail beberapa materi.
- Pastikan pencarian serta filter materi berfungsi; kartu pembatas cakupan UTS/UAS hanya tampil pada filter **Semua**.
- Periksa tautan daftar isi, tombol sebelumnya/selanjutnya, dan tombol cetak atau simpan PDF.
- Uji tampilan pada lebar desktop dan ponsel.
- Pastikan perubahan materi mempertahankan teks sumber, referensi, format objek, dan `id` unik.

## Publikasi

Proyek ini dapat dihosting sebagai situs statis, misalnya melalui GitHub Pages. Untuk GitHub Pages, pilih branch publikasi dan folder root proyek pada **Settings → Pages**. Tidak ada tahap build yang perlu dikonfigurasi.

## Sumber dan atribusi

Ringkasan materi disusun dari slide perkuliahan ISBD yang dicantumkan pada setiap materi. Foto lokal dipilih untuk menghubungkan bahasan ISBD dengan kehidupan budaya, masyarakat, dan lingkungan Kalimantan Timur; sumber dan ketentuan lisensinya dicantumkan di halaman [Kredit Foto](kredit-foto.html). Website ini merupakan media belajar pendamping dan bukan pengganti slide atau materi resmi dosen.
