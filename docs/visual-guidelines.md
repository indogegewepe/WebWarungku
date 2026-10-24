# Pedoman visual WebWarungku

Pedoman ini menjadi acuan perubahan visual website. Dasarnya adalah aset logo,
screenshot aplikasi, `src/theme.ts`, dan `src/styles.css` yang tersedia pada
24 Oktober 2026. Aturan penggunaan aset di bawah adalah keputusan desain;
dokumentasi ini tidak mengubah tampilan website.

## Arah visual

**Hangat, akrab, jelas, dan praktis untuk pemilik warung.** Logo mangkuk, uap,
dan simbol rupiah menghubungkan usaha makanan dengan pencatatan transaksi.
Gunakan latar krem, aksen terakota, judul yang berkarakter, dan screenshot asli
untuk membantu pengunjung memahami aplikasi.

Utamakan contoh penjualan, menu, dan nota yang mudah dibaca. Setiap bagian
menjawab satu kebutuhan pemilik usaha dengan judul singkat dan bukti visual.

## Logo dan aset identitas

| Aset | Penggunaan |
| --- | --- |
| `public/logo_round.png` | Lambang ringkas pada ruang berbentuk lingkaran; tampilkan pada ukuran yang menjaga ketajaman. |
| `public/logo_square.png` | Identitas pada ruang persegi, sesuai resolusi asli. |
| `public/logo_square_hd.jpg` | Materi persegi berukuran besar dengan latar oranye bawaan. |
| `public/imresizer-resize-logo_square_hd.jpg` | Varian turunan; periksa dimensi dan ketajaman sebelum memilihnya. |
| `public/favicon-*.png`, `public/apple-touch-icon.png`, `public/android-chrome-*.png` | Ikon browser dan perangkat sesuai ukuran target. |

- Pertahankan proporsi 1:1 dan warna asli logo. Gunakan `object-fit: contain`.
- Sisakan ruang kosong minimal seperempat lebar logo di setiap sisi.
- Ukuran awal yang disarankan untuk navigasi: 36–40px, dengan nama produk di
  sampingnya. Periksa keterbacaan lambang pada ukuran sebenarnya.
- Hindari meregangkan gambar, memotong mangkuk/simbol rupiah, menambahkan efek,
  atau memperbesar raster kecil hingga buram.
- JPG HD memiliki latar oranye. Perlakukan sebagai gambar persegi utuh;
  kebutuhan logo transparan menggunakan aset PNG yang sesuai.
- Warna logo tetap mengikuti file sumber; warna antarmuka mengikuti token situs.

## Palet website

Nilai berikut berasal dari implementasi yang ada, bukan hasil pengambilan
sampel warna logo.

| Peran | Nilai | Penggunaan |
| --- | --- | --- |
| Latar utama | `#FFFAF3` | Latar halaman (`--paper`). |
| Latar alternatif | `#F6EEE3` | Pemisah bagian (`--paper-deep`). |
| Teks utama | `#35251F` | Judul, isi utama, dan nilai rupiah (`--ink`). |
| Teks pendukung | `#786960` | Penjelasan dan metadata (`--muted`). |
| Garis | `#E9DFD3` | Batas panel dan pemisah (`--line`). |
| Aksi utama | `#AE4625` | Tombol utama, tautan aktif, fokus (`--brand`, `warung[7]`). |
| Aksen lembut | `#FFF1E7`, `#FFE1CE` | Latar ikon dan sorotan ringan (`warung[0..1]`). |

Pertahankan palet `warung` lengkap di `src/theme.ts`. Gunakan krem sebagai
bidang dominan, cokelat untuk keterbacaan, dan terakota untuk mengarahkan aksi.
Hijau, merah, dan biru pada screenshot tetap mengikuti makna di aplikasi.
Status pada website perlu teks atau ikon pendamping agar tidak bergantung
pada warna saja. Periksa kontras ketika pasangan warna atau ukuran teks berubah.

## Tipografi

| Peran | Ketentuan |
| --- | --- |
| Judul | Fraunces, bobot 600; fallback Georgia/serif. |
| Isi dan kontrol | Plus Jakarta Sans; fallback sans-serif. |
| Hero | Rentang desktop yang ada 46–64px; sesuaikan pada layar sempit agar tidak terpotong. |
| Judul halaman | 36–54px. |
| Judul bagian | 30–40px. |
| Isi | Sasaran 15–16px dengan tinggi baris sekitar 1,6. |
| Label pendukung | 12–14px; informasi utama tetap memakai ukuran isi. |

