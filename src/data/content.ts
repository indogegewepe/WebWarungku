export interface SiteConfig {
  playStoreUrl: string;
  proUrl: string;
  premiumPrice: number;
  premiumPriceFinal: boolean;
  contactEmail: string;
  supportPhone: string;
  siteUrl: string;
  developerName: string;
  developerUrl: string;
}

export type FeatureStatus = 'tersedia' | 'kembang';

export interface Faq {
  q: string;
  a: string;
}

export interface HomeFeature {
  num: string;
  title: string;
  status: FeatureStatus;
  desc: string;
  benefit: string;
  vg: string;
}

export interface MoreFeature {
  icon: string;
  name: string;
  desc: string;
  status: FeatureStatus;
}

export interface Feature {
  id: string;
  hidden?: boolean;
  icon: string;
  name: string;
  status: FeatureStatus;
  vg?: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  problem: string;
  steps: string[];
}

export interface Guide {
  title: string;
  steps: string[];
  note?: string;
}

export interface LegalSection {
  title: string;
  paragraphs: string[];
  items?: string[];
}

export interface LegalDocument {
  title: string;
  description: string;
  notice: string;
  sections: LegalSection[];
}

// Empty values mean the corresponding public destination is not yet available.
export const siteConfig: SiteConfig = {
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.geona.warungku.free',
  proUrl: 'https://groups.google.com/g/goenalabs-testers',
  premiumPrice: 99000,
  premiumPriceFinal: true,
  contactEmail: 'bagasuwaidha007@gmail.com',
  supportPhone: '+62 896-1699-2877',
  siteUrl: 'https://warungku.bagasuwaidha.my.id/',
  developerName: 'GoenaLabs',
  developerUrl: 'https://bagasuwaidha.my.id',
};

export function formatRupiah(value: number): string {
  return `Rp${value.toLocaleString('id-ID')}`;
}

export const premiumLabel = `${formatRupiah(siteConfig.premiumPrice)}${siteConfig.premiumPriceFinal ? '' : '*'}`;

export const appDefinition =
  'Warungku adalah aplikasi kasir dan pencatatan keuangan warung untuk mengelola penjualan, pengeluaran, utang-piutang, serta laporan usaha dalam satu aplikasi.';

export const coreFeatureSummary =
  'Kasir, pengeluaran, daftar menu, utang-piutang, laporan keuangan, riwayat transaksi, serta pencadangan dan pemulihan data.';

export const offlineEditionNote =
  'Data usaha tersimpan di HP dan fitur utama dapat digunakan tanpa internet. Login Google dan backup otomatis memerlukan koneksi internet.';

export const editionInformation = {
  title: 'Kenali edisi Gratis dan Pro',
  availability: 'WarungKu sudah rilis dan tersedia untuk diunduh melalui Google Play.',
  editions: [
    {
      name: 'WarungKu Gratis',
      description:
        'Semua kebutuhan dasar usaha dalam satu aplikasi: kasir, menu, pencatatan keuangan, transaksi, laporan, penyimpanan lokal, serta backup dan pemulihan data.',
    },
    {
      name: 'WarungKu Pro',
      description: `Dukung kami untuk pengembangan fitur ke depannya dengan memilih versi Pro seharga ${premiumLabel}. Fitur Pro saat ini sama dengan versi Gratis.`,
    },
  ],
};

export const editionFeatures = {
  gratis: [
    'Kasir dan pencatatan penjualan cepat',
    'Manajemen menu dan harga fleksibel',
    'Pencatatan pemasukan dan pengeluaran',
    'Riwayat transaksi dan struk digital',
    'Laporan penjualan dan keuangan',
    'Penyimpanan data lokal di HP',
    'Backup dan pemulihan data',
  ],
  premium: [
    'Seluruh fitur versi Gratis',
    'Fitur saat ini sama dengan versi Gratis',
    'Mendukung pengembangan fitur WarungKu ke depannya',
  ],
};

export const featureSupplements: Record<string, string> = {
  'f-dashboard':
    'Total saldo bukan keuntungan bersih. Gunakan ringkasan untuk memantau catatan usaha dengan tetap memperhatikan batas perhitungan saldo di bawah ini.',
  'f-transaksi':
    'Kurangi pencatatan manual: total dihitung otomatis dari harga dan jumlah. Sesuaikan harga sesuai pesanan, misalnya setengah porsi atau jumbo; harga porsi tidak ditentukan otomatis. Setelah disimpan, bagikan nota sebagai gambar png melalui detail penjualan.',
  'f-laporan':
    'Omzet mencakup penjualan tunai dan berutang, pembayaran piutang tidak menambah omzet lagi. Kas masuk berasal dari penjualan tunai dan pembayaran piutang. Kas keluar mencakup pembelian tunai, pembayaran pemasok, dan biaya usaha.',
  'f-riwayat':
    'Detail pembelian yang tersimpan memuat menu, jumlah, harga, subtotal, total, dan metode pembayaran. Periksa kembali saat detail pesanan terlupakan, lalu gunakan Bagikan Nota jika diperlukan.',
  'f-pengaturan':
    'Login Google untuk backup otomatis ke Google Drive Anda. Backup manual dan pemulihan melalui file cadangan juga tersedia.',
};

