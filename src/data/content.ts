export interface SiteConfig {
  playStoreUrl: string;
  premiumPrice: number;
  premiumPriceFinal: boolean;
  contactEmail: string;
  siteUrl: string;
  developerName: string;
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
  icon: string;
  name: string;
  status: FeatureStatus;
  vg?: string;
  image?: string;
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
  playStoreUrl: '',
  premiumPrice: 99000,
  premiumPriceFinal: false,
  contactEmail: 'bagasuwaidha007@gmail.com',
  siteUrl: 'https://warungku.bagasuwaidha.my.id/',
  developerName: 'Bagas Uwaidha',
};

export function formatRupiah(value: number): string {
  return `Rp${value.toLocaleString('id-ID')}`;
}

export const premiumLabel = `${formatRupiah(siteConfig.premiumPrice)}${siteConfig.premiumPriceFinal ? '' : '*'}`;

export const appDefinition =
  'Warungku adalah aplikasi kasir dan pencatatan keuangan operasional warung untuk mengelola penjualan, pengeluaran, utang-piutang, serta laporan usaha dalam satu aplikasi.';

export const coreFeatureSummary =
  'Kasir, pengeluaran, daftar menu, utang-piutang, laporan keuangan, riwayat transaksi, serta backup dan restore data.';

export const dashboardMetrics: { label: string; description: string }[] = [
  {
    label: 'Total saldo',
    description:
      'Saldo menurut catatan aplikasi: kas awal + seluruh penjualan tunai + pembayaran piutang pelanggan − seluruh pembelian bahan − biaya operasional. Pembelian bahan berutang ikut dikurangkan; pembayaran utang modal kepada pemasok belum masuk ke perhitungan ini.',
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
    label: 'Pengeluaran operasional',
    description: 'Nilai biaya operasional yang tercatat hari ini.',
  },
  {
    label: 'Sisa piutang pelanggan',
    description:
      'Seluruh penjualan berutang dikurangi pembayaran yang diterima dari pelanggan, dengan nilai minimum nol. Ini adalah sisa piutang kumulatif.',
  },
  {
    label: 'Transaksi terbaru',
    description:
      'Lima catatan terbaru dari penjualan, pembelian bahan, biaya operasional, dan pembayaran piutang pelanggan. Total pembayaran dan sisa utang kepada pemasok diperiksa pada buku utang modal.',
  },
];

