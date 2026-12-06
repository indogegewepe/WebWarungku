import { useLayoutEffect, useRef, useState } from 'react';
import {
  IconArrowLeft,
  IconChartBar,
  IconCheck,
  IconHome,
  IconMenu2,
  IconReceipt2,
  IconShoppingBag,
  IconShoppingCart,
  IconUsers,
  IconWallet,
} from '@tabler/icons-react';
import { FocusTrap, VisuallyHidden } from '@mantine/core';
import { previewCart, previewCash, previewMenu, previewPeriods } from '../data/appPreview';
import { formatRupiah } from '../data/content';
import classes from './HeroAppPreview.module.css';

/* oxlint-disable jsx-a11y/no-noninteractive-tabindex -- The nested phone scroll region must accept keyboard focus. */

type Screen = 'home' | 'cashier' | 'reports' | 'expenses' | 'debt';
const destinations = [
  { id: 'home', label: 'Beranda', title: 'WarungKu', icon: IconHome },
  { id: 'cashier', label: 'Kasir', title: 'Penjualan / Kasir', icon: IconShoppingBag },
  { id: 'reports', label: 'Laporan', title: 'Laporan & Rekap', icon: IconChartBar },
  { id: 'expenses', label: 'Pengeluaran', title: 'Pengeluaran Warung', icon: IconReceipt2 },
  { id: 'debt', label: 'Utang-Piutang', title: 'Buku Hutang', icon: IconUsers },
] as const;

function Row({ label, amount }: { label: string; amount: number }) {
  return (
    <div className={classes.row}>
      <span>{label}</span>
      <strong>{formatRupiah(amount)}</strong>
    </div>
  );
}