export const faqSupplements: Record<string, string> = {
  'Apakah Warungku bisa digunakan tanpa internet?': offlineEditionNote,
  'Bagaimana cara memindahkan atau memulihkan data?':
    'Cadangan otomatis tersimpan di Google Drive akun Google yang Anda gunakan. Pemulihan melalui file cadangan juga tersedia.',
};

export const guideSupplements: Record<string, string> = {
  'Mencatat penjualan melalui Kasir': featureSupplements['f-transaksi'],
  'Membuat cadangan data':
    'Login Google untuk backup otomatis ke Google Drive Anda. Anda juga dapat menyimpan file cadangan manual di lokasi pilihan Anda.',
};

export const dashboardMetrics: { label: string; description: string }[] = [
  {
    label: 'Total saldo',
    description:
      'Total saldo merangkum uang awal, penjualan tunai, pembayaran piutang pelanggan, pembelian tunai, pembayaran utang pemasok, dan biaya usaha yang dicatat. Pembelian berutang baru mengurangi saldo ketika dibayar, termasuk pembayaran awal atau cicilan. Total saldo bukan laba bersih.',
  },
  {
    label: 'Penjualan hari ini',
    description: 'Nilai penjualan yang tercatat hari ini, baik tunai maupun berutang.',
  },
  {
    label: 'Pembelian bahan',
    description: 'Nilai pembelian bahan yang tercatat hari ini, baik tunai maupun berutang.',
  },
  {
    label: 'Biaya menjalankan warung',
    description: 'Nilai biaya menjalankan warung yang tercatat hari ini.',
  },
  {
    label: 'Sisa piutang pelanggan',
    description:
      'Total tagihan pelanggan yang belum dibayar dari seluruh catatan penjualan berutang, setelah dikurangi pembayaran yang sudah diterima. Jika hasilnya kurang dari nol, aplikasi menampilkan nol.',
  },
  {
    label: 'Transaksi terbaru',
    description:
      'Lima catatan terbaru dari penjualan, pembelian bahan, biaya menjalankan warung, dan pembayaran piutang pelanggan. Total pembayaran dan sisa utang kepada pemasok diperiksa pada buku utang modal.',
  },
];

export const faqs: Faq[] = [
  {
    q: 'Apa kegunaan Warungku?',
    a: appDefinition,
  },
  {
    q: 'Apakah Warungku bisa digunakan tanpa internet?',
    a: 'Ya. Pencatatan penjualan, pengeluaran, daftar menu, dan utang-piutang dapat digunakan tanpa internet. Catatan usaha tersimpan di HP Anda.',
  },
  {
    q: 'Di mana data transaksi saya disimpan?',
    a: 'Catatan usaha, termasuk penjualan, pengeluaran, daftar menu, dan utang-piutang, disimpan di HP Anda. Setelah login Google, Anda dapat menggunakan backup otomatis. Situs web ini tidak membaca data keuangan warung Anda. Backup manual dan Restore juga tersedia pada Pengaturan.',
  },
  {
    q: 'Untuk apa daftar menu warung?',
    a: 'Daftar menu menyimpan nama menu atau produk, satuan, harga jual, dan status aktifnya. Menu yang tersimpan menjadi pilihan saat mencatat penjualan.',
  },
  {
    q: 'Apakah harga jual bisa disesuaikan saat transaksi?',
    a: 'Ya. Anda bisa mengubah harga setiap menu saat transaksi dan menambahkan catatan porsi atau pilihan pesanan yang tersedia. Periksa harga dan total sebelum menyimpan, lalu akses detail transaksi untuk membagikan informasinya kepada pelanggan.',
  },
  {
    q: 'Apa yang dicatat pada fitur Pengeluaran?',
    a: 'Pengeluaran digunakan untuk mencatat pembelian bahan dan biaya menjalankan warung. Riwayatnya membantu Anda memeriksa uang yang keluar dari warung. Pembelian bahan yang belum dibayar tercatat sebagai utang kepada pemasok pada buku utang modal.',
  },
  {
    q: 'Apa perbedaan piutang pelanggan dan utang modal?',
    a: 'Piutang pelanggan adalah uang yang masih perlu dibayar pelanggan kepada warung. Utang modal pada aplikasi mencatat pembelian bahan dari pemasok yang belum dibayar. Total pembayaran dan sisa utang masing-masing dapat diperiksa pada bukunya.',
  },
  {
    q: 'Apakah laporan bisa disimpan sebagai file Excel?',
    a: 'Ya. Laporan Excel tersedia untuk harian, mingguan, bulanan, dan tahunan. Pilih periode, lalu simpan atau bagikan file laporan. Di aplikasi, Anda juga dapat meninjau omzet, perbandingan penjualan, lima menu terlaris, dan ringkasan kas.',
  },
  {
    q: 'Bagaimana cara menggunakan backup otomatis?',
    a: 'Login Google di aplikasi untuk backup otomatis ke Google Drive Anda. Cadangan terhubung dengan akun Google masing-masing pengguna. Backup manual juga tersedia pada Pengaturan.',
  },
  {
    q: 'Bagaimana cara memindahkan atau memulihkan data?',
    a: 'Buka Pengaturan dan pilih Restore untuk memulihkan data dari file cadangan. Pilih file yang ingin dipakai, ikuti konfirmasi, lalu periksa catatan setelah pemulihan selesai.',
  },
  {
    q: 'Untuk apa pengaturan Wi-Fi pada struk?',
    a: 'Pengaturan ini mengatur apakah informasi Wi-Fi warung ditampilkan pada struk. Anda dapat mengisi nama Wi-Fi dan kata sandi, lalu mengaktifkan Tampilkan WiFi di Struk bila ingin membagikannya kepada pelanggan.',
  },
  {
    q: 'Apakah saya harus membuat akun?',
    a: 'Tidak perlu membuat akun untuk mencatat data. Data langsung tersimpan di HP Anda. Jika ingin menggunakan backup otomatis, cukup login Google.',
  },
  {
    q: 'Bagaimana cara mendapatkan aplikasi Warungku?',
    a: 'WarungKu sudah rilis. Unduh aplikasi melalui tombol Google Play pada situs ini.',
  },
  {
    q: 'Bagaimana cara menghubungi pengembang?',
    a: siteConfig.contactEmail
      ? `Untuk bantuan dan dukungan, hubungi ${siteConfig.supportPhone} atau email ${siteConfig.contactEmail}. Anda juga dapat memeriksa halaman Panduan untuk pertanyaan penggunaan umum.`
      : 'Kontak bantuan sedang disiapkan dan akan diumumkan di halaman ini serta bagian bawah situs. Anda dapat memeriksa halaman Panduan untuk pertanyaan penggunaan umum.',
  },
  {
    q: 'Apakah WarungKu gratis?',
    a: `${editionInformation.availability} WarungKu Gratis dapat digunakan tanpa biaya. Versi Pro seharga ${premiumLabel} memiliki fitur yang sama dengan versi Gratis dan merupakan dukungan untuk pengembangan fitur ke depannya.`,
  },
  {
    q: 'Bagaimana cara melihat kembali detail transaksi?',
    a: 'Buka Riwayat transaksi, lalu pilih transaksi penjualan untuk memeriksa menu, jumlah, harga, subtotal, total, dan metode pembayaran yang tersimpan. Gunakan Bagikan Nota untuk membagikan gambar nota kepada pelanggan.',
  },
  {
    q: 'Apakah WarungKu dapat menghitung keuntungan bersih?',
    a: 'Belum secara lengkap. Laporan menampilkan selisih kas, yaitu kas masuk dikurangi kas keluar. Angka ini belum memperhitungkan seluruh biaya produksi dan bukan keuntungan bersih. Total saldo pada dashboard juga bukan keuntungan bersih.',
  },
];