export const faqs: Faq[] = [
  {
    q: 'Apa kegunaan Warungku?',
    a: appDefinition,
  },
  {
    q: 'Apakah Warungku bisa digunakan tanpa internet?',
    a: 'Ya. Pencatatan penjualan, pengeluaran, daftar menu, dan utang-piutang dapat digunakan secara offline. Data operasional tersimpan secara lokal di perangkat Anda.',
  },
  {
    q: 'Di mana data transaksi saya disimpan?',
    a: 'Data operasional, termasuk penjualan, pengeluaran, daftar menu, dan utang-piutang, disimpan secara lokal di perangkat Anda. Situs web ini tidak membaca data keuangan warung Anda. Gunakan Backup dan Restore pada Pengaturan untuk membuat serta memulihkan salinan data.',
  },
  {
    q: 'Untuk apa daftar menu warung?',
    a: 'Daftar menu menyimpan nama menu atau produk, satuan, harga jual, dan status aktifnya. Menu yang tersimpan menjadi referensi saat melakukan transaksi kasir.',
  },
  {
    q: 'Apakah harga jual bisa disesuaikan saat transaksi?',
    a: 'Ya. Kasir mendukung harga fleksibel per item transaksi dan catatan porsi atau variasi pembelian sesuai pilihan yang tersedia. Periksa harga dan total sebelum menyimpan, lalu akses detail transaksi untuk membagikan informasinya kepada pelanggan.',
  },
  {
    q: 'Apa yang dicatat pada fitur Pengeluaran?',
    a: 'Pengeluaran digunakan untuk mencatat pembelian bahan dan biaya operasional usaha. Riwayatnya membantu Anda memeriksa uang yang keluar dari warung. Pembelian bahan berutang tercatat sebagai kewajiban kepada pemasok pada buku utang modal.',
  },
  {
    q: 'Apa perbedaan piutang pelanggan dan utang modal?',
    a: 'Piutang pelanggan adalah uang yang masih perlu dibayar pelanggan kepada warung. Utang modal pada aplikasi mencatat kewajiban kepada pemasok dari pembelian bahan secara kredit. Total pembayaran dan sisa kewajiban masing-masing dapat diperiksa pada bukunya.',
  },
  {
    q: 'Apakah laporan dapat diekspor ke Excel?',
    a: 'Ya. Ekspor Excel mendukung laporan harian, mingguan, bulanan, dan tahunan. Tampilan laporan di aplikasi menyediakan ringkasan harian dan bulanan. Ringkasan piutang di Excel menghitung penjualan berutang dikurangi pembayaran dalam periode yang dipilih; nilainya berbeda dari sisa piutang kumulatif pada Dashboard.',
  },
  {
    q: 'Apakah data akan hilang jika HP rusak?',
    a: 'Data tersimpan di perangkat. Jika perangkat rusak atau hilang, data yang belum dicadangkan dapat ikut hilang. Gunakan Backup pada Pengaturan dan simpan salinannya di tempat yang dapat Anda akses kembali. Restore memulihkan data dari salinan yang telah dibuat.',
  },
  {
    q: 'Bagaimana cara memindahkan atau memulihkan data?',
    a: 'Buat backup melalui Pengaturan, simpan file cadangan, lalu gunakan Restore pada perangkat tujuan. Restore mengganti data aplikasi yang ada dengan isi cadangan, sehingga buat backup perangkat tujuan terlebih dahulu jika ada data yang perlu disimpan. Periksa kembali catatan setelah pemulihan selesai.',
  },
  {
    q: 'Untuk apa pengaturan Wi-Fi pada struk?',
    a: 'Pengaturan ini mengatur apakah informasi Wi-Fi warung ditampilkan pada struk. Anda dapat mengisi nama jaringan (SSID) dan kata sandi, lalu mengaktifkan Tampilkan WiFi di Struk bila ingin membagikannya kepada pelanggan.',
  },
  {
    q: 'Apakah saya harus membuat akun?',
    a: 'Tidak perlu membuat akun untuk mencatat data. Data langsung tersimpan secara lokal di perangkat Anda.',
  },
  {
    q: 'Bagaimana cara mendapatkan aplikasi Warungku?',
    a: siteConfig.playStoreUrl
      ? 'Gunakan tombol unduh pada situs ini untuk membuka halaman distribusi resmi Warungku.'
      : 'Tautan distribusi resmi belum tersedia pada situs ini. Tombol unduh akan menampilkan pemberitahuan sampai tautannya ditambahkan.',
  },
  {
    q: 'Bagaimana cara menghubungi pengembang?',
    a: siteConfig.contactEmail
      ? `Hubungi pengembang melalui ${siteConfig.contactEmail}. Anda juga dapat memeriksa halaman Panduan untuk pertanyaan penggunaan umum.`
      : 'Kanal dukungan resmi sedang disiapkan dan akan diumumkan di halaman ini beserta footer situs. Anda dapat memeriksa halaman Panduan untuk pertanyaan penggunaan umum.',
  },
];

