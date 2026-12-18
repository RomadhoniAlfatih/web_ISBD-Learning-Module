# Tata Kelola dan Kontribusi

Panduan ini menjaga struktur website dan isi materi tetap konsisten saat diperbarui.

## Sebelum mengubah file

- Tentukan lingkup perubahan: konten materi, tampilan, atau perilaku website.
- Gunakan file yang memang bertanggung jawab atas perubahan tersebut sesuai pembagian di `README.md`.
- Jangan menghapus, meringkas, atau mengubah makna materi yang sudah ada tanpa persetujuan pemilik materi.

## Menambah atau memperbarui materi

1. Edit objek materi di `js/materials.js`.
2. Gunakan `id` unik berformat huruf kecil dengan tanda hubung, misalnya `topik-baru`.
3. Pertahankan format rentang pertemuan yang sudah digunakan dan nilai kategori yang dikenali filter: `Sebelum UTS` atau `Setelah UTS`.
4. Gunakan `status: "tersedia"` hanya jika isi materi siap dibaca; gunakan `status: "segera"` jika belum tersedia.
5. Isi sumber pada properti `refs`. Jangan menambahkan klaim atau kutipan yang tidak memiliki sumber.
6. Periksa urutan materi, kartu, tautan detail, jumlah sub-bab, dan estimasi baca setelah perubahan.

## Mengubah antarmuka atau perilaku

- Tambahkan struktur halaman di file HTML terkait, gaya di `css/style.css`, dan perilaku di `js/script.js`.
- Gunakan pola penamaan yang sudah ada; nama file baru sebaiknya deskriptif dan menggunakan `kebab-case`.
- Pertahankan palet warna dan font proyek serta dukungan tampilan ponsel dan cetak.
- Hindari menambahkan framework atau dependensi build untuk fitur yang dapat ditangani dengan HTML, CSS, dan JavaScript yang sudah digunakan.
- Jika mengubah kategori, rentang ujian, struktur data, atau cara publikasi, perbarui `README.md` agar tetap akurat.

## Pemeriksaan perubahan

Sebelum perubahan dipublikasikan, buka halaman terkait melalui browser atau server lokal. Uji tautan, pencarian/filter, tampilan responsif, daftar isi, navigasi antar-materi, dan cetak PDF sesuai perubahan yang dibuat.

## Privasi dan aset

- Jangan masukkan kata sandi, token, kunci API, atau file konfigurasi pribadi ke repositori.
- Simpan hanya aset yang memang digunakan website dan pastikan penggunaannya memiliki izin atau atribusi yang sesuai.
- Konfigurasi editor lokal di `.vscode/` tidak termasuk berkas proyek yang dipublikasikan.