Ukuran hero dan judul mengikuti CSS yang ada. Ukuran isi merupakan pedoman
untuk perubahan berikutnya. Teks kecil pada ilustrasi ponsel tidak menjadi
acuan untuk teks isi halaman. Gunakan bobot 700 untuk tombol dan nilai penting;
batasi huruf kapital pada label pendek. Tampilkan nominal secara konsisten,
misalnya `Rp52.000`, melalui pemformat rupiah yang digunakan proyek.

## Screenshot aplikasi

Sumber utama berada di `public/asset/`: Dashboard, Kasir, Pengeluaran, Daftar
Menu, Hutang, Laporan, History, dan Setting. Tersedia versi WebP dan PNG;
utamakan WebP pada halaman, dengan PNG sebagai alternatif sesuai kebutuhan.

- Pilih layar yang menjelaskan fitur di bagian tersebut: Kasir untuk penjualan,
  Laporan untuk rekap, dan Setting untuk pengaturan.
- Pertahankan rasio layar asli dengan `object-fit: contain` dan tinggi otomatis.
  Pada bingkai seragam, tambahkan ruang netral di sekeliling gambar.
- Tampilkan satu screenshot utama per penjelasan. Galeri atau tab dapat dipakai
  untuk beberapa layar yang saling berkaitan.
- Screenshot tidak diberi filter warna atau isi antarmuka baru. Bila detail
  terlalu kecil, sediakan tampilan lebih besar atau penjelasan di sampingnya.
- Gunakan alt text yang menyebut layar dan fungsinya, misalnya
  “Layar Kasir WarungKu dengan daftar menu dan tombol tambah porsi”.
- Gambar di bawah bagian awal halaman dapat memakai lazy loading. Tetapkan
  dimensi atau rasio untuk mengurangi pergeseran tata letak.
- Angka contoh pada screenshot dan preview perlu konteks sebagai ilustrasi.
  Klaim kemampuan tetap mengacu pada `docs/feature-audit.md` dan data konten.

## Tata letak dan komponen

- Gunakan batas kontainer 1160px sesuai `src/theme.ts`.
- Pertahankan ruang bagian sekitar 88px pada layar besar; sasaran pada ponsel
  48–64px. Pakai skala jarak 8, 12, 16, 24, 32, dan 48px untuk elemen baru.
- Gunakan satu kolom pada ponsel. Penjelasan dan screenshot dapat berdampingan
  ketika keduanya tetap terbaca tanpa menimbulkan gulir horizontal.
- Ikuti radius Mantine yang sudah dipakai: tombol `md`, kartu `lg`, dengan
  garis tepi lembut. Bayangan cukup ringan untuk memberi kedalaman.
- Satu aksi utama solid per kelompok; aksi pendamping memakai outline atau
  tampilan ringan. Label menyebut hasil tindakan, misalnya “Lihat panduan”.
- Gunakan Tabler Icons yang sudah tersedia; konsistenkan ukuran dan ketebalan
  ikon. Pasangkan ikon dengan label untuk tindakan penting.
- Pertahankan contoh transaksi setelah fitur utama dan sebelum cara kerja.
  Informasi nominal dan perubahan harga per item harus mudah ditemukan.

## Interaksi dan pemeriksaan

- Sasaran area sentuh minimal 44 × 44px untuk kontrol baru.
- Pertahankan fokus keyboard yang terlihat dan dukungan reduced motion.
- Gerak ringan membantu mengungkap konten; informasi harus tetap dapat dibaca
  ketika animasi dinonaktifkan.
- Periksa perubahan visual pada lebar 320, 390, 768, dan 1440px: logo tajam,
  judul utuh, CTA dapat digunakan, serta screenshot tidak terdistorsi.
- Pastikan angka, label, dan makna warna terbaca; uji navigasi keyboard dan
  kontras pada komponen yang diubah.

## Sumber implementasi

- `src/theme.ts`: palet Mantine, font, radius komponen, dan lebar kontainer.
- `src/styles.css`: warna semantik, skala judul, jarak, fokus, dan responsivitas.
- `src/pages/Details.module.css`: penyajian gambar fitur dengan `contain`.
- `src/data/content.ts`: referensi screenshot dan isi informasi produk.
- `public/`: aset logo dan ikon; `public/asset/`: screenshot aplikasi.

Perubahan token diterapkan di sumber bersama tersebut agar halaman memakai
aturan yang sama. Pedoman ini dapat dipakai untuk menilai usulan visual sebelum
perubahan antarmuka diterapkan.