export const homeFeatures: HomeFeature[] = [
  {
    num: '01',
    title: 'Ringkasan penjualan',
    status: 'tersedia',
    desc: 'Lihat total saldo menurut catatan aplikasi, penjualan hari ini, pembelian bahan, pengeluaran untuk menjalankan warung, sisa piutang pelanggan, dan transaksi terbaru.',
    benefit: 'Ringkasan kegiatan dan keuangan warung mudah diperiksa dari satu tampilan.',
    vg: 'dashboard',
  },
  {
    num: '02',
    title: 'Penjualan / Kasir',
    status: 'tersedia',
    desc: 'Catat penjualan dari daftar menu, sesuaikan harga jual setiap menu saat transaksi, dan beri catatan variasi pembelian yang tersedia. Detail transaksi dapat dibagikan kepada pelanggan.',
    benefit: 'Penjualan tercatat rapi dan informasinya mudah diakses kembali.',
    vg: 'receipt',
  },
  {
    num: '03',
    title: 'Pencatatan pengeluaran',
    status: 'tersedia',
    desc: 'Catat pembelian bahan dan biaya menjalankan warung, lalu periksa riwayat pengeluaran yang sudah tersimpan.',
    benefit: 'Pengeluaran usaha memiliki catatan yang mudah diperiksa.',
    vg: 'expense',
  },
  {
    num: '04',
    title: 'Laporan dan rekap keuangan',
    status: 'tersedia',
    desc: 'Tinjau omzet harian, mingguan, atau bulanan, bandingkan penjualan dengan periode sebelumnya, dan lihat lima menu terlaris. Periksa kas masuk, kas keluar, serta selisih kas. Ekspor Excel tersedia hingga periode tahunan.',
    benefit: 'Perubahan penjualan dan menu yang paling banyak terjual lebih mudah diperiksa.',
    vg: 'chart',
  },
];

export const moreFeatures: MoreFeature[] = [
  {
    icon: 'i-menu',
    name: 'Daftar menu warung',
    desc: 'Kelola menu atau produk sebagai pilihan saat mencatat penjualan.',
    status: 'tersedia',
  },
  {
    icon: 'i-book',
    name: 'Piutang pelanggan dan utang modal',
    desc: 'Pisahkan tagihan pelanggan dari utang pembelian bahan kepada pemasok.',
    status: 'tersedia',
  },
  {
    icon: 'i-receipt',
    name: 'Riwayat transaksi',
    desc: 'Akses catatan tersimpan, lihat detail, dan bagikan informasi transaksi penjualan.',
    status: 'tersedia',
  },
  {
    icon: 'i-refresh',
    name: 'Pengaturan dan keamanan data',
    desc: 'Login Google untuk backup otomatis, pulihkan catatan, dan atur informasi Wi-Fi pada struk.',
    status: 'tersedia',
  },
];

