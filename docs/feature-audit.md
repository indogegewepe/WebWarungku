# Audit kesesuaian informasi Warungku

## Pembaruan laporan, 6 Desember 2026

Bagian laporan diperiksa kembali pada source lokal `D:\Data\Project\WarungKu\AppWarungku`. Bukti terkini berada di `app/src/main/java/com/example/ui/screens/ReportsScreen.kt`, `ui/util/BusinessAnalytics.kt`, `ui/util/ReportPeriod.kt`, dan `data/repository/WarungRepository.kt` (tiga path terakhir relatif terhadap paket `com/example`). Catatan audit 10 Oktober di bawah adalah riwayat, bukan acuan kemampuan laporan terbaru.

- Layar mendukung harian, mingguan (Senin sampai Minggu), dan bulanan, dengan tanggal acuan serta navigasi periode.
- Omzet mencakup penjualan tunai dan berutang; pembayaran piutang menjadi kas masuk tanpa menambah omzet lagi.
- Perbandingan memakai periode sebelumnya. Untuk periode berjalan, batas hari/jam disetarakan dan tanggal yang tidak tersedia pada bulan sebelumnya dibatasi hingga akhir bulan tersebut. Kedua rentang ditampilkan; persentase tidak ditampilkan bila omzet pembanding nol.
- Lima menu terlaris diurutkan menurut jumlah unit terjual dari detail transaksi. Penjualan tanpa detail tetap masuk omzet, tetapi tidak masuk peringkat menu.
- Kas masuk adalah penjualan tunai ditambah pembayaran piutang. Kas keluar adalah pembelian tunai, pembayaran pemasok, dan pengeluaran lain. Selisih kas bukan keuntungan bersih.
- Saldo kas dan sisa piutang saat ini mencakup seluruh riwayat, terpisah dari periode laporan.
- Pilihan ekspor pada layar laporan mencakup harian, mingguan, bulanan, dan tahunan. Excel memuat seluruh periode terpilih; periode berjalan di layar dibatasi hingga sekarang. Perbandingan dan peringkat menu belum menjadi bagian ekspor Excel.

Informasi diselaraskan pada beranda, ilustrasi laporan, fitur, FAQ, panduan, syarat penggunaan, dan README. Screenshot laporan milik pengguna dipertahankan; metadata dimensinya disesuaikan menjadi 1080 × 2292. Pemeriksaan ini tidak mencakup menjalankan aplikasi Android atau memastikan perubahan sudah tersedia di Google Play.

Testimonial beranda memakai draf fiktif atas permintaan pengguna. Pada instruksi berikutnya pengguna meminta label sementara dihapus untuk tampilan produksi, sehingga label tersebut dihapus (override R-18/R-36/R-38). Isi dikelola di `src/data/testimonials.ts`; tidak ada klaim sebagai ulasan Google Play.

Keputusan visual mengikuti `docs/visual-guidelines.md`: ENERGY 1 / RHYTHM 2 / MOTION 2 untuk bagian testimonial setelah pengguna meminta guliran otomatis. Palet dan font lama dipakai agar identitas tetap konsisten; susunan judul di kiri dan kutipan bertumpuk di kanan membedakan cerita dari kartu fitur. Pada ponsel susunan menjadi satu kolom. Garis bawah memisahkan cerita, tanpa avatar atau rating. Gerakan vertikal memakai fade di kedua tepi untuk menandai isi yang berlanjut, berhenti saat hover/fokus/sentuh, dan dinonaktifkan untuk reduced motion. Tombol jeda terpisah dihapus mengikuti edit pengguna pada komponen.

## Riwayat audit, 10 Oktober 2026

Perubahan dilakukan pada website React di `D:\Data\Project\WebWarungku`. Daftar fitur pengguna menjadi kontrak perubahan, lalu diperiksa terhadap source Android saat ini di `D:\Data\Project\Warungku`. Pemeriksaan Android bersifat baca-saja; aplikasi Android tidak dikompilasi atau diuji pada perangkat dalam pekerjaan ini.

## Perubahan informasi website

- Menghapus promosi pemantauan stok, tab dan ilustrasi stok, panduan pengelolaan persediaan, serta roadmap SKU/barcode, kedaluwarsa, dan bahan baku. Tidak ada implementasi pengganti untuk kemampuan tersebut.
- Memposisikan aplikasi sebagai kasir dan pencatatan keuangan operasional: penjualan, pengeluaran, daftar menu, piutang pelanggan, utang modal, laporan, riwayat, dan pengaturan.
- Mengoreksi Pengeluaran dan backup/restore yang sebelumnya ditandai masih dikembangkan menjadi fitur tersedia.
- Menambahkan penjelasan harga transaksi fleksibel dan catatan variasi yang sudah tersedia, detail dan berbagi nota, seluruh periode ekspor Excel, serta pengaturan informasi Wi-Fi pada struk.
- Memperbarui landing page, footer, metadata deskripsi, kartu/perbandingan harga, FAQ, panduan, dokumen legal draf, README, dan preview aplikasi.
- Mempertahankan routing, tema, placeholder, dan interaksi UI. Konfigurasi unduhan tetap digunakan; kolom konfigurasi harga lama dipertahankan untuk kompatibilitas tanpa dipublikasikan.
- Menghapus klaim paket Gratis/Premium, iklan, billing, dan internet wajib yang belum memiliki bukti implementasi. Halaman harga menjelaskan kemampuan saat ini dan ketersediaan kanal resmi.

