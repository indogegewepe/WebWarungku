# Validasi perubahan laporan dan testimonial

Tanggal: 6 Desember 2026. Cakupan: informasi laporan, ilustrasi laporan, dan testimonial beranda. Pemeriksaan browser memakai Chromium lokal melalui DevTools, bukan perangkat Android atau situs produksi.

## Validasi akhir setelah permintaan guliran dan penghapusan label

- PASS: build TypeScript/Vite, lint, dan format diperiksa ulang setelah implementasi guliran serta penghapusan tombol jeda yang dikomentari pengguna. Perubahan berikutnya hanya dokumentasi.
- PASS R-03: animasi diperiksa pada 320, 390, 768, dan 1440 px tanpa overflow horizontal. Tinggi area guliran 480 px. Kedua grup pengulangan memiliki tinggi sama sehingga jarak pengulangan sesuai.
- PASS R-26/R-32: hover benar-benar mengubah `animation-play-state` menjadi `paused` dan matriks transform tidak berubah selama pengamatan 500 ms. Setelah kursor keluar, transform bergerak kembali. Fokus menjeda dan blur melanjutkan gerakan. Sentuhan memfokuskan area melalui pointer handler.
- PASS R-39 dengan penyesuaian pengguna: gerakan diminta eksplisit; tombol jeda terpisah dikomentari oleh pengguna saat pengerjaan dan penghapusannya dipertahankan. Hover, fokus, dan sentuh tetap menjeda gerakan. Pada reduced motion, animasi dan mask hilang, duplikat tersembunyi, dan seluruh cerita tampil statis.
- PASS R-18/R-36/R-38 dengan override pengguna: pengguna meminta label sementara dihapus untuk tampilan produksi; label tersebut tidak ada pada hasil render. Data tetap manual dan tidak diklaim sebagai kutipan atau rating Google Play.
- PASS R-35: screenshot hasil akhir diperiksa; console tanpa error/warning setelah reload data terbaru. Peringatan ID duplikat dari penambahan Kak Iya diperbaiki dengan mengganti ID-nya saja; nama dan kutipan pengguna dipertahankan.
- PASS Purpose-Gate dan Liveliness: fade menandai isi yang berlanjut di tepi, gerak vertikal memenuhi permintaan pengguna. ENERGY 1 / RHYTHM 2 / MOTION 2 berlaku untuk bagian ini; warna, font, dan susunan mengikuti identitas sebelumnya.
- PASS Craftsmanship: daftar dapat ditambah melalui `src/data/testimonials.ts`, dengan contoh objek di README. Satu cerita tampil statis dan daftar kosong menyembunyikan bagian. Tidak ada fetch, rating, atau avatar baru.

Bagian berikut merekam validasi awal sebelum pengguna meminta animasi serta menghapus label. Penanda `isPlaceholder` dan pemeriksaan label campuran di bawah sudah tidak berlaku pada implementasi akhir.

## Hasil pemeriksaan awal

- PASS: typecheck, formatter, oxlint, dan stylelint melalui `npm.cmd test`.
- PASS: `npm.cmd run build`, termasuk kompilasi TypeScript dan build Vite.
- PASS: `git diff --check`.
- Test suite: 31 lulus, 3 gagal dari 34 tes. `npm.cmd test` berhenti pada Vitest, sehingga build dijalankan terpisah.
- Tiga kegagalan berasal dari ekspektasi lama pada bagian yang tidak diubah: footer mengharapkan “Bagas Uwaidha” sementara konfigurasi HEAD sudah “GoenaLabs”; URL Pro mengharapkan `/u/1/g/` sementara HEAD memakai `/g/`; tes backup mengharapkan kata JSON yang tidak ada pada salinan HEAD. Produk dan tes terkait tidak diubah untuk pekerjaan ini.

## Bukti browser