export const features: Feature[] = [
  {
    id: 'f-dashboard',
    icon: 'i-chart',
    name: 'Ringkasan penjualan',
    status: 'tersedia',
    vg: 'dashboard',
    image: '/asset/Dashboard.webp',
    imageWidth: 1080,
    imageHeight: 2284,
    problem:
      'Ringkasan penjualan dan keuangan membantu pemilik warung memeriksa aktivitas usaha tanpa membuka setiap catatan satu per satu.',
    steps: [
      'Buka Dashboard (ringkasan penjualan) untuk melihat ringkasan aktivitas usaha.',
      'Periksa total saldo menurut catatan aplikasi dan penjualan hari ini.',
      'Lihat pembelian bahan hari ini, biaya menjalankan warung hari ini, dan sisa piutang pelanggan.',
      'Periksa transaksi terbaru dari penjualan, pembelian bahan, biaya menjalankan warung, dan pembayaran piutang pelanggan.',
    ],
  },
  {
    id: 'f-transaksi',
    icon: 'i-receipt',
    name: 'Penjualan / Kasir',
    status: 'tersedia',
    vg: 'receipt',
    image: '/asset/Kasir.webp',
    imageWidth: 1080,
    imageHeight: 2291,
    problem:
      'Penjualan yang dicatat saat transaksi berlangsung lebih mudah diperiksa kembali. Kasir dapat mengubah harga jual sesuai pesanan yang sedang dilayani.',
    steps: [
      'Buka Penjualan / Kasir dan pilih menu yang dibeli.',
      'Gunakan catatan porsi atau variasi pembelian sesuai pilihan yang tersedia.',
      'Sesuaikan harga jual setiap menu saat transaksi bila diperlukan, lalu periksa total.',
      'Simpan transaksi, buka detailnya, dan bagikan informasi kepada pelanggan bila diperlukan.',
    ],
  },
  {
    id: 'f-pengeluaran',
    icon: 'i-coin',
    name: 'Pengeluaran',
    status: 'tersedia',
    vg: 'expense',
    image: '/asset/Pengeluaran.webp',
    imageWidth: 1080,
    imageHeight: 1314,
    problem:
      'Pembelian bahan dan biaya menjalankan warung perlu dicatat agar pengeluaran usaha dapat ditelusuri melalui riwayatnya.',
    steps: [
      'Buka Pengeluaran dan pilih pencatatan pembelian bahan atau biaya menjalankan warung.',
      'Isi informasi serta nilai pengeluaran sesuai transaksi yang dilakukan.',
      'Periksa catatan sebelum menyimpannya.',
      'Buka riwayat pengeluaran untuk meninjau catatan yang sudah tersimpan.',
    ],
  },
  {
    id: 'f-menu',
    icon: 'i-menu',
    name: 'Kelola daftar menu warung',
    status: 'tersedia',
    image: '/asset/Daftar%20Menu.webp',
    imageWidth: 1080,
    imageHeight: 2297,
    problem:
      'Daftar menu atau produk yang tertata menjadi pilihan saat melayani penjualan dan membantu kasir memilih menu yang benar.',
    steps: [
      'Buka pengelolaan daftar menu warung.',
      'Tambahkan nama menu, satuan, dan harga jual sesuai formulir aplikasi.',
      'Perbarui informasi menu dan status aktifnya bila diperlukan.',
      'Pilih menu yang sudah tersimpan ketika melakukan transaksi kasir.',
    ],
  },
  {
    id: 'f-utang',
    icon: 'i-book',
    name: 'Buku piutang pelanggan dan utang modal',
    status: 'tersedia',
    vg: 'debt',
    image: '/asset/Hutang.webp',
    imageWidth: 1080,
    imageHeight: 1371,
    problem:
      'Piutang pelanggan adalah tagihan warung kepada pelanggan. Utang modal pada aplikasi adalah pembayaran pembelian bahan yang masih harus dilunasi kepada pemasok. Catatan yang terpisah membantu pemilik usaha memahami keduanya.',
    steps: [
      'Buka buku piutang pelanggan untuk memeriksa tagihan dan mencatat pembayaran pelanggan.',
      'Catat pembelian bahan berutang melalui Pengeluaran untuk membuat catatan utang modal kepada pemasok.',
      'Buka buku utang modal untuk melihat utang dan mencatat pembayaran kepada pemasok.',
      'Periksa sisa tagihan pelanggan dan sisa utang kepada pemasok pada buku masing-masing.',
    ],
  },
  {
    id: 'f-laporan',
    icon: 'i-chart',
    name: 'Laporan dan rekap keuangan',
    status: 'tersedia',
    vg: 'chart',
    image: '/asset/Laporan.webp',
    imageWidth: 1080,
    imageHeight: 2292,
    problem:
      'Laporan membantu meninjau omzet, perubahan penjualan, lima menu paling banyak terjual, serta uang masuk dan keluar pada periode yang dipilih.',
    steps: [
      'Buka Laporan, lalu pilih harian, mingguan, atau bulanan. Gunakan panah atau pilih tanggal acuan untuk mengubah periode. Mingguan dihitung dari Senin sampai Minggu.',
      'Bandingkan omzet dengan periode sebelumnya. Untuk periode berjalan, pembanding dibatasi hingga hari dan jam yang setara; periksa kedua rentang waktu di layar.',
      'Lihat lima menu terlaris berdasarkan jumlah unit terjual. Penjualan tanpa detail menu tetap masuk omzet, tetapi tidak masuk peringkat menu.',
      'Periksa kas masuk, kas keluar, dan selisih kas. Saldo kas dan sisa piutang saat ini mencakup seluruh riwayat, terpisah dari periode laporan.',
      'Pilih laporan harian, mingguan, bulanan, atau tahunan, lalu simpan ke Excel.',
      'Ekspor memuat seluruh periode terpilih agar laporan mudah diperiksa kembali.',
    ],
  },
  {
    id: 'f-riwayat',
    icon: 'i-receipt',
    name: 'Riwayat transaksi',
    status: 'tersedia',
    vg: 'receipt',
    image: '/asset/History.webp',
    imageWidth: 1080,
    imageHeight: 1933,
    problem:
      'Catatan yang sudah tersimpan perlu mudah ditemukan saat pemilik warung ingin memeriksa aktivitas usaha atau membagikan informasi penjualan kepada pelanggan.',
    steps: [
      'Buka Riwayat transaksi untuk melihat penjualan, pembelian bahan, biaya menjalankan warung, dan pembayaran piutang pelanggan.',
      'Pilih transaksi penjualan untuk membuka detailnya.',
      'Baca detail transaksi yang ingin diperiksa.',
      'Gunakan pilihan berbagi pada detail penjualan untuk mengirim informasi kepada pelanggan.',
    ],
  },
  {
    id: 'f-pengaturan',
    icon: 'i-refresh',
    name: 'Pengaturan',
    status: 'tersedia',
    image: '/asset/Setting.webp',
    imageWidth: 1080,
    imageHeight: 2285,
    problem:
      'Pengaturan membantu Anda membuat salinan data, memulihkan catatan usaha, dan mengatur informasi Wi-Fi yang ingin ditampilkan pada struk pelanggan.',
    steps: [
      'Login Google untuk menggunakan backup otomatis. Backup manual juga tersedia pada Pengaturan.',
      'Pilih Restore untuk memulihkan data dari file cadangan. Setelah Anda mengonfirmasi, data yang ada akan diganti dengan isi cadangan.',
      'Isi nama Wi-Fi dan kata sandi yang ingin dibagikan pada struk.',
      'Atur Tampilkan WiFi di Struk sesuai kebutuhan warung.',
    ],
  },
  {
    id: 'f-pre-order',
    hidden: true,
    icon: 'i-receipt',
    name: 'Pesanan di muka',
    status: 'kembang',
    problem:
      'Pesanan yang dibuat sebelum waktu pengambilan mudah terlewat atau bercampur dengan transaksi langsung. Fitur pesanan di muka direncanakan untuk membantu warung mencatat detail pesanan, jadwal pengambilan, status pembayaran, dan perkembangan pesanan di satu tempat.',
    steps: [
      'Catat identitas pelanggan dan menu yang dipesan lebih awal.',
      'Tentukan jadwal pengambilan atau penyelesaian pesanan.',
      'Pantau status pembayaran dan perkembangan penyiapan pesanan.',
      'Selesaikan pesanan di muka tanpa mencampurkannya dengan antrean transaksi langsung.',
    ],
  },
  {
    id: 'f-open-bill',
    hidden: true,
    icon: 'i-wallet',
    name: 'Tagihan sementara',
    status: 'kembang',
    problem:
      'Pelanggan terkadang menambah pesanan sebelum membayar, sehingga pencatatan terpisah berisiko membuat pesanan atau total tagihan terlewat. Fitur tagihan sementara direncanakan untuk menyimpan tagihan sementara, menambahkan pesanan secara bertahap, dan menyelesaikan pembayaran dalam satu transaksi.',
    steps: [
      'Buka tagihan sementara untuk pelanggan atau meja yang sedang dilayani.',
      'Tambahkan menu ke tagihan selama pesanan masih berlangsung.',
      'Periksa seluruh pesanan dan total tagihan sebelum pembayaran.',
      'Tutup tagihan sementara setelah transaksi dibayar dan disimpan.',
    ],
  },
];