Tidak ada akses tulis ke Android, migrasi database, penghapusan data, atau perubahan logika bisnis. Angka preview hanya data contoh, tanpa koneksi ke data operasional pengguna.

## Bukti fitur pada source saat ini

Path Android di tabel berikut relatif terhadap `D:\Data\Project\Warungku\app\src\main\java\com\example`, kecuali path manifest dan Gradle yang relatif terhadap root proyek Android.

| Kemampuan | Bukti source | Batas klaim website |
| --- | --- | --- |
| Dashboard | `ui/viewmodel/WarungViewModel.kt:271-322`; `ui/screens/HomeScreen.kt:186-206` | Enam informasi keuangan, dengan periode dan definisi sebagaimana dijelaskan di bawah. |
| Kasir | `ui/screens/SalesScreen.kt:568-646`; detail/share `:490-502` | Harga per transaksi dan catatan variasi per baris keranjang. Pilihan nyata mencakup Setengah, Jumbo, Sedikit Es, dan Bungkus. |
| Pengeluaran | `ui/screens/ExpensesScreen.kt:141-244`; `data/local/entity/Entities.kt:66-77` | Pembelian bahan tunai/tempo dan biaya operasional. Kuantitas merupakan rincian pembelian. |
| Daftar menu | `data/local/entity/Entities.kt:10-16`; `ui/screens/MenuScreen.kt:149-164` | Nama, satuan, harga bawaan, status aktif. Tidak menambahkan klaim kategori/foto atau pengelolaan persediaan. |
| Piutang pelanggan | `ui/viewmodel/WarungViewModel.kt:241-265`; `ui/screens/DebtScreen.kt:270-283` | Penjualan secara piutang, pembayaran, dan sisa kewajiban pelanggan. |
| Utang modal | `ui/viewmodel/WarungViewModel.kt:207-237`; `ui/screens/DebtScreen.kt:235-250` | Kewajiban pembelian bahan tempo kepada pemasok, dikurangi pembayaran pemasok. Bukan klaim pencatatan pinjaman modal umum. |
| Laporan/Excel | `ui/screens/ReportsScreen.kt:126-131` dan `:215-251`; `ui/util/ReportPeriod.kt:13-17` | Layar harian/bulanan; ekspor .xlsx harian/mingguan/bulanan/tahunan. |
| Riwayat/detail/share | `ui/screens/HistoryScreen.kt:63-75,233-251`; `ui/components/TransactionDetailDialog.kt:75-127,160-165`; `ui/util/TransactionMapper.kt:17-30` | Penjualan, pembelian, biaya operasional, dan pembayaran piutang pelanggan; detail dan berbagi nota PNG. |
| Backup/restore | `ui/screens/SettingsScreen.kt:237-267,1138-1164`; `data/repository/WarungRepository.kt:909-926,1063-1075`; `data/local/dao/WarungDao.kt:190-213` | File JSON manual, validasi dan konfirmasi sebelum restore mengganti data aplikasi. |
| Informasi Wi-Fi pada struk | `ui/screens/SettingsScreen.kt:274-348`; `ui/util/InvoiceGenerator.kt:195-199` | SSID dan kata sandi ditampilkan pada gambar nota jika opsi diaktifkan. Tidak ada bukti koneksi printer Wi-Fi. |
| Pencatatan offline | `ui/screens/InitialSetupDialog.kt:91`; `app/src/main/AndroidManifest.xml:1-37`; `app/build.gradle.kts:86-148` | Pencatatan utama lokal/offline; tidak mengklaim iklan atau pembelian paket berbayar. Path manifest dan Gradle relatif terhadap root Android. |

## Arti informasi dashboard

| Informasi | Arti berdasarkan source |
| --- | --- |
| Total saldo | Kumulatif: kas awal + seluruh penjualan tunai + pembayaran piutang pelanggan − seluruh pembelian − biaya operasional. Saat ini pembelian tempo juga dikurangkan dan pembayaran pemasok belum termasuk formula. |
| Penjualan hari ini | Total penjualan hari ini, termasuk pembayaran tunai dan penjualan secara piutang. |
| Pembelian bahan | Nominal pembelian hari ini, termasuk tunai dan tempo. |
| Pengeluaran operasional | Nominal biaya operasional hari ini. |
| Sisa piutang pelanggan | Total penjualan piutang kumulatif dikurangi pembayaran pelanggan yang tercatat; minimum nol. |
| Transaksi terbaru | Maksimal lima transaksi penjualan, pembelian, biaya operasional, atau pembayaran piutang pelanggan; pembayaran pemasok belum masuk daftar terpadu. |

