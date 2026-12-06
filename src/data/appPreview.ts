export const previewMenu = [
  { name: 'Nasi goreng', category: 'Makanan', price: 15000, sold: 8 },
  { name: 'Nasi ayam', category: 'Makanan', price: 17000, sold: 5 },
  { name: 'Es teh', category: 'Minuman', price: 4000, sold: 7 },
  { name: 'Es jeruk', category: 'Minuman', price: 3500, sold: 3 },
  { name: 'Kopi', category: 'Minuman', price: 5000, sold: 1 },
];

export const previewCash = {
  cashSales: 213500,
  debtSales: 35000,
  customerPayments: 50000,
  cashPurchases: 75000,
  supplierPayments: 0,
  expenses: 18500,
  balance: 670000,
  receivables: 47000,
};

export const previewPeriods = [
  { label: 'Harian', range: '6 Des 2026', comparison: '5 Des 2026', factor: 1 },
  { label: 'Mingguan', range: '30 Nov – 6 Des 2026', comparison: '23–29 Nov 2026', factor: 5 },
  { label: 'Bulanan', range: '1–6 Des 2026', comparison: '1–6 Nov 2026', factor: 20 },
];

export const previewCart = [
  { menu: previewMenu[0], quantity: 2 },
  { menu: previewMenu[2], quantity: 1 },
];
