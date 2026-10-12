import { cleanup, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';

function renderPage(path = '/') {
  window.history.replaceState({}, '', path || '/');
  return render(<App />);
}

beforeEach(() => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('WarungKu pages', () => {
  it.each([
    ['/beranda', 'Kelola warung jadi lebih mudah.'],
    ['/fitur', 'Semua yang WarungKu tawarkan.'],
    ['/harga', 'Ketersediaan aplikasi dan harga.'],
    ['/panduan', 'Panduan penggunaan WarungKu.'],
    ['/privasi', 'Kebijakan Privasi.'],
    ['/syarat', 'Syarat dan Ketentuan.'],
    ['/halaman-tidak-ada', 'Sepertinya salah jalan.'],
  ])('renders %s with its page heading and shared navigation', (path, heading) => {
    renderPage(path);

    expect(screen.getByRole('heading', { level: 1, name: heading })).toBeVisible();
    expect(screen.getByRole('navigation', { name: 'Navigasi utama' })).toBeInTheDocument();
  });

  it('renders the homepage at the root URL', () => {
    renderPage('');

    expect(
      screen.getByRole('heading', { level: 1, name: 'Kelola warung jadi lebih mudah.' })
    ).toBeVisible();
  });

  it('sets unique indexable metadata and a canonical URL for public pages', async () => {
    renderPage('/fitur');

    await waitFor(() => {
      expect(document.title).toBe('Fitur Aplikasi Kasir WarungKu');
    });
    expect(document.head.querySelector('meta[name="description"]')).toHaveAttribute(
      'content',
      expect.stringMatching(/kasir.*pengeluaran.*laporan Excel/i)
    );
    expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute(
      'content',
      'index, follow, max-image-preview:large'
    );
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://warungku.bagasuwaidha.my.id/fitur'
    );
    expect(document.head.querySelector('meta[property="og:url"]')).toHaveAttribute(
      'content',
      'https://warungku.bagasuwaidha.my.id/fitur'
    );
    expect(document.head.querySelector('meta[property="og:image"]')).toHaveAttribute(
      'content',
      'https://warungku.bagasuwaidha.my.id/android-chrome-512x512.png'
    );
    expect(document.head.querySelector('meta[name="twitter:image"]')).toHaveAttribute(
      'content',
      'https://warungku.bagasuwaidha.my.id/android-chrome-512x512.png'
    );
  });

  it('prevents unknown application routes from being indexed', async () => {
    renderPage('/halaman-tidak-ada');

    await waitFor(() => {
      expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute(
        'content',
        'noindex, nofollow'
      );
    });
  });

  it('documents current and planned feature groups with their correct status', () => {
    renderPage('/fitur');
    const featureCards = screen.getAllByRole('article');

    expect(featureCards).toHaveLength(10);
    for (const card of featureCards.slice(0, 8)) {
      expect(within(card).getByText('Tersedia')).toBeVisible();
    }
    for (const feature of [
      /Ringkasan penjualan/i,
      /Kasir/i,
      /^Pengeluaran$/i,
      /Menu Warung/i,
      /Piutang Pelanggan dan Utang Modal/i,
      /Laporan dan Rekap Keuangan/i,
      /Riwayat Transaksi/i,
      /^Pengaturan$/i,
    ]) {
      expect(screen.getByRole('heading', { level: 2, name: feature })).toBeVisible();
    }
    for (const feature of [/^Pesanan di muka$/i, /^Tagihan sementara$/i]) {
      const heading = screen.getByRole('heading', { level: 2, name: feature });
      const card = heading.closest('article');

      expect(card).not.toBeNull();
      expect(within(card as HTMLElement).getByText('Dalam pengembangan')).toBeVisible();
      expect(within(card as HTMLElement).getByText('Kemampuan yang direncanakan')).toBeVisible();
    }
    expect(screen.getAllByRole('img', { name: /^Tampilan /i })).toHaveLength(8);
  });

  it('shows current capabilities and download status without inventing a paid tier', () => {
    renderPage('/harga');

    expect(screen.getByRole('columnheader', { name: 'Kemampuan' })).toBeVisible();
    expect(screen.getByRole('columnheader', { name: 'Status saat ini' })).toBeVisible();

    const backupRow = screen.getByRole('row', { name: /Cadangkan dan pulihkan data/i });
    expect(within(backupRow).getByText(/Tersedia melalui Pengaturan/)).toBeVisible();
    expect(backupRow.textContent).toMatch(/mengganti data saat ini/i);

    const exportRow = screen.getByRole('row', { name: /Simpan laporan ke Excel/i });
    for (const period of [/harian/i, /mingguan/i, /bulanan/i, /tahunan/i]) {
      expect(exportRow.textContent).toMatch(period);
    }

    const offlineRow = screen.getByRole('row', { name: /Pencatatan tanpa internet/i });
    expect(offlineRow.textContent).toMatch(/tersimpan di HP/i);
    const accountRow = screen.getByRole('row', { name: /Pembuatan akun/i });
    expect(accountRow.textContent).toMatch(/Tidak perlu membuat akun/i);
    const wifiRow = screen.getByRole('row', { name: /Tampilkan Wi-Fi di struk/i });
    expect(wifiRow.textContent).toMatch(/Nama Wi-Fi/i);
    expect(wifiRow.textContent).toMatch(/kata sandi/i);
    const downloadRow = screen.getByRole('row', { name: /Tautan unduhan resmi Google Play/i });
    expect(downloadRow.textContent).toMatch(/belum tersedia/i);

    expect(backupRow.textContent).not.toMatch(/pengembangan|dikembangkan|rencana/i);
    expect(screen.getByText('Informasi harga resmi belum tersedia pada situs ini.')).toBeVisible();
  });

  it.each(['/beranda', '/fitur', '/harga', '/panduan', '/privasi', '/syarat'])(
    'keeps unsupported inventory claims out of %s',
    (path) => {
      renderPage(path);

      expect(document.body.textContent).not.toMatch(
        /\b(stok|stock|sku|barcode|inventaris|inventory|ingredients|gudang|restock)\b|kedaluwarsa|bahan baku/i
      );
      expect(document.body.textContent).not.toMatch(/Premium|AdMob|Google Play Billing|Rp99\.000/i);
    }
  );
});

describe('WarungKu interactions', () => {
  it('makes report periods, Excel export, backup, and restore guides accessible now', async () => {
    const user = userEvent.setup();
    renderPage('/panduan');

    await user.click(
      screen.getByRole('button', { name: /Membaca dan menyimpan laporan ke Excel/i })
    );

    const reportGuide = screen.getByRole('region', {
      name: /Membaca dan menyimpan laporan ke Excel/i,
    });
    expect(reportGuide).toBeVisible();
    for (const period of [/harian/i, /mingguan/i, /bulanan/i, /tahunan/i, /Excel/i]) {
      expect(reportGuide.textContent).toMatch(period);
    }

    await user.click(screen.getByRole('button', { name: /Membuat cadangan data/i }));

    const backupGuide = screen.getByRole('region', { name: /Membuat cadangan data/i });
    expect(backupGuide).toBeVisible();
    expect(backupGuide.textContent).toMatch(/Pengaturan/i);
    expect(backupGuide.textContent).not.toMatch(/pengembangan|dikembangkan|menyusul/i);

    await user.click(screen.getByRole('button', { name: /Memulihkan data dari cadangan/i }));

    const restoreGuide = screen.getByRole('region', { name: /Memulihkan data dari cadangan/i });
    expect(restoreGuide).toBeVisible();
    expect(restoreGuide.textContent).toMatch(/cadangan/i);
    expect(restoreGuide.textContent).toMatch(/mengganti|menimpa/i);
    expect(restoreGuide.textContent).not.toMatch(/pengembangan|dikembangkan|menyusul/i);
  });

  it('switches between available dashboard, cashier, expenses, and debt examples', async () => {
    const user = userEvent.setup();
    const { container } = renderPage();
    const preview = container.querySelector<HTMLElement>('[aria-live="polite"]');
    expect(preview).not.toBeNull();
    if (!preview) {
      throw new Error('The app preview must announce screen changes.');
    }

    const summaryButton = screen.getByRole('button', { name: 'Ringkasan' });
    const cashierButton = screen.getByRole('button', { name: 'Kasir' });
    const expenseButton = screen.getByRole('button', { name: 'Pengeluaran' });
    const debtButton = screen.getByRole('button', { name: 'Utang-Piutang' });

    expect(summaryButton).toHaveAttribute('aria-pressed', 'true');
    for (const label of [
      'Total saldo',
      'Penjualan hari ini',
      'Pembelian bahan',
      'Biaya menjalankan warung',
      'Sisa piutang pelanggan',
      'Transaksi terbaru',
    ]) {
      expect(within(preview).getAllByText(label)[0]).toBeVisible();
    }

    await user.click(cashierButton);

    expect(cashierButton).toHaveAttribute('aria-pressed', 'true');
    expect(summaryButton).toHaveAttribute('aria-pressed', 'false');
    expect(within(preview).getByText('Detail transaksi #1042')).toBeVisible();
    expect(within(preview).queryByText('Penjualan hari ini')).not.toBeInTheDocument();

    await user.click(expenseButton);

    expect(expenseButton).toHaveAttribute('aria-pressed', 'true');
    expect(cashierButton).toHaveAttribute('aria-pressed', 'false');
    expect(within(preview).getByText('Pembelian bahan')).toBeVisible();
    expect(within(preview).getByText('Biaya menjalankan warung')).toBeVisible();
    expect(within(preview).queryByText('Detail transaksi #1042')).not.toBeInTheDocument();

    await user.click(debtButton);

    expect(debtButton).toHaveAttribute('aria-pressed', 'true');
    expect(expenseButton).toHaveAttribute('aria-pressed', 'false');
    expect(within(preview).getByText('Piutang pelanggan')).toBeVisible();
    expect(within(preview).getByText('Utang modal')).toBeVisible();
    expect(within(preview).getByText('Bu Ratna')).toBeVisible();
    expect(within(preview).queryByText('Biaya menjalankan warung')).not.toBeInTheDocument();
  });

  it('explains that downloads are unavailable and links visitors to the guide', async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(screen.getByRole('button', { name: 'Unduh Aplikasi' }));

    const dialog = screen.getByRole('dialog', { name: 'Tautan unduhan belum tersedia' });
    expect(within(dialog).getByText(/Tautan unduhan Google Play belum tersedia\./)).toBeVisible();

    await user.click(within(dialog).getByRole('link', { name: 'Lihat panduan penggunaan' }));

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { level: 1, name: 'Panduan penggunaan WarungKu.' })
      ).toBeVisible();
    });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('expands a FAQ answer and collapses it again', async () => {
    const user = userEvent.setup();
    renderPage('/panduan');
    const question = screen.getByRole('button', {
      name: 'Apakah Warungku bisa digunakan tanpa internet?',
    });

    expect(question).toHaveAttribute('aria-expanded', 'false');

    await user.click(question);

    expect(question).toHaveAttribute('aria-expanded', 'true');
    const answer = await screen.findByRole('region', {
      name: 'Apakah Warungku bisa digunakan tanpa internet?',
    });
    expect(within(answer).getByText(/Ya\..*tanpa internet/)).toBeVisible();

    await user.click(question);

    expect(question).toHaveAttribute('aria-expanded', 'false');
    await waitFor(() => {
      expect(
        screen.queryByRole('region', { name: 'Apakah Warungku bisa digunakan tanpa internet?' })
      ).not.toBeInTheDocument();
    });
  });

  it('opens the mobile menu and closes it after navigating', async () => {
    const user = userEvent.setup();
    renderPage();
    const burger = screen.getByRole('button', { name: 'Buka menu navigasi' });

    expect(burger).toHaveAttribute('aria-expanded', 'false');

    await user.click(burger);

    expect(burger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('navigation', { name: 'Navigasi seluler' })).toBeVisible();

    await user.keyboard('{Escape}');

    expect(screen.queryByRole('navigation', { name: 'Navigasi seluler' })).not.toBeInTheDocument();
    expect(burger).toHaveAttribute('aria-expanded', 'false');

    await user.click(burger);

    const mobileNavigation = screen.getByRole('navigation', { name: 'Navigasi seluler' });
    await user.click(within(mobileNavigation).getByRole('link', { name: 'Fitur' }));

    expect(
      screen.getByRole('heading', { level: 1, name: 'Semua yang WarungKu tawarkan.' })
    ).toBeVisible();
    expect(screen.queryByRole('navigation', { name: 'Navigasi seluler' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Buka menu navigasi' })).toHaveAttribute(
      'aria-expanded',
      'false'
    );
  });
});
