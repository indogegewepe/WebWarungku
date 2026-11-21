# Warungku — website informasi aplikasi

Warungku adalah aplikasi kasir dan pencatatan keuangan operasional warung untuk transaksi penjualan, pengeluaran, daftar menu, piutang pelanggan, utang modal, laporan usaha, dan pencadangan data.

Website ini memakai React 19, TypeScript, Mantine 9, Tabler Icons, dan Vite. Tema oranye hangat, tata letak responsif, serta placeholder gambar dipertahankan. Preview memakai data contoh; website tidak terhubung ke database aplikasi Android.

## Menjalankan

Gunakan Node.js 22.12 atau lebih baru:

```bash
npm install
npm run dev
```

Pada Windows PowerShell, gunakan `npm.cmd install` dan `npm.cmd run dev` jika `npm.ps1` diblokir. Buka URL lokal yang ditampilkan Vite, biasanya `http://localhost:5173`.

```bash
npm run build       # Build produksi di dist/
npm run preview     # Preview hasil build
npm test            # Typecheck, format, lint, pengujian UI, dan build
```

## Fitur aplikasi yang dijelaskan

| Fitur | Kemampuan saat ini |
| --- | --- |
| Dashboard penjualan | Total saldo menurut catatan aplikasi, penjualan hari ini, pembelian bahan hari ini, pengeluaran operasional hari ini, sisa piutang pelanggan, dan transaksi terbaru. |
| Penjualan / Kasir | Harga transaksi fleksibel, catatan variasi pembelian, detail transaksi, dan berbagi informasi transaksi. |
| Pengeluaran | Pencatatan pembelian bahan dan biaya operasional beserta riwayatnya. |
| Daftar menu warung | Nama menu, satuan, harga bawaan, dan status aktif sebagai referensi transaksi kasir. |
| Buku piutang pelanggan dan utang modal | Piutang dari penjualan pelanggan serta kewajiban pembelian bahan secara tempo kepada pemasok, termasuk pencatatan pembayaran dan sisa kewajiban. |
| Laporan dan rekap keuangan | Rekap di layar untuk harian/bulanan; ekspor Excel (.xlsx) untuk harian, mingguan, bulanan, dan tahunan. |
| Riwayat transaksi | Riwayat penjualan, pembelian, biaya operasional, dan pembayaran piutang pelanggan dengan detail serta berbagi nota. |
| Pengaturan | Backup otomatis setelah login Google, backup JSON manual, restore file dengan validasi/konfirmasi, serta pengaturan informasi Wi-Fi yang ditampilkan pada struk. |

Pembelian bahan dicatat sebagai pengeluaran atau kewajiban keuangan. Kuantitas pembelian merupakan rincian transaksi. Daftar menu menjadi referensi kasir.

Total saldo mengikuti perhitungan aplikasi yang dijelaskan pada panduan dashboard. Saldo piutang pada dashboard bersifat kumulatif, sedangkan ringkasan piutang ekspor Excel mengikuti periode terpilih. Restore mengganti data saat ini dengan isi file yang dipilih; panduan menjelaskan pencadangan sebelum pemulihan. Pengaturan Wi-Fi menampilkan nama jaringan dan kata sandi pada nota yang dibagikan.

## Halaman dan interaksi

- `/`: pengenalan, preview Dashboard/Kasir/Pengeluaran/Utang-Piutang, fitur utama/tambahan, langkah penggunaan, privasi, ketersediaan aplikasi, FAQ, dan CTA.
- `/fitur`: delapan fitur yang tersedia, definisi informasi dashboard, dan penjelasan penggunaan.
- `/harga`: kemampuan saat ini, status kanal unduhan, informasi ketersediaan harga resmi, dan FAQ.
- `/panduan`: panduan kemampuan yang tersedia dan FAQ.
- `/privasi` serta `/syarat`: dokumen draf yang menjelaskan data penjualan, pengeluaran, menu, dan utang-piutang.
- Rute lain menampilkan halaman 404.

Menu seluler, accordion, tab preview, dan modal informasi unduhan tetap dapat digunakan. Routing memakai URL bersih dan memerlukan SPA fallback; konfigurasi untuk Vercel dan Apache sudah tersedia. Tidak ada animasi JavaScript.

## SEO dan Google Search Console

- Domain kanonis: `https://warungku.bagasuwaidha.my.id/`.
- `public/robots.txt` mengizinkan crawler dan menunjuk ke sitemap.
- `public/sitemap.xml` memuat seluruh halaman publik yang layak diindeks.
- Judul, deskripsi, canonical, Open Graph, Twitter Card, dan robots meta diperbarui per halaman.
- Halaman yang tidak ditemukan diberi `noindex, nofollow`.
- Verifikasi Google Search Console tetap disediakan melalui meta tag pada `index.html`.

Sesudah versi terbaru dideploy, tambahkan `sitemap.xml` di Google Search Console dan gunakan Inspeksi URL pada halaman utama untuk meminta pengindeksan. Pastikan `/fitur` dan URL bersih lainnya dapat dibuka langsung tanpa 404 dari server.

## Mengubah konten dan placeholder

| File | Isi |
| --- | --- |
| `src/data/content.ts` | Definisi aplikasi, konfigurasi, fitur, arti informasi dashboard, FAQ, panduan, serta dokumen legal. |
| `src/theme.ts` | Palet `warung`, primary color, font, dan default komponen Mantine. |
| `src/components/SiteLayout.tsx` | AppShell, navigasi, header, dan footer. |
| `src/components/WarungUI.tsx` | Heading, unduhan, badge, placeholder, kartu ketersediaan, serta FAQ. |
| `src/components/AppPreview.tsx` | Ilustrasi dengan data keuangan contoh dan ikon menu placeholder. |
| `src/pages/Home.page.tsx` | Bagian landing page. |
| `src/pages/Details.pages.tsx` | Fitur, ketersediaan, panduan, legal, serta 404. |
| `src/styles.css` | Gaya global dan aturan responsif. |
| `docs/feature-audit.md` | Bukti source aplikasi, perubahan informasi website, dan ketidaksesuaian implementasi yang ditemukan. |

Isi `siteConfig.playStoreUrl` untuk mengaktifkan tujuan unduhan Google Play. Jika kosong, tombol menampilkan pemberitahuan bahwa tautan belum tersedia. `contactEmail` dan `developerName` dapat diisi sesuai identitas resmi. Situs belum mencantumkan harga resmi; kolom konfigurasi harga lama dipertahankan untuk kompatibilitas dan tidak dipublikasikan.

`MediaPlaceholder` memakai kotak abu-abu dan ikon gambar. Ganti dengan `Image` Mantine atau screenshot asli ketika aset tersedia. Preview finansial menggunakan data ilustrasi yang ditandai jelas. Tidak ada file Excel/backup palsu yang dapat diunduh dari website.

Dokumen legal tetap draf dengan placeholder tanggal dan kontak. Font Fraunces dan Plus Jakarta Sans dimuat melalui Google Fonts dengan fallback serif/sans-serif.
