import { expect, it } from 'vitest';
import { dashboardMetrics } from './data/content';

it('explains cash purchases and actual supplier payments without double counting debt', () => {
  const copy = dashboardMetrics.find((metric) => metric.label === 'Total saldo')!.description;
  expect(copy).toBe(
    'Total saldo merangkum uang awal, penjualan tunai, pembayaran piutang pelanggan, pembelian tunai, pembayaran utang pemasok, dan biaya usaha yang dicatat. Pembelian berutang baru mengurangi saldo ketika dibayar, termasuk pembayaran awal atau cicilan. Total saldo bukan laba bersih.'
  );
  expect(copy).not.toMatch(/kas aktual|uang kas nyata|dihitung satu kali|Total saldo =/);
  expect(copy).not.toMatch(/belum (masuk|dihitung)|belum dibayar (juga|ikut) mengurangi/);
});