- Beranda dan testimonial pada viewport aktual 320, 390, 768, dan 1440 px: tidak ada overflow horizontal atau kutipan keluar dari wadah. Screenshot desktop dan ponsel diperiksa.
- Fitur laporan pada 320, 390, 768, dan 1440 px: tidak ada overflow horizontal. Tombol lompat “Laporan dan rekap keuangan” menggulir ke artikel yang benar.
- Gambar laporan berhasil dimuat pada ukuran asli 1080 × 2292; atribut dimensi mengikuti aset tersebut. Isi file gambar milik pengguna tidak diubah.
- Panduan pada 320, 390, 768, dan 1440 px: tidak ada overflow horizontal. Accordion panduan laporan, FAQ ekspor Excel, dan FAQ keuntungan bersih dibuka dan menampilkan informasi terbaru.
- Menu seluler: fokus keyboard terlihat, Enter membuka menu, Escape menutup menu.
- Syarat penggunaan pada 390 px: keterangan lima menu terlaris dan batas selisih kas terlihat dalam dokumen; tidak ada overflow horizontal.
- Kontras teks testimonial dihitung dari warna hasil render terhadap latar bagian: minimum 4,58:1; teks kutipan 12,72:1; label contoh 6,50:1.
- Data testimonial kosong menyembunyikan bagian. Data campuran satu cerita asli simulasi dan satu contoh menampilkan dua cerita dengan tepat satu label contoh. Pemeriksaan dilakukan di memori browser; data sumber dipertahankan.
- Tidak ditemukan console error atau warning pada halaman yang diperiksa.

## Delivery Gate Anti Slop untuk perubahan ini

- PASS R-02: salinan baru tidak memakai em dash.
- PASS R-03: empat viewport diperiksa; bagian baru bersifat statis dan tidak menambah kontrol sentuh.
- PASS R-17: angka preview diberi label Data contoh; tidak ada klaim rating atau jumlah pengguna.
- PASS R-18/R-36/R-38 dengan instruksi pengguna: contoh fiktif diminta secara eksplisit, diberi label per cerita dan penjelasan bagian; tidak diklaim sebagai ulasan nyata atau ulasan Google Play.
- PASS R-23: tidak ada aset baru, foto, atau avatar; contoh testimonial telah diminta pengguna.
- PASS R-24/R-26: tidak ada kontrol atau tujuan navigasi baru; tombol lompat fitur dan accordion yang berkaitan berfungsi.
- PASS R-25: semua teks pada bagian testimonial melewati kontras AA, minimum 4,58:1.
- PASS R-27: data lokal statis, tanpa fetch/loading/error jaringan; daftar kosong menyembunyikan bagian.
- PASS R-28: FAQ yang diubah menjawab ekspor laporan dan batas keuntungan bersih yang memang tersedia dalam aplikasi.
- PASS R-32/R-39: figure, blockquote, figcaption, serta section berjudul memakai elemen semantik; menu tetap dapat dioperasikan dengan keyboard.
- PASS R-33: perubahan dibuat langsung pada source dengan patch, tanpa skrip penulisan ulang CSS.
- PASS R-34: tema terang situs yang ada dipertahankan, tanpa menambahkan pilihan tema baru.
- PASS R-35: build, screenshot, pemeriksaan console, tombol lompat laporan, accordion laporan/Excel/keuntungan, serta menu seluler diperiksa. Interaksi preview, navigasi halaman, FAQ, dan menu juga tercakup tes UI yang lulus; tiga kegagalan lama dicatat di atas.
- PASS R-37: arah berasal dari `docs/visual-guidelines.md`; ENERGY 1 / RHYTHM 2 / MOTION 1 dinyatakan sebelum implementasi.
- PASS R-40: bagian testimonial hanya teks lokal, tanpa media atau permintaan jaringan tambahan; metadata dimensi screenshot diperbarui.
- PASS Purpose-Gate: palet krem/terakota dan font lama menjaga identitas WarungKu; judul dan kutipan memiliki hierarki yang jelas, garis bawah memisahkan cerita. Tidak ada efek visual atau ikon baru.
- PASS Liveliness: Fraunces pada judul mempertahankan identitas; kutipan berukuran lebih besar menjadi fokus; susunan dua kolom beralih menjadi satu kolom pada ponsel; tanpa animasi tambahan.
- PASS Craftsmanship: data dipisahkan ke satu file dengan petunjuk edit di README, kondisi kosong dan campuran telah diperiksa, serta batas kemampuan laporan berasal dari source Android lokal.

Pekerjaan ini belum dideploy. Validasi tidak membuktikan perubahan laporan Android sudah tersedia pada rilis Google Play.