export const guides: Guide[] = [
  {
    title: 'Memulai penggunaan Warungku',
    steps: [
      'Gunakan tautan unduhan resmi pada situs ini ketika tautannya sudah tersedia.',
      'Buka aplikasi untuk mulai mencatat kegiatan warung.',
      'Kenali Dashboard (ringkasan penjualan), Penjualan / Kasir, Pengeluaran, daftar menu, buku utang-piutang, Laporan, Riwayat transaksi, dan Pengaturan.',
      'Siapkan daftar menu yang dijual sebelum mulai mencatat penjualan.',
    ],
    note: 'Website ini menyediakan informasi aplikasi. Gunakan aplikasi Warungku untuk mencatat kegiatan usaha.',
  },
  {
    title: 'Membaca ringkasan penjualan',
    steps: [
      'Buka Dashboard (ringkasan penjualan) untuk melihat ringkasan usaha.',
      'Periksa penjualan hari ini dan transaksi terbaru.',
      'Tinjau pembelian bahan hari ini, biaya menjalankan warung hari ini, dan sisa piutang pelanggan.',
      'Baca penjelasan cara menghitung saldo di bawah ini.',
    ],
    note: dashboardMetrics[0].description,
  },
  {
    title: 'Mencatat penjualan melalui Kasir',
    steps: [
      'Buka Penjualan / Kasir dan pilih menu yang dibeli pelanggan.',
      'Gunakan catatan porsi atau variasi pembelian yang tersedia pada aplikasi.',
      'Sesuaikan harga jual setiap menu saat transaksi bila diperlukan dan periksa total.',
      'Simpan transaksi, lalu buka detail untuk memeriksa atau membagikan informasinya.',
    ],
    note: 'Harga jual dapat diubah saat transaksi. Periksa nilai transaksi sebelum menyimpan.',
  },
  {
    title: 'Mencatat pembelian bahan dan biaya menjalankan warung',
    steps: [
      'Buka Pengeluaran.',
      'Pilih pencatatan pembelian bahan atau biaya menjalankan warung sesuai kebutuhan.',
      'Isi informasi dan nilai pengeluaran sesuai formulir yang tersedia.',
      'Pilih pembayaran berutang bila pembelian bahan dilakukan dengan berutang.',
      'Simpan, lalu periksa kembali catatan melalui riwayat pengeluaran.',
    ],
    note: 'Pembelian bahan berutang juga tercatat pada buku utang modal kepada pemasok.',
  },
  {
    title: 'Mengelola daftar menu warung',
    steps: [
      'Buka pengelolaan daftar menu warung.',
      'Tambahkan nama menu, satuan, dan harga jual.',
      'Perbarui data menu dan status aktifnya bila diperlukan.',
      'Gunakan menu yang sudah tersimpan sebagai pilihan saat mencatat penjualan.',
    ],
  },
  {
    title: 'Membaca buku piutang pelanggan dan utang modal',
    steps: [
      'Buka buku piutang pelanggan untuk melihat tagihan yang harus dibayar pelanggan kepada warung.',
      'Buka buku utang modal untuk melihat utang kepada pemasok dari pembelian bahan dengan berutang.',
      'Catat pembayaran pelanggan atau pembayaran kepada pemasok melalui pilihan pada buku terkait.',
      'Periksa sisa tagihan pelanggan dan sisa utang kepada pemasok pada masing-masing catatan.',
    ],
    note: 'Piutang pelanggan adalah tagihan yang belum dibayar pelanggan kepada warung. Utang modal pada aplikasi berasal dari pembelian bahan berutang kepada pemasok.',
  },
  {
    title: 'Membaca dan menyimpan laporan ke Excel',
    steps: [
      'Buka Laporan, pilih harian, mingguan, atau bulanan, lalu tentukan tanggal acuan.',
      'Periksa omzet, rentang perbandingan dengan periode sebelumnya, dan lima menu paling banyak terjual.',
      'Baca ringkasan kas masuk, kas keluar, dan selisih kas. Angka saldo kas serta sisa piutang saat ini mencakup seluruh riwayat.',
      'Pilih laporan harian, mingguan, bulanan, atau tahunan yang ingin disimpan ke Excel.',
      'Periksa rentang waktu laporan sebelum menyimpannya ke Excel.',
      'Simpan file Excel agar laporan dapat diperiksa kembali atau diolah sesuai kebutuhan.',
    ],
    note: 'Selisih kas bukan keuntungan bersih karena belum memperhitungkan seluruh biaya produksi. Mingguan dihitung dari Senin sampai Minggu. Periksa rentang waktu di layar dan file Excel sesuai periode yang dipilih.',
  },
  {
    title: 'Melihat dan membagikan riwayat transaksi',
    steps: [
      'Buka Riwayat transaksi untuk melihat penjualan, pembelian bahan, biaya menjalankan warung, dan pembayaran piutang pelanggan.',
      'Pilih penjualan yang sudah tercatat untuk membuka detailnya.',
      'Periksa informasi transaksi penjualan.',
      'Gunakan pilihan berbagi untuk menyampaikan informasi penjualan kepada pelanggan.',
    ],
    note: 'Total pembayaran dan sisa utang kepada pemasok diperiksa pada buku utang modal.',
  },
  {
    title: 'Menggunakan Pengaturan',
    steps: [
      'Buka Pengaturan pada aplikasi.',
      'Login Google untuk backup otomatis, atau gunakan Backup manual dan Restore sesuai kebutuhan.',
      'Atur informasi Wi-Fi yang ingin ditampilkan pada struk.',
      'Periksa kembali pengaturan yang sudah disimpan.',
    ],
  },
  {
    title: 'Membuat cadangan data',
    steps: [
      'Login Google di aplikasi untuk menggunakan backup otomatis.',
      'Gunakan koneksi internet saat login dan pencadangan otomatis.',
      'Untuk membuat cadangan manual, buka Pengaturan dan pilih Backup.',
      'Simpan file cadangan manual di lokasi yang dapat Anda akses kembali.',
    ],
    note: 'Cadangan otomatis tersimpan di Google Drive akun Google yang Anda gunakan. Backup manual juga dapat disimpan di lokasi pilihan Anda.',
  },
  {
    title: 'Memulihkan data dari cadangan',
    steps: [
      'Buat cadangan data yang ada saat ini jika masih perlu disimpan.',
      'Siapkan file cadangan Warungku dan buka Restore pada Pengaturan.',
      'Pilih file cadangan, periksa konfirmasi, lalu jalankan pemulihan sesuai petunjuk aplikasi.',
      'Periksa kembali catatan usaha setelah pemulihan selesai.',
    ],
    note: 'Pemulihan mengganti data yang ada dengan isi file cadangan. Buat cadangan data saat ini terlebih dahulu jika masih perlu disimpan.',
  },
  {
    title: 'Mengatur informasi Wi-Fi pada struk',
    steps: [
      'Buka bagian pengaturan Wi-Fi pada Pengaturan.',
      'Isi nama Wi-Fi dan kata sandi yang ingin dibagikan kepada pelanggan.',
      'Aktifkan Tampilkan WiFi di Struk bila informasi tersebut ingin dicantumkan.',
      'Periksa informasi Wi-Fi yang tampil pada struk.',
    ],
    note: 'Pengaturan ini menentukan informasi Wi-Fi yang dicantumkan pada struk pelanggan.',
  },
];

