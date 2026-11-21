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

  it('links to the developer website from the footer', () => {
    renderPage('/');
    expect(screen.getByRole('link', { name: 'Bagas Uwaidha' })).toHaveAttribute(
      'href',
      'https://bagasuwaidha.my.id'
    );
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

  it('shows available features and hides pre-order and open-bill cards and navigation', () => {
    renderPage('/fitur');
    const featureCards = screen.getAllByRole('article');

    expect(featureCards).toHaveLength(8);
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
      expect(screen.queryByRole('heading', { level: 2, name: feature })).not.toBeInTheDocument();
      expect(screen.queryByRole('button', { name: feature })).not.toBeInTheDocument();
    }
    expect(screen.getAllByRole('img', { name: /^Tampilan /i })).toHaveLength(8);
  });

  it('shows current capabilities and the released Google Play download', () => {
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
    const downloadRow = screen.getByRole('row', { name: /Unduh di Google Play/i });
    expect(downloadRow.textContent).toMatch(/sudah rilis.*Google Play/i);

    expect(backupRow.textContent).not.toMatch(/pengembangan|dikembangkan|rencana/i);
    expect(screen.getByText('Rp99.000')).toBeVisible();
  });

  it.each(['/beranda', '/fitur', '/harga', '/panduan', '/privasi', '/syarat'])(
    'keeps unsupported capability and pricing promises out of %s',
    (path) => {
      renderPage(path);

      expect(document.body.textContent).not.toMatch(
        /\b(sku|barcode|ingredients|gudang|restock)\b|kedaluwarsa|stok otomatis|sinkronisasi otomatis/i
      );
      expect(document.body.textContent).not.toMatch(
        /AdMob|Google Play Billing|tester|bebas iklan/i
      );
    }
  );

  it('explains Pro support pricing without promising extra features', () => {
    renderPage('/harga');
    expect(screen.getByRole('heading', { name: 'WarungKu Gratis' })).toBeVisible();
    expect(screen.getByRole('heading', { name: 'WarungKu Pro' })).toBeVisible();
    const editions = screen.getByRole('region', { name: 'Kenali edisi Gratis dan Pro' });
    expect(editions.textContent).toMatch(/sudah rilis.*Google Play/);
    expect(editions.textContent).toMatch(/Gratis.*kasir.*backup dan pemulihan data/s);
    expect(editions.textContent).toMatch(/Pro.*Dukung kami.*Rp99\.000.*sama dengan versi Gratis/s);
    expect(screen.getByRole('link', { name: 'Dukung dengan versi Pro' })).toHaveAttribute(
      'href',
      'https://groups.google.com/u/1/g/goenalabs-testers'
    );
    const downloadRow = screen.getByRole('row', { name: /Unduh di Google Play/i });
    expect(downloadRow.textContent).toMatch(/Google Play/);
  });

  it('adds automatic totals, PNG receipts, backup format, and financial limits', () => {
    renderPage('/fitur');
    const cashier = document.getElementById('f-transaksi')!;
    expect(cashier.textContent).toMatch(/total dihitung otomatis dari harga dan jumlah/);
    expect(cashier.textContent).toMatch(/harga porsi tidak ditentukan otomatis/);
    expect(cashier.textContent).toMatch(/gambar webp/);
    expect(document.getElementById('f-dashboard')!.textContent).toMatch(/bukan keuntungan bersih/);
    expect(document.getElementById('f-laporan')!.textContent).toMatch(
      /belum menghitung keuntungan bersih/
    );
    expect(document.getElementById('f-pengaturan')!.textContent).toMatch(
      /login Google.*backup otomatis.*manual.*JSON/s
    );
    expect(document.getElementById('f-riwayat')!.textContent).toMatch(
      /menu, jumlah, harga, subtotal, total/
    );
  });
});