export const homeFeatures: HomeFeature[] = [
  {
    num: '01',
    title: 'Dashboard penjualan',
    status: 'tersedia',
    desc: 'Lihat total saldo menurut catatan aplikasi, penjualan hari ini, pembelian bahan, pengeluaran operasional, sisa piutang pelanggan, dan transaksi terbaru.',
    benefit: 'Ringkasan aktivitas dan keuangan warung mudah diperiksa dari satu tampilan.',
    vg: 'dashboard',
  },
  {
    num: '02',
    title: 'Penjualan / Kasir',
    status: 'tersedia',
    desc: 'Catat penjualan dari daftar menu, sesuaikan harga jual per item transaksi, dan beri catatan variasi pembelian yang tersedia. Detail transaksi dapat dibagikan kepada pelanggan.',
    benefit: 'Penjualan tercatat rapi dan informasinya mudah diakses kembali.',
    vg: 'receipt',
  },
  {
    num: '03',
    title: 'Pencatatan pengeluaran',
    status: 'tersedia',
    desc: 'Catat pembelian bahan dan biaya operasional warung, lalu periksa riwayat pengeluaran yang sudah tersimpan.',
    benefit: 'Pengeluaran usaha memiliki catatan yang mudah diperiksa.',
    vg: 'expense',
  },
  {
    num: '04',
    title: 'Laporan dan rekap keuangan',
    status: 'tersedia',
    desc: 'Baca ringkasan harian dan bulanan di aplikasi. Ekspor laporan harian, mingguan, bulanan, dan tahunan ke Excel untuk analisis serta pengarsipan.',
    benefit: 'Catatan usaha dapat ditinjau sesuai periode dan diolah lebih lanjut.',
    vg: 'chart',
  },
];

export const moreFeatures: MoreFeature[] = [
  {
    icon: 'i-menu',
    name: 'Daftar menu warung',
    desc: 'Kelola menu atau produk sebagai referensi transaksi kasir.',
    status: 'tersedia',
  },
  {
    icon: 'i-book',
    name: 'Piutang pelanggan dan utang modal',
    desc: 'Pisahkan tagihan pelanggan dari kewajiban pembelian bahan berutang kepada pemasok.',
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
    desc: 'Backup, restore, serta informasi Wi-Fi pada struk.',
    status: 'tersedia',
  },
];

