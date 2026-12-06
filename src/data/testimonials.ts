export interface Testimonial {
  id: string;
  name: string;
  context: string;
  quote: string;
}

export const testimonials: Testimonial[] = [
  // {
  //   id: 'catatan-penjualan',
  //   name: 'Bu Rina',
  //   context: 'Pemilik warung makan',
  //   quote:
  //     'Kalau ada pesanan setengah porsi, saya bisa menyesuaikan harganya saat mencatat. Nanti detail pesanannya bisa dibuka lagi.',
  // },
  // {
  //   id: 'rekap-usaha',
  //   name: 'Pak Dedi',
  //   context: 'Pemilik kedai minuman',
  //   quote:
  //     'Saya ingin tahu menu mana yang paling banyak terjual minggu ini. Dari laporan, saya bisa melihat urutannya sekaligus memeriksa uang masuk dan keluar.',
  // },
  {
    id: 'cerita-kak-iya',
    name: 'Kak Iya',
    context: 'Pemilik warung makan',
    quote:
      'Jujur ini oke banget sih buat yang punya bisnis umkm kaya akuu. Udah gratis, tampilannya aesthetic, gampang dipake. Memudahkan banget buat pebisnis kecil',
  },
];
