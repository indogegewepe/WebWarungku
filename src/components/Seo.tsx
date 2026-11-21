import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { siteConfig } from '../data/content';

interface PageSeo {
  title: string;
  description: string;
  noIndex?: boolean;
}

const defaultDescription =
  'WarungKu adalah aplikasi kasir dan pencatatan keuangan warung untuk penjualan, pengeluaran, utang-piutang, laporan Excel, serta backup otomatis setelah login Google.';
const socialImagePath = '/android-chrome-512x512.png';
const socialImageAlt = 'Logo aplikasi WarungKu';

const pageSeo: Record<string, PageSeo> = {
  '/': {
    title: 'WarungKu: Aplikasi Kasir dan Keuangan Warung',
    description: defaultDescription,
  },
  '/fitur': {
    title: 'Fitur Aplikasi Kasir WarungKu',
    description:
      'Pelajari fitur WarungKu untuk kasir, pengeluaran, daftar menu, piutang pelanggan, utang modal, laporan Excel, riwayat transaksi, dan backup otomatis setelah login Google.',
  },
  '/harga': {
    title: 'Ketersediaan dan Harga WarungKu',
    description:
      'Lihat ketersediaan aplikasi, kemampuan yang sudah tersedia, penggunaan tanpa internet, dan informasi harga resmi WarungKu.',
  },
  '/panduan': {
    title: 'Panduan Penggunaan WarungKu',
    description:
      'Panduan membaca ringkasan penjualan serta memakai Kasir, Pengeluaran, daftar menu, utang-piutang, laporan Excel, riwayat, serta cara mencadangkan dan memulihkan data WarungKu.',
  },
  '/privasi': {
    title: 'Kebijakan Privasi WarungKu',
    description:
      'Kebijakan privasi WarungKu mengenai penyimpanan data di HP, penggunaan tanpa internet, penyimpanan laporan ke Excel, pencadangan dan pemulihan data, dan informasi Wi-Fi pada struk.',
  },
  '/syarat': {
    title: 'Syarat dan Ketentuan WarungKu',
    description:
      'Syarat dan ketentuan penggunaan aplikasi WarungKu untuk pencatatan kegiatan dan keuangan warung.',
  },
};

function setMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);

  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([name, value]) => element?.setAttribute(name, value));
}

function setCanonical(url: string) {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

  if (!element) {
    element = document.createElement('link');
    element.rel = 'canonical';
    document.head.appendChild(element);
  }

  element.href = url;
}

export function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath = pathname !== '/' ? pathname.replace(/\/$/, '') : '/';
    const seo = pageSeo[normalizedPath] ?? {
      title: 'Halaman tidak ditemukan: WarungKu',
      description: defaultDescription,
      noIndex: true,
    };
    const siteUrl = siteConfig.siteUrl.replace(/\/$/, '');
    const canonicalUrl = `${siteUrl}${normalizedPath === '/' ? '/' : normalizedPath}`;
    const socialImageUrl = `${siteUrl}${socialImagePath}`;

    document.title = seo.title;
    setCanonical(canonicalUrl);
    setMeta('meta[name="description"]', { name: 'description', content: seo.description });
    setMeta('meta[name="robots"]', {
      name: 'robots',
      content: seo.noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large',
    });
    setMeta('meta[property="og:title"]', { property: 'og:title', content: seo.title });
    setMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: seo.description,
    });
    setMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    setMeta('meta[property="og:image"]', { property: 'og:image', content: socialImageUrl });
    setMeta('meta[property="og:image:alt"]', {
      property: 'og:image:alt',
      content: socialImageAlt,
    });
    setMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: seo.title });
    setMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: seo.description,
    });
    setMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: socialImageUrl });
    setMeta('meta[name="twitter:image:alt"]', {
      name: 'twitter:image:alt',
      content: socialImageAlt,
    });
  }, [pathname]);

  return null;
}