function Choices({
  labels,
  selected,
  onChange,
  label,
}: {
  labels: string[];
  selected: number;
  onChange: (index: number) => void;
  label: string;
}) {
  return (
    <div className={classes.choices} role="group" aria-label={label}>
      {labels.map((text, index) => (
        <button
          key={text}
          type="button"
          aria-pressed={selected === index}
          onClick={() => onChange(index)}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

export function HeroAppPreview() {
  const [screen, setScreen] = useState<Screen>('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [period, setPeriod] = useState(0);
  const [expenseTab, setExpenseTab] = useState(0);
  const [debtTab, setDebtTab] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const wasMenuOpen = useRef(false);
  const current = destinations.find((item) => item.id === screen)!;
  const cashIn = previewCash.cashSales + previewCash.customerPayments;
  const cashOut = previewCash.cashPurchases + previewCash.supplierPayments + previewCash.expenses;
  const turnover = previewCash.cashSales + previewCash.debtSales;
  const report = previewPeriods[period];

  useLayoutEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
    }
  }, [screen]);

  useLayoutEffect(() => {
    if (!menuOpen && wasMenuOpen.current) {
      menuTrigger.current?.focus();
    }
    wasMenuOpen.current = menuOpen;
  }, [menuOpen]);

  const navigate = (next: Screen) => {
    setScreen(next);
    setMenuOpen(false);
  };
  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <div className={classes.app} role="region" aria-label="Preview aplikasi WarungKu">
      <VisuallyHidden aria-live="polite">Layar {current.label}</VisuallyHidden>
      <div className={classes.shell} inert={menuOpen}>
        <header className={classes.header}>
          <button
            type="button"
            onClick={(event) => {
              menuTrigger.current = event.currentTarget;
              setMenuOpen(true);
            }}
            aria-label="Buka menu preview"
            aria-expanded={menuOpen}
          >
            <IconMenu2 size={23} aria-hidden="true" />
          </button>
          <div>
            <h2>{current.title}</h2>
            <p>Warung Bu Sari</p>
          </div>
        </header>
        <div
          className={classes.content}
          ref={contentRef}
          tabIndex={0}
          role="region"
          aria-label={`Layar ${current.label}`}
        >
          {screen === 'home' && (
            <>
              <p className={classes.muted}>Minggu, 6 Desember 2026</p>
              <h3 className={classes.dayTitle}>Ringkasan hari ini</h3>
              <div className={`${classes.card} ${classes.balance}`}>
                <span className={classes.iconLabel}>
                  <IconWallet size={18} aria-hidden="true" /> Total saldo
                </span>
                <strong className={classes.amount}>{formatRupiah(previewCash.balance)}</strong>
                <p>Seluruh riwayat pencatatan</p>
                <div className={classes.balanceFoot}>
                  Kas Bersih Hari Ini: <strong>+{formatRupiah(cashIn - cashOut)}</strong>
                </div>
              </div>
              <div className={classes.quickActions}>
                <button type="button" onClick={() => navigate('cashier')}>
                  <IconShoppingBag size={20} aria-hidden="true" />
                  <span>Penjualan</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setExpenseTab(1);
                    navigate('expenses');
                  }}
                >
                  <IconShoppingCart size={20} aria-hidden="true" />
                  <span>Pembelian</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setExpenseTab(0);
                    navigate('expenses');
                  }}
                >
                  <IconReceipt2 size={20} aria-hidden="true" />
                  <span>Pengeluaran</span>
                </button>
                <button type="button" onClick={() => navigate('debt')}>
                  <IconUsers size={20} aria-hidden="true" />
                  <span>Bayar Hutang</span>
                </button>
              </div>
              {[
                {
                  label: 'Penjualan Hari Ini',
                  amount: turnover,
                  detail: 'Hutang: Rp35.000',
                  icon: IconShoppingBag,
                  color: 'brand',
                },
                {
                  label: 'Pembelian Bahan',
                  amount: previewCash.cashPurchases,
                  detail: 'Bahan Baku',
                  icon: IconShoppingCart,
                  color: 'blue',
                },
                {
                  label: 'Pengeluaran Lain',
                  amount: previewCash.expenses,
                  detail: 'Listrik/Gas/dll',
                  icon: IconReceipt2,
                  color: 'red',
                },
                {
                  label: 'Sisa Piutang Pelanggan',
                  amount: previewCash.receivables,
                  detail: 'Bayar hari ini: Rp50.000',
                  icon: IconUsers,
                  color: 'blue',
                },
              ].map((item) => (
                <div className={`${classes.card} ${classes.stat}`} key={item.label}>
                  <span className={classes.statIcon} data-color={item.color}>
                    <item.icon size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <p>{item.label}</p>
                    <strong>{formatRupiah(item.amount)}</strong>
                    <small>{item.detail}</small>
                  </div>
                </div>
              ))}
              <h3>Transaksi terbaru</h3>
              <div className={classes.card}>
                <Row label="Penjualan tunai · 09.20" amount={34000} />
                <p className={classes.muted}>2 nasi goreng, 1 es teh</p>
              </div>
              <div className={classes.card}>
                <Row label="Pembelian bahan · 08.45" amount={-75000} />
              </div>
            </>
          )}
          {screen === 'cashier' && (
            <>
              <div className={classes.searchHint}>Daftar menu makan / minum</div>
              <p className={classes.chip}>Semua ({previewMenu.length})</p>
              {previewMenu.map((item) => (
                <div className={`${classes.card} ${classes.menuItem}`} key={item.name}>
                  <span className={classes.statIcon}>
                    <IconShoppingBag size={21} aria-hidden="true" />
                  </span>
                  <div>
                    <strong>{item.name}</strong>
                    <p className={classes.muted}>{item.category} · per porsi</p>
                    <span className={classes.price}>{formatRupiah(item.price)}</span>
                  </div>
                </div>
              ))}
              <h3>Keranjang contoh</h3>
              <div className={classes.card}>
                {previewCart.map((item) => (
                  <Row
                    key={item.menu.name}
                    label={`${item.quantity} × ${item.menu.name}`}
                    amount={item.quantity * item.menu.price}
                  />
                ))}
                <div className={classes.total}>
                  <Row
                    label="Total pesanan"
                    amount={previewCart.reduce(
                      (sum, item) => sum + item.quantity * item.menu.price,
                      0
                    )}
                  />
                </div>
                <p className={classes.muted}>
                  Contoh pesanan tunai. Transaksi dicatat melalui aplikasi Android.
                </p>
              </div>
            </>
          )}
          {screen === 'reports' && (
            <>
              <Choices
                labels={previewPeriods.map((item) => item.label)}
                selected={period}
                onChange={setPeriod}
                label="Periode laporan preview"
              />
              <p className={classes.period}>{report.range}</p>
              <div className={`${classes.card} ${classes.reportHero}`}>
                <h3>Omzet penjualan</h3>
                <strong className={classes.amount}>{formatRupiah(turnover * report.factor)}</strong>
                <p>Termasuk penjualan tunai dan hutang.</p>
                <div className={classes.total}>
                  <h4>Perbandingan penjualan</h4>
                  <p>Saat ini: {report.range}</p>
                  <p>Pembanding: {report.comparison}</p>
                  <p>Omzet pembanding: {formatRupiah(turnover * report.factor * 0.8)}</p>
                  <strong>Naik {formatRupiah(turnover * report.factor * 0.2)} (25%)</strong>
                </div>
              </div>
              <h3>Menu paling banyak terjual</h3>
              <ol className={classes.ranking}>
                {[...previewMenu]
                  .sort((a, b) => b.sold - a.sold)
                  .map((item) => (
                    <li key={item.name}>
                      <div>
                        <strong>{item.name}</strong>
                        <p className={classes.muted}>{item.sold * report.factor} unit terjual</p>
                      </div>
                      <span>{formatRupiah(item.sold * item.price * report.factor)}</span>
                    </li>
                  ))}
              </ol>
              <div className={`${classes.card} ${classes.soft}`}>
                <h3>Ringkasan pemasukan dan pengeluaran</h3>
                <Row label="Penjualan tunai" amount={previewCash.cashSales * report.factor} />
                <Row
                  label="Pembayaran piutang diterima"
                  amount={previewCash.customerPayments * report.factor}
                />
                <Row label="Kas masuk" amount={cashIn * report.factor} />
                <hr />
                <Row label="Pembelian tunai" amount={previewCash.cashPurchases * report.factor} />
                <Row label="Pembayaran supplier" amount={previewCash.supplierPayments} />
                <Row label="Pengeluaran lain" amount={previewCash.expenses * report.factor} />
                <Row label="Kas keluar" amount={cashOut * report.factor} />
                <hr />
                <Row label="Selisih kas" amount={(cashIn - cashOut) * report.factor} />
                <p className={classes.muted}>
                  Selisih kas belum memperhitungkan seluruh biaya produksi dan bukan keuntungan
                  bersih.
                </p>
              </div>
              <h3>Posisi kas dan piutang saat ini</h3>
              <p className={classes.muted}>Seluruh riwayat, terpisah dari periode laporan.</p>
              <Row label="Saldo kas saat ini" amount={previewCash.balance} />
              <Row label="Sisa piutang saat ini" amount={previewCash.receivables} />
              <p className={classes.muted}>
                Ekspor Excel harian, mingguan, bulanan, dan tahunan tersedia di aplikasi.
              </p>
            </>
          )}
          {screen === 'expenses' && (
            <>
              <div className={`${classes.card} ${classes.reportHero}`}>
                <p>Total Kas Keluar (Hari Ini)</p>
                <strong className={classes.amount}>{formatRupiah(cashOut)}</strong>
              </div>
              <Choices
                labels={['Pengeluaran Operasional', 'Pembelian Bahan']}
                selected={expenseTab}
                onChange={setExpenseTab}
                label="Jenis pengeluaran preview"
              />
              <p className={classes.period}>Hari ini · 6 Des 2026</p>
              {(expenseTab === 0
                ? [
                    { name: 'Gas', amount: 15000 },
                    { name: 'Kemasan', amount: 3500 },
                  ]
                : [{ name: 'Bahan masakan', amount: 75000 }]
              ).map((item) => (
                <div className={classes.card} key={item.name}>
                  <Row label={item.name} amount={item.amount} />
                  <p className={classes.muted}>Tunai · 6 Des 2026</p>
                </div>
              ))}
            </>
          )}
          {screen === 'debt' && (
            <>
              <div className={`${classes.card} ${classes.reportHero}`}>
                <p>{debtTab === 0 ? 'Total Piutang Pelanggan' : 'Total Hutang Modal (Supplier)'}</p>
                <strong className={classes.amount}>
                  {formatRupiah(debtTab === 0 ? previewCash.receivables : 150000)}
                </strong>
              </div>
              <Choices
                labels={['Hutang Pelanggan', 'Hutang Modal']}
                selected={debtTab}
                onChange={setDebtTab}
                label="Jenis hutang preview"
              />
              <p className={classes.chip}>Belum Lunas</p>
              {(debtTab === 0
                ? [
                    { name: 'Bu Ratna', amount: 35000 },
                    { name: 'Pak Dedi', amount: 12000 },
                  ]
                : [{ name: 'Pemasok Sinar', amount: 150000 }]
              ).map((item) => (
                <div className={classes.card} key={item.name}>
                  <strong>{item.name}</strong>
                  <p className={classes.muted}>
                    {debtTab === 0 ? 'Penjualan belum dibayar' : 'Pembelian bahan secara tempo'}
                  </p>
                  <Row label="Sisa tagihan" amount={item.amount} />
                </div>
              ))}
            </>
          )}
        </div>
        <nav className={classes.navigation} aria-label="Navigasi preview aplikasi">
          {destinations.slice(0, 3).map((item) => (
            <button
              type="button"
              key={item.id}
              aria-pressed={screen === item.id}
              onClick={() => navigate(item.id)}
            >
              <span>
                <item.icon size={21} aria-hidden="true" />
              </span>
              {item.label}
            </button>
          ))}
          <button
            type="button"
            aria-label="Menu preview"
            aria-expanded={menuOpen}
            aria-pressed={screen === 'expenses' || screen === 'debt'}
            onClick={(event) => {
              menuTrigger.current = event.currentTarget;
              setMenuOpen(true);
            }}
          >
            <span>
              <IconMenu2 size={21} aria-hidden="true" />
            </span>
            Menu
          </button>
        </nav>
      </div>
      {menuOpen && (
        <FocusTrap active>
          <div
            className={classes.menu}
            role="dialog"
            aria-modal="true"
            aria-label="Menu preview WarungKu"
            onKeyDownCapture={(event) => {
              if (event.key === 'Escape') {
                event.stopPropagation();
                closeMenu();
              }
            }}
          >
            <div className={classes.menuHeading}>
              <button
                type="button"
                data-autofocus
                onClick={closeMenu}
                aria-label="Kembali ke preview"
              >
                <IconArrowLeft size={21} aria-hidden="true" />
              </button>
              <div>
                <h2>WarungKu</h2>
                <p>Warung Bu Sari</p>
              </div>
            </div>
            <p className={classes.muted}>Ringkasan & pencatatan</p>
            {destinations.map((item) => (
              <button
                className={classes.menuDestination}
                type="button"
                key={item.id}
                aria-pressed={screen === item.id}
                onClick={() => navigate(item.id)}
              >
                <item.icon size={20} aria-hidden="true" />
                {item.label}
                {screen === item.id && <IconCheck size={16} aria-hidden="true" />}
              </button>
            ))}
            <p className={classes.menuHint}>Preview interaktif</p>
          </div>
        </FocusTrap>
      )}
    </div>
  );
}
