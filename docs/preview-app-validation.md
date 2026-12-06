# Sekilas WarungKu dan penyederhanaan konten publik

Tanggal: 6 Desember 2026.

## Hasil implementasi

Preview hero memakai lima layar React/CSS: Beranda, Kasir, Laporan, Pengeluaran, dan Utang-Piutang. Acuan adalah source Android lokal pada `D:\Data\Project\WarungKu\AppWarungku`, khususnya `AppNavigation.kt`, `DashboardComponents.kt`, lima screen terkait, dan tema aplikasi. Tidak ada gambar pada isi preview. Screenshot fitur di bagian lain tetap digunakan.

Navigasi bawah berisi Beranda, Kasir, Laporan, dan Menu. Menu membuka panel di dalam ponsel, membatasi fokus keyboard selama terbuka, serta dapat ditutup dengan tombol kembali atau Escape. Posisi guliran direset ketika layar berubah. Header dan navigasi bawah tetap terlihat. Data tetap lokal dan tidak menyimpan transaksi.

Data contoh dipusatkan pada `src/data/appPreview.ts`. Jumlah unit dan subtotal menu menghasilkan omzet harian Rp248.500; penjualan tunai Rp213.500 ditambah penjualan berutang Rp35.000. Kas masuk Rp263.500, kas keluar Rp93.500, selisih Rp170.000. Keranjang contoh Rp34.000. Mingguan dan bulanan memakai pengali contoh yang sama untuk angka serta jumlah unit; saldo kas/piutang seluruh riwayat tetap terpisah dari periode laporan.

ENERGY 1 / RHYTHM 2 / MOTION 1: warna dan tipografi mengikuti aplikasi; bingkai dan elemen pendamping mengikuti hero yang sudah ada. Tidak ada perpindahan layar otomatis. Ikon Tabler yang sudah terpasang mewakili tujuan navigasi, penjualan, pembelian, pengeluaran, dan pelanggan. Gaya baru dibatasi melalui CSS module.

## Arahan konten terbaru

- Gunakan bahasa sederhana: login Google untuk backup otomatis ke Google Drive pengguna. Jangan menjelaskan API, izin teknis, atau autentikasi pada promosi.
- Harga Pro tetap Rp99.000. Pengguna menegaskan Gratis beriklan; tidak ada promosi bebas iklan atau penambahan penjelasan iklan ke beranda.
- Isi kebijakan privasi dan tanggal 24 Oktober 2026 dipertahankan. Objek privasi yang dievaluasi dari source diperiksa identik dengan HEAD, termasuk nilai referensinya.
- Hapus FAQ stok dan klaim pembatasan akses jarak jauh dari promosi. Dokumen privasi yang sudah ada tidak diubah.
- Keterbatasan ekspor perbandingan/menu terlaris dan pencetakan printer disimpan sebagai catatan internal, tanpa pernyataan bahwa fitur tersebut sudah tersedia.
- Ganti FAQ kehilangan data dengan cara menggunakan backup otomatis. Penjelasan penggantian data saat Restore tetap berada di panduan pemulihan dan dokumen yang relevan; tidak diulang sebagai peringatan promosi.

## Catatan pengembangan internal

- Source Android saat pemeriksaan belum memasukkan perbandingan omzet dan peringkat menu sebagai sheet Excel. Jangan menjanjikan keduanya sudah masuk file ekspor.
- Berbagi gambar nota tidak membuktikan dukungan pencetakan langsung ke printer. Pengembangan dukungan printer memerlukan pekerjaan terpisah.

## Validasi

- PASS: typecheck, format seluruh TypeScript/TSX, oxlint, dan stylelint.
- PASS: build produksi TypeScript/Vite dan `git diff --check`. Vite memberikan peringatan ukuran chunk utama sekitar 507 kB sebelum gzip; build tetap berhasil. Tidak ada klaim peningkatan performa.
- Tes lengkap: 32 lulus dan 3 gagal dari 35. Dua tes preview lulus, termasuk lima layar, tab laporan/pengeluaran/hutang, reset guliran, tidak adanya gambar, penutupan menu, dan pemulihan fokus.
- Tiga kegagalan yang sudah ditemukan sebelumnya tetap dicatat: nama pengembang di footer, URL Pro, serta tes gabungan nota/backup/batas finansial yang memakai copy lama. Kegagalan terakhir saat ini berhenti pada ekspektasi `gambar webp` sementara konten yang diubah pengguna menyebut PNG. Tes di luar kebutuhan preview tidak dilonggarkan agar seolah-olah seluruh suite lulus.
- PASS: 20 kombinasi layar/viewport, lima layar pada 320, 390, 768, dan 1440 px, tanpa overflow horizontal pada isi ponsel atau halaman. Isi panjang dapat digulir; isi pendek tidak dipaksa bergulir.
- PASS: navigasi bawah Beranda/Kasir/Laporan; lima tujuan Menu; pintasan Penjualan, Pembelian, Pengeluaran, dan Bayar Hutang; pilihan Harian/Mingguan/Bulanan; dua tab pengeluaran dan dua tab hutang diperiksa di browser.
- PASS: pintasan Pembelian membuka tab Pembelian Bahan dan pintasan Pengeluaran membuka Pengeluaran Operasional.
- PASS: Menu memfokuskan tombol kembali, Shift+Tab tetap berada dalam dialog, Escape menutup dan mengembalikan fokus ke tombol Menu. Konten di belakang panel menggunakan `inert`.
- PASS: area kontrol yang diperiksa minimal 44 px; tombol navigasi bawah berukuran sekitar 75 × 63 px pada bingkai desktop. Fokus terlihat dan isi ponsel dapat menerima fokus untuk gulir keyboard.
- PASS: screenshot Beranda desktop, Laporan ponsel, Kasir ponsel, dan Menu ponsel diperiksa. Tidak ditemukan console error/warning pada pemeriksaan akhir preview.

## Delivery Gate untuk perubahan ini

- PASS Hard Gate: fitur mengikuti source Android, angka berlabel data contoh, tanpa gambar atau kontrol palsu pada preview; navigasi, kontras palet aplikasi, responsivitas, fokus, dan build diperiksa. Kebijakan privasi tetap sesuai arahan pengguna.
- PASS Purpose-Gate: susunan layar dan ikon berasal dari fungsi aplikasi; warna dan font mempertahankan identitas; bingkai dan elemen pendamping yang ada dipertahankan.
- PASS Liveliness: judul Fraunces, kartu saldo sebagai fokus Beranda, omzet sebagai fokus Laporan, dan jarak antarelemen membedakan bagian layar tanpa animasi tambahan.
- PASS Craftsmanship: state lokal dibatasi pada navigasi dan tab; tidak ada penyimpanan transaksi, API baru, atau perubahan source Android. Kegagalan tes lama dan peringatan build dicatat secara terbuka.

Perubahan belum dideploy dan tidak membuktikan tampilan pada perangkat Android asli.