## Ketidaksesuaian dan batas implementasi yang ditemukan

1. **Label Android masih menyebut stok.** `ExpensesScreen.kt:418` memakai “Catat Pembelian Bahan / Stok”, `SettingsScreen.kt:742` memakai “Produk dan stok”, dan komentar `Entities.kt:64` menyebut stok. Entitas dan alur yang diperiksa tidak menunjukkan sistem manajemen persediaan. Referensi website sudah dihapus; source Android ini tidak diedit dalam pekerjaan website.
2. **Total saldo belum mencakup seluruh arus kas utang modal.** Pembelian tempo dikurangkan dari saldo, tetapi pembayaran pemasok belum dimasukkan (`WarungViewModel.kt:271-288`). Teks Android `DebtScreen.kt:465` menyebut pembayaran pemasok mengurangi kas, yang belum sesuai formula tersebut. Website menjelaskan saldo menurut catatan aplikasi dan tidak menjanjikan saldo kas aktual untuk seluruh alur utang modal. Perbaikannya membutuhkan pekerjaan logika bisnis terpisah.
3. **Pembayaran pemasok belum masuk riwayat terpadu.** `TransactionMapper.kt:17-30` hanya menggabungkan penjualan, pembelian, biaya operasional, dan pembayaran piutang pelanggan. Panduan website membatasi jenis riwayat sesuai source.
4. **Empat periode belum semuanya menjadi tampilan rekap di layar.** Harian dan bulanan tersedia di layar; mingguan dan tahunan tersedia melalui ekspor Excel. Deskripsi dan panduan membedakannya.
5. **Piutang Excel dan dashboard memiliki cakupan waktu berbeda.** Ekspor menghitung penjualan secara piutang dan pembayaran pada periode terpilih (`WarungRepository.kt:443-464`), sedangkan dashboard menampilkan sisa piutang kumulatif. Keduanya tidak disebut sebagai angka yang selalu sama.
6. **Wi-Fi pada struk bukan koneksi printer jaringan.** Source mengatur visibilitas SSID/password pada nota. Deskripsi diperjelas tanpa menambahkan kemampuan pencetakan jaringan.
7. **Backup/restore sudah tersedia, tetapi manual.** Tidak ditemukan fitur sinkronisasi cloud atau pencadangan otomatis yang dikelola aplikasi. Restore mengganti data saat ini; panduan meminta pencadangan sebelum proses tersebut. Manifest mengaktifkan backup platform Android (`AndroidManifest.xml:6`, `res/xml/data_extraction_rules.xml:7-12`), tetapi ini tidak membuktikan fitur sinkronisasi atau backup otomatis milik Warungku; perilaku platform tidak diuji.

8. **Paket berbayar dan iklan belum terbukti diimplementasikan.** Source Android dan dependensinya tidak menunjukkan SDK iklan, billing, atau pembatasan akses Premium. Manifest tidak memiliki izin INTERNET/BILLING (`app/src/main/AndroidManifest.xml:1-37`), dependensi tidak mencantumkan SDK iklan/billing (`app/build.gradle.kts:86-148`), dan setup awal menyebut penggunaan offline (`ui/screens/InitialSetupDialog.kt:91`). Kata Premium pada `ui/util/DeveloperConfig.kt:70-74` hanya digunakan untuk menebak label dari nama paket. Klaim pembelian, pemulihan pembelian, iklan, dan internet wajib pada website dihapus. Nilai harga lama tidak ditampilkan; harga resmi dan listing Google Play belum diverifikasi.

Dokumen legal tetap draf. Audit source ini tidak menilai kepatuhan dokumen legal atau memverifikasi listing Google Play.

## Validasi website

Pengujian memeriksa navigasi seluruh halaman, tab preview finansial, menu seluler, FAQ, modal unduhan, kesesuaian delapan fitur tersedia, panduan ekspor/backup/restore, serta tidak adanya klaim fitur persediaan atau paket berbayar fiktif pada halaman yang dirender.

- `npm.cmd test`: berhasil; typecheck, format, oxlint, stylelint, 22 tes dalam dua file, serta build produksi.
- Browser Edge: tujuh rute termasuk 404, masing-masing pada lebar 1440, 390, dan 320 px; tidak ditemukan overflow horizontal, klaim persediaan, atau exception runtime.
- Empat tab preview dapat dibuka pada ketiga ukuran; konten ponsel dapat digulir tanpa overflow horizontal.
- Penelusuran source, metadata, README, dan teks halaman tidak menemukan promosi fitur stok. Istilah persediaan dalam dokumen audit ini digunakan untuk mencatat referensi yang telah dihapus dan temuan pada source Android.

Pemeriksaan ini memvalidasi website dan kesesuaian teks dengan source Android yang dibaca. Tidak ada pengujian perangkat Android, printer, distribusi Google Play, atau migrasi database.