export const features: Feature[] = [
  {
    id: 'f-dashboard',
    icon: 'i-chart',
    name: 'Dashboard penjualan',
    status: 'tersedia',
    vg: 'dashboard',
    image: '/asset/Dashboard.webp',
    problem:
      'Ringkasan penjualan dan keuangan membantu pemilik warung memeriksa aktivitas usaha tanpa membuka setiap catatan satu per satu.',
    steps: [
      'Buka Dashboard untuk melihat ringkasan aktivitas usaha.',
      'Periksa total saldo menurut catatan aplikasi dan penjualan hari ini.',
      'Lihat pembelian bahan hari ini, pengeluaran operasional hari ini, dan sisa piutang pelanggan.',
      'Periksa transaksi terbaru dari penjualan, pembelian bahan, biaya operasional, dan pembayaran piutang pelanggan.',
    ],
  },
  {
    id: 'f-transaksi',
    icon: 'i-receipt',
    name: 'Penjualan / Kasir',
    status: 'tersedia',
    vg: 'receipt',
    image: '/asset/Kasir.webp',
    problem:
      'Penjualan yang dicatat saat transaksi berlangsung lebih mudah diperiksa kembali. Harga fleksibel membantu kasir menyesuaikan harga jual dengan transaksi yang sedang dilayani.',
    steps: [
      'Buka Penjualan / Kasir dan pilih menu yang dibeli.',
      'Gunakan catatan porsi atau variasi pembelian sesuai pilihan yang tersedia.',
      'Sesuaikan harga jual per item transaksi bila diperlukan, lalu periksa total.',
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
    problem:
      'Pembelian bahan dan biaya operasional perlu dicatat agar pengeluaran usaha dapat ditelusuri melalui riwayatnya.',
    steps: [
      'Buka Pengeluaran dan pilih pencatatan pembelian bahan atau biaya operasional.',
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
    problem:
      'Daftar menu atau produk yang tertata menjadi referensi saat melayani penjualan dan membantu kasir memilih menu yang benar.',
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
    problem:
      'Piutang pelanggan adalah tagihan warung kepada pelanggan. Utang modal pada aplikasi adalah kewajiban kepada pemasok dari pembelian bahan secara kredit. Catatan yang terpisah membantu pemilik usaha memahami keduanya.',
    steps: [
      'Buka buku piutang pelanggan untuk memeriksa tagihan dan mencatat pembayaran pelanggan.',
      'Catat pembelian bahan berutang melalui Pengeluaran untuk membuat catatan utang modal kepada pemasok.',
      'Buka buku utang modal untuk melihat kewajiban dan mencatat pembayaran kepada pemasok.',
      'Periksa sisa tagihan pelanggan dan sisa kewajiban kepada pemasok pada buku masing-masing.',
    ],
  },
  {
    id: 'f-laporan',
    icon: 'i-chart',
    name: 'Laporan dan rekap keuangan',
    status: 'tersedia',
    vg: 'chart',
    image: '/asset/Laporan.webp',
    problem:
      'Laporan membantu pemilik warung meninjau penjualan dan pencatatan keuangan berdasarkan periode, lalu menyimpan rekap untuk pengarsipan atau analisis.',
    steps: [
      'Buka Laporan untuk membaca ringkasan harian atau bulanan di aplikasi.',
      'Periksa catatan keuangan pada periode yang dipilih.',
      'Gunakan ekspor Excel untuk laporan harian, mingguan, bulanan, atau tahunan.',
      'Simpan file hasil ekspor untuk pengarsipan dan pengolahan lebih lanjut.',
    ],
  },
  {
    id: 'f-riwayat',
    icon: 'i-receipt',
    name: 'Riwayat transaksi',
    status: 'tersedia',
    vg: 'receipt',
    image: '/asset/History.webp',
    problem:
      'Catatan yang sudah tersimpan perlu mudah ditemukan saat pemilik warung ingin memeriksa aktivitas usaha atau membagikan informasi penjualan kepada pelanggan.',
    steps: [
      'Buka Riwayat transaksi untuk melihat penjualan, pembelian bahan, biaya operasional, dan pembayaran piutang pelanggan.',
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
    problem:
      'Pengaturan membantu Anda membuat salinan data, memulihkan catatan usaha, dan mengatur informasi Wi-Fi yang ingin ditampilkan pada struk pelanggan.',
    steps: [
      'Gunakan Backup pada Pengaturan untuk membuat salinan data.',
      'Gunakan Restore untuk mengganti data saat ini dengan isi file cadangan setelah konfirmasi.',
      'Isi nama jaringan Wi-Fi (SSID) dan kata sandi yang ingin dibagikan pada struk.',
      'Atur Tampilkan WiFi di Struk sesuai kebutuhan warung.',
    ],
  },
  {
    id: 'f-pre-order',
    icon: 'i-receipt',
    name: 'Pre-order',
    status: 'kembang',
    problem:
      'Pesanan yang dibuat sebelum waktu pengambilan mudah terlewat atau bercampur dengan transaksi langsung. Fitur Pre-order direncanakan untuk membantu warung mencatat detail pesanan, jadwal pengambilan, status pembayaran, dan progres penyelesaian dalam satu alur.',
    steps: [
      'Catat identitas pelanggan dan menu yang dipesan lebih awal.',
      'Tentukan jadwal pengambilan atau penyelesaian pesanan.',
      'Pantau status pembayaran dan progres penyiapan pesanan.',
      'Selesaikan Pre-order tanpa mencampurkannya dengan antrean transaksi langsung.',
    ],
  },
  {
    id: 'f-open-bill',
    icon: 'i-wallet',
    name: 'Open Bill',
    status: 'kembang',
    problem:
      'Pelanggan terkadang menambah pesanan sebelum membayar, sehingga pencatatan terpisah berisiko membuat item atau total tagihan terlewat. Fitur Open Bill direncanakan untuk menyimpan tagihan sementara, menambahkan pesanan secara bertahap, dan menyelesaikan pembayaran dalam satu transaksi.',
    steps: [
      'Buka tagihan sementara untuk pelanggan atau meja yang sedang dilayani.',
      'Tambahkan menu ke tagihan selama pesanan masih berlangsung.',
      'Periksa seluruh item dan total tagihan sebelum pembayaran.',
      'Tutup Open Bill setelah transaksi dibayar dan disimpan.',
    ],
  },
];

export const guides: Guide[] = [
  {
    title: 'Memulai penggunaan Warungku',
    steps: [
      'Gunakan tautan distribusi resmi pada situs ini ketika tautannya sudah tersedia.',
      'Buka aplikasi untuk mulai mencatat operasional warung.',
      'Kenali Dashboard, Penjualan / Kasir, Pengeluaran, daftar menu, buku utang-piutang, Laporan, Riwayat transaksi, dan Pengaturan.',
      'Siapkan daftar menu yang dijual sebelum mulai mencatat penjualan.',
    ],
    note: 'Website ini menyediakan informasi aplikasi. Data operasional dicatat melalui aplikasi Warungku.',
  },
  {
    title: 'Membaca Dashboard penjualan',
    steps: [
      'Buka Dashboard untuk melihat ringkasan usaha.',
      'Periksa penjualan hari ini dan transaksi terbaru.',
      'Tinjau pembelian bahan hari ini, pengeluaran operasional hari ini, dan sisa piutang pelanggan.',
      'Baca total saldo sesuai komponen perhitungan yang digunakan aplikasi.',
    ],
    note: dashboardMetrics[0].description,
  },
  {
    title: 'Mencatat penjualan melalui Kasir',
    steps: [
      'Buka Penjualan / Kasir dan pilih menu yang dibeli pelanggan.',
      'Gunakan catatan porsi atau variasi pembelian yang tersedia pada aplikasi.',
      'Sesuaikan harga jual per item transaksi bila diperlukan dan periksa total.',
      'Simpan transaksi, lalu buka detail untuk memeriksa atau membagikan informasinya.',
    ],
    note: 'Harga fleksibel berlaku saat transaksi. Periksa nilai transaksi sebelum menyimpan.',
  },
  {
    title: 'Mencatat pembelian bahan dan biaya operasional',
    steps: [
      'Buka Pengeluaran.',
      'Pilih pencatatan pembelian bahan atau biaya operasional sesuai kebutuhan.',
      'Isi informasi dan nilai pengeluaran sesuai formulir yang tersedia.',
      'Pilih pembayaran berutang bila pembelian bahan dilakukan secara kredit.',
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
      'Gunakan menu yang sudah tersimpan sebagai referensi transaksi kasir.',
    ],
  },
  {
    title: 'Membaca buku piutang pelanggan dan utang modal',
    steps: [
      'Buka buku piutang pelanggan untuk melihat tagihan yang harus dibayar pelanggan kepada warung.',
      'Buka buku utang modal untuk melihat kewajiban kepada pemasok dari pembelian bahan secara kredit.',
      'Catat pembayaran pelanggan atau pembayaran kepada pemasok melalui pilihan pada buku terkait.',
      'Periksa sisa tagihan pelanggan dan sisa kewajiban kepada pemasok pada masing-masing catatan.',
    ],
    note: 'Piutang pelanggan adalah hak warung untuk menerima pembayaran. Utang modal pada aplikasi berasal dari pembelian bahan berutang kepada pemasok.',
  },
  {
    title: 'Membaca laporan dan mengekspor Excel',
    steps: [
      'Buka Laporan dan baca ringkasan harian atau bulanan di aplikasi.',
      'Gunakan ekspor Excel untuk memilih laporan harian, mingguan, bulanan, atau tahunan.',
      'Periksa periode laporan sebelum mengekspor.',
      'Simpan hasil ekspor untuk analisis, pengarsipan, atau pengolahan data lebih lanjut.',
    ],
    note: 'Tampilan menyediakan harian dan bulanan; ekspor mendukung empat periode. Ringkasan piutang di Excel menghitung penjualan berutang dikurangi pembayaran pada periode terpilih, berbeda dari sisa piutang kumulatif di Dashboard.',
  },
  {
    title: 'Melihat dan membagikan riwayat transaksi',
    steps: [
      'Buka Riwayat transaksi untuk melihat penjualan, pembelian bahan, biaya operasional, dan pembayaran piutang pelanggan.',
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
      'Pilih Backup atau Restore sesuai kebutuhan pengelolaan salinan data.',
      'Atur informasi Wi-Fi yang ingin ditampilkan pada struk.',
      'Periksa kembali pengaturan yang sudah disimpan.',
    ],
  },
  {
    title: 'Membuat backup data',
    steps: [
      'Buka Pengaturan dan pilih Backup.',
      'Buat file cadangan data melalui pilihan yang tersedia di aplikasi.',
      'Simpan file cadangan di lokasi yang dapat Anda akses kembali.',
      'Buat cadangan terbaru setelah pencatatan penting.',
    ],
    note: 'Backup dibuat melalui tindakan Anda di aplikasi. Simpan salinan yang dapat diakses jika perangkat utama rusak atau hilang.',
  },
  {
    title: 'Memulihkan data melalui Restore',
    steps: [
      'Buat backup data yang ada saat ini jika masih perlu disimpan.',
      'Siapkan file cadangan Warungku dan buka Restore pada Pengaturan.',
      'Pilih file cadangan, periksa konfirmasi, lalu jalankan pemulihan sesuai petunjuk aplikasi.',
      'Periksa kembali data operasional setelah pemulihan selesai.',
    ],
    note: 'Restore mengganti data yang ada dengan isi file cadangan. Buat backup data saat ini terlebih dahulu jika masih perlu disimpan.',
  },
  {
    title: 'Mengatur informasi Wi-Fi pada struk',
    steps: [
      'Buka bagian pengaturan Wi-Fi pada Pengaturan.',
      'Isi nama jaringan Wi-Fi (SSID) dan kata sandi yang ingin dibagikan kepada pelanggan.',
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
    description: 'Terakhir diperbarui: 10 Oktober 2026.',
    notice:
      'Catatan pengembang: dokumen ini adalah draf yang perlu ditinjau dan dilengkapi, terutama bagian bertanda kurung siku, sebelum situs dipublikasikan. Jangan menyatakan kepatuhan hukum apa pun sebelum diverifikasi.',
    sections: [
      {
        title: '1. Jenis data yang diproses',
        paragraphs: [
          'Warungku memproses data yang Anda masukkan sendiri saat menggunakan aplikasi, antara lain:',
          'Warungku tidak memerlukan pembuatan akun untuk mencatat data operasional.',
        ],
        items: [
          'Data menu atau produk yang digunakan sebagai referensi transaksi kasir.',
          'Data penjualan dan detail transaksi.',
          'Data pengeluaran: pembelian bahan dan biaya operasional.',
          'Data utang-piutang: tagihan pelanggan, kewajiban pembelian bahan berutang kepada pemasok, serta pencatatan pembayaran.',
          'Informasi Wi-Fi yang Anda pilih untuk ditampilkan pada struk: nama jaringan (SSID) dan kata sandi.',
        ],
      },
      {
        title: '2. Penyimpanan lokal dan penggunaan offline',
        paragraphs: [
          'Data operasional utama disimpan secara lokal di perangkat Anda. Pencatatan usaha dapat digunakan secara offline. Situs web ini menyediakan informasi aplikasi dan tidak membaca data keuangan warung Anda dari jarak jauh. Pengembang tidak memiliki akses ke data transaksi Anda.',
        ],
      },
      {
        title: '3. Membagikan informasi transaksi',
        paragraphs: [
          'Anda dapat membagikan informasi penjualan melalui detail transaksi. Periksa isi transaksi sebelum memilih penerima atau aplikasi tujuan untuk berbagi.',
        ],
      },
      {
        title: '4. Ekspor laporan keuangan',
        paragraphs: [
          'Laporan dapat diekspor ke Excel untuk analisis dan pengarsipan. Anda menentukan penyimpanan atau tujuan berbagi file melalui pilihan yang tersedia. File ekspor laporan memiliki tujuan berbeda dari file backup untuk pemulihan data.',
        ],
      },
      {
        title: '5. Backup dan restore',
        paragraphs: [
          'Backup dan Restore tersedia melalui Pengaturan. Anda membuat file cadangan secara manual dan memilihnya saat pemulihan. Restore mengganti data aplikasi yang ada dengan isi cadangan setelah konfirmasi. Buat backup data saat ini terlebih dahulu jika masih perlu disimpan.',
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
          'Karena data tersimpan di perangkat, Anda bertanggung jawab menjaga perangkat dan salinan data. Menghapus data aplikasi atau menghapus instalasi Warungku dapat menghapus data operasional dari perangkat. Buat backup yang dapat diakses kembali sebelum tindakan tersebut.',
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
          `Pertanyaan mengenai kebijakan ini dapat diajukan ke: ${siteConfig.contactEmail || '[email kontak pengembang — akan diisi melalui konfigurasi situs]'}.`,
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
          `${appDefinition} Fitur mencakup daftar menu, riwayat transaksi, ekspor laporan Excel, backup dan restore, serta pengaturan informasi Wi-Fi pada struk. Situs web ini bersifat informasional dan tidak menyediakan layanan kasir atau pencatatan berbasis web.`,
        ],
      },
      {
        title: '2. Penggunaan aplikasi dan pencatatan keuangan',
        paragraphs: [
          'Anda diperbolehkan menggunakan Warungku untuk keperluan usaha Anda sendiri. Anda bertanggung jawab atas keakuratan data yang dimasukkan ke dalam aplikasi.',
          'Pencatatan operasional dapat digunakan secara offline dengan penyimpanan data lokal pada perangkat.',
          dashboardMetrics[0].description,
        ],
      },
      {
        title: '3. Riwayat dan informasi transaksi',
        paragraphs: [
          'Riwayat menampilkan penjualan, pembelian bahan, biaya operasional, dan pembayaran piutang pelanggan. Detail transaksi penjualan dapat dibagikan melalui pilihan yang tersedia di aplikasi. Total pembayaran dan sisa kewajiban kepada pemasok diperiksa pada buku utang modal.',
        ],
      },
      {
        title: '4. Laporan dan ekspor Excel',
        paragraphs: [
          'Tampilan laporan aplikasi menyediakan ringkasan harian dan bulanan. Ekspor Excel mendukung laporan harian, mingguan, bulanan, dan tahunan. Anda dapat menggunakan hasil ekspor untuk analisis dan pengarsipan.',
          'Ringkasan piutang pada ekspor menghitung penjualan berutang dikurangi pembayaran dalam periode terpilih. Sisa piutang pada Dashboard menggunakan catatan kumulatif.',
        ],
      },
      {
        title: '5. Tanggung jawab backup dan restore',
        paragraphs: [
          'Data operasional tersimpan di perangkat Anda. Gunakan Backup pada Pengaturan dan jaga file cadangan agar dapat dipakai melalui Restore ketika dibutuhkan. Restore mengganti data saat ini dengan isi cadangan setelah konfirmasi. Buat salinan data yang masih diperlukan sebelum pemulihan.',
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
        title: '8. Distribusi dan perubahan layanan',
        paragraphs: [
          siteConfig.playStoreUrl
            ? 'Tautan distribusi resmi tersedia melalui tombol unduh pada situs ini.'
            : 'Tautan distribusi resmi belum tersedia pada situs ini dan akan ditampilkan setelah ditambahkan.',
          'Aplikasi dan informasi layanan dapat diperbarui dari waktu ke waktu. Perubahan akan disampaikan melalui kanal resmi yang tersedia pada situs ini. Ketentuan ini tidak merupakan jaminan ketersediaan layanan tanpa batas waktu.',
        ],
      },
      {
        title: '9. Kontak pengembang',
        paragraphs: [
          siteConfig.contactEmail
            ? `Hubungi kami di ${siteConfig.contactEmail}.`
            : 'Kanal kontak resmi sedang dalam tahap penyiapan dan akan diumumkan pada halaman ini.',
        ],
      },
    ],
  },
};