describe('WarungKu interactions', () => {
  it.each([
    ['Apakah WarungKu gratis?', /Google Play.*Pro.*Rp99\.000.*fitur yang sama/],
    ['Bagaimana cara melihat kembali detail transaksi?', /Bagikan Nota/],
    [
      'Apakah WarungKu sudah memiliki fitur pengelolaan stok?',
      /Belum\..*bukan pengelolaan jumlah stok/,
    ],
    [
      'Apakah WarungKu dapat menghitung keuntungan bersih?',
      /Belum secara lengkap.*bukan keuntungan bersih/,
    ],
  ])('explains additional FAQ: %s', async (question, expected) => {
    const user = userEvent.setup();
    renderPage('/panduan');
    await user.click(screen.getByRole('button', { name: question }));
    expect(await screen.findByText(expected)).toBeVisible();
  });

  it('makes report periods, Excel export, backup, and restore guides accessible now', async () => {
    const user = userEvent.setup();
    renderPage('/panduan');

    await user.click(
      screen.getByRole('button', { name: /Membaca dan menyimpan laporan ke Excel/i })
    );

    await waitFor(() =>
      expect(
        screen.getByText(/Pilih laporan harian, mingguan, bulanan, atau tahunan/i)
      ).toBeVisible()
    );
    await waitFor(() =>
      expect(
        screen.getByText(/Pilih laporan harian, mingguan, bulanan, atau tahunan/i)
      ).toBeVisible()
    );
    expect(screen.getByText(/Simpan file Excel/i)).toBeVisible();

    await user.click(screen.getByRole('button', { name: /Membuat cadangan data/ }));

    await waitFor(
      () =>
        expect(
          screen.getByText('Login Google di aplikasi untuk menggunakan backup otomatis.')
        ).toBeVisible(),
      { timeout: 3000 }
    );

    await user.click(screen.getByText(/Memulihkan data dari cadangan/i));

    await waitFor(() =>
      expect(
        screen.getByText('Siapkan file cadangan Warungku dan buka Restore pada Pengaturan.')
      ).toBeVisible()
    );
    expect(screen.getByText(/^Pemulihan mengganti data yang ada/)).toBeVisible();
    const restoreButton = screen.getByRole('button', { name: /Memulihkan data dari cadangan/ });
    const restorePanel = document.getElementById(restoreButton.getAttribute('aria-controls')!)!;
    expect(
      within(restorePanel).queryByText(/pengembangan|dikembangkan|menyusul/i)
    ).not.toBeInTheDocument();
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

  it('links every Google Play download to the released app', () => {
    renderPage();
    const links = screen.getAllByRole('link', { name: /Unduh di Google Play/ });
    expect(
      links.every(
        (link) =>
          link.getAttribute('href') ===
          'https://play.google.com/store/apps/details?id=com.geona.warungku.free'
      )
    ).toBe(true);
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
    expect(within(answer).getByText(/Data usaha tersimpan di HP/)).toBeVisible();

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
    await waitFor(() => {
      expect(screen.getByRole('navigation', { name: 'Navigasi seluler' })).toBeVisible();
    });

    await user.keyboard('{Escape}');

    await waitFor(() => {
      expect(
        screen.queryByRole('navigation', { name: 'Navigasi seluler' })
      ).not.toBeInTheDocument();
    });
    expect(burger).toHaveAttribute('aria-expanded', 'false');

    await user.click(burger);

    const mobileNavigation = await screen.findByRole('navigation', { name: 'Navigasi seluler' });
    await user.click(within(mobileNavigation).getByRole('link', { name: 'Fitur' }));

    expect(
      screen.getByRole('heading', { level: 1, name: 'Semua yang WarungKu tawarkan.' })
    ).toBeVisible();
    await waitFor(() => {
      expect(
        screen.queryByRole('navigation', { name: 'Navigasi seluler' })
      ).not.toBeInTheDocument();
    });
    expect(screen.getByRole('button', { name: 'Buka menu navigasi' })).toHaveAttribute(
      'aria-expanded',
      'false'
    );
  });
});