// Draft documents are plain text so the UI never needs to inject source HTML.
export const legalContent: { privacy: LegalDocument; terms: LegalDocument } = {
  privacy: {
    title: 'Kebijakan Privasi.',
    description: 'Terakhir diperbarui: 24 Oktober 2026.',
    notice:
      'Catatan pengembang: dokumen ini adalah draf yang perlu ditinjau dan dilengkapi, terutama bagian bertanda kurung siku, sebelum situs dipublikasikan. Jangan menyatakan kepatuhan hukum apa pun sebelum diverifikasi.',
    sections: [
      {
        title: '1. Jenis data yang diproses',
        paragraphs: [
          'Warungku memproses data yang Anda masukkan sendiri saat menggunakan aplikasi, antara lain:',
          'Warungku tidak memerlukan pembuatan akun untuk mencatat kegiatan usaha. Login Google digunakan jika Anda ingin menggunakan backup otomatis.',
        ],
        items: [
          'Data menu atau produk yang digunakan sebagai pilihan saat mencatat penjualan.',
          'Data penjualan dan detail transaksi.',
          'Data pengeluaran: pembelian bahan dan biaya menjalankan warung.',
          'Data utang-piutang: tagihan pelanggan, utang pembelian bahan kepada pemasok, serta pencatatan pembayaran.',
          'Informasi Wi-Fi yang Anda pilih untuk ditampilkan pada struk: nama Wi-Fi dan kata sandi.',
        ],
      },
      {
        title: '2. Data tersimpan di HP dan dapat digunakan tanpa internet',
        paragraphs: [
          'Catatan usaha utama disimpan di HP Anda. Pencatatan usaha dapat digunakan tanpa internet. Situs web ini menyediakan informasi aplikasi dan tidak membaca data keuangan warung Anda dari jarak jauh. Pengembang tidak memiliki akses ke data transaksi Anda.',
          offlineEditionNote,
          `Versi Pro seharga ${premiumLabel} memiliki fitur yang sama dengan versi Gratis dan mendukung pengembangan fitur ke depannya.`,
        ],
      },
      {
        title: '3. Membagikan informasi transaksi',
        paragraphs: [
          'Anda dapat membagikan informasi penjualan melalui detail transaksi. Periksa isi transaksi sebelum memilih penerima atau aplikasi tujuan untuk berbagi.',
        ],
      },
      {
        title: '4. Menyimpan laporan keuangan',
        paragraphs: [
          'Laporan dapat disimpan sebagai file Excel untuk diperiksa kembali. Anda menentukan penyimpanan atau tujuan berbagi file melalui pilihan yang tersedia. File Excel digunakan untuk membaca laporan. Untuk memulihkan data aplikasi, gunakan file cadangan yang dibuat melalui Backup.',
        ],
      },
      {
        title: '5. Cadangkan dan pulihkan data',
        paragraphs: [
          'Backup otomatis tersedia setelah Anda login Google. Anda juga dapat memilih Backup pada Pengaturan untuk membuat file cadangan manual atau Restore untuk memulihkannya. Setelah Anda mengonfirmasi pemulihan, data aplikasi yang ada diganti dengan isi cadangan. Buat cadangan data saat ini terlebih dahulu jika masih perlu disimpan.',
        ],
      },
      {
        title: '6. Informasi Wi-Fi pada struk',
        paragraphs: [
          'Jika Tampilkan WiFi di Struk diaktifkan, nama jaringan dan kata sandi yang Anda isi akan dicantumkan pada struk pelanggan. Anda menentukan informasi Wi-Fi yang ingin dibagikan melalui pengaturan ini.',
        ],
      },
      {
        title: '7. Pengelolaan data oleh Anda',
        paragraphs: [
          'Karena data tersimpan di perangkat, Anda bertanggung jawab menjaga perangkat dan salinan data. Menghapus data aplikasi atau menghapus instalasi Warungku dapat menghapus catatan usaha dari perangkat. Buat cadangan yang dapat diakses kembali sebelum tindakan tersebut.',
        ],
      },
      {
        title: '8. Perubahan kebijakan',
        paragraphs: [
          'Kebijakan privasi ini dapat diperbarui seiring perkembangan aplikasi. Setiap perubahan material akan diumumkan melalui halaman ini beserta tanggal pembaruannya.',
        ],
      },
      {
        title: '9. Kontak',
        paragraphs: [
          `Pertanyaan mengenai kebijakan ini dapat diajukan ke: ${siteConfig.contactEmail || '[email kontak pengembang, akan diisi melalui konfigurasi situs]'}.`,
        ],
      },
    ],
  },
  terms: {
    title: 'Syarat dan Ketentuan.',
    description: 'Dengan menggunakan Warungku, Anda dianggap menyetujui ketentuan berikut.',
    notice:
      'Catatan pengembang: konten final halaman ini perlu ditinjau sebelum dipublikasikan, termasuk bagian bertanda kurung siku.',
    sections: [
      {
        title: '1. Ruang lingkup layanan',
        paragraphs: [
          `${appDefinition} Fitur mencakup daftar menu, riwayat transaksi, penyimpanan laporan ke Excel, pencadangan dan pemulihan data, serta pengaturan informasi Wi-Fi pada struk.`,
        ],
      },
      {
        title: '2. Penggunaan aplikasi dan pencatatan keuangan',
        paragraphs: [
          'Anda diperbolehkan menggunakan Warungku untuk keperluan usaha Anda sendiri. Anda bertanggung jawab atas keakuratan data yang dimasukkan ke dalam aplikasi.',
          'Pencatatan kegiatan usaha dapat digunakan tanpa internet dengan data yang tersimpan di HP.',
          offlineEditionNote,
          dashboardMetrics[0].description,
        ],
      },
      {
        title: '3. Riwayat dan informasi transaksi',
        paragraphs: [
          'Riwayat menampilkan penjualan, pembelian bahan, biaya menjalankan warung, dan pembayaran piutang pelanggan. Detail transaksi penjualan dapat dibagikan melalui pilihan yang tersedia di aplikasi. Total pembayaran dan sisa utang kepada pemasok diperiksa pada buku utang modal.',
        ],
      },
      {
        title: '4. Laporan dan file Excel',
        paragraphs: [
          'Tampilan laporan aplikasi menyediakan omzet, perbandingan penjualan, lima menu terlaris, dan ringkasan kas untuk harian, mingguan, atau bulanan. Selisih kas bukan keuntungan bersih karena belum memperhitungkan seluruh biaya produksi. Saldo kas dan sisa piutang saat ini mencakup seluruh riwayat.',
          'Laporan Excel tersedia untuk harian, mingguan, bulanan, dan tahunan serta memuat seluruh periode terpilih. Anda dapat menyimpan atau membagikan file laporan melalui pilihan yang tersedia.',
          'Tagihan pelanggan di laporan Excel dihitung dari penjualan berutang dikurangi pembayaran selama rentang waktu yang dipilih. Total tagihan yang belum dibayar pada ringkasan penjualan dihitung dari seluruh catatan.',
        ],
      },
      {
        title: '5. Tanggung jawab membuat cadangan dan memulihkan data',
        paragraphs: [
          'Catatan usaha tersimpan di perangkat Anda. Login Google untuk menggunakan backup otomatis. Pastikan cadangan berhasil dibuat. Jika menggunakan backup manual, jaga file cadangan agar dapat dipakai melalui Restore ketika dibutuhkan. Pemulihan mengganti data saat ini dengan isi cadangan setelah Anda mengonfirmasi. Buat salinan data yang masih diperlukan sebelum pemulihan.',
        ],
      },
      {
        title: '6. Informasi Wi-Fi pada struk',
        paragraphs: [
          'Anda menentukan nama jaringan dan kata sandi Wi-Fi yang ingin dicantumkan pada struk. Periksa informasi tersebut sebelum mengaktifkan Tampilkan WiFi di Struk dan membagikan struk kepada pelanggan.',
        ],
      },
      {
        title: '7. Batasan penggunaan',
        paragraphs: [],
        items: [
          'Dilarang menyalin, mendistribusikan ulang, atau merekayasa balik aplikasi.',
          'Dilarang menggunakan aplikasi untuk aktivitas yang melanggar hukum yang berlaku.',
        ],
      },
      {
        title: '8. Unduhan dan perubahan layanan',
        paragraphs: [
          siteConfig.playStoreUrl
            ? 'Tautan unduhan resmi tersedia melalui tombol unduh pada situs ini.'
            : 'Tautan unduhan resmi belum tersedia pada situs ini dan akan ditampilkan setelah ditambahkan.',
          'Aplikasi dan informasi layanan dapat diperbarui dari waktu ke waktu. Perubahan akan disampaikan melalui kontak atau halaman resmi yang tercantum pada situs ini. Ketentuan ini tidak merupakan jaminan ketersediaan layanan tanpa batas waktu.',
        ],
      },
      {
        title: '9. Kontak pengembang',
        paragraphs: [
          siteConfig.contactEmail
            ? `Hubungi kami di ${siteConfig.contactEmail}.`
            : 'Kontak bantuan sedang dalam tahap penyiapan dan akan diumumkan pada halaman ini.',
        ],
      },
    ],
  },
};
