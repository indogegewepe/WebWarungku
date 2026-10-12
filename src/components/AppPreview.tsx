import { useState } from 'react';
import {
  IconBattery3,
  IconBuildingStore,
  IconCheck,
  IconFileSpreadsheet,
  IconReceipt2,
  IconShieldCheck,
  IconWifi,
} from '@tabler/icons-react';
import {
  Badge,
  Box,
  Divider,
  Group,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  UnstyledButton,
} from '@mantine/core';
import { dashboardMetrics, formatRupiah } from '../data/content';
import { Icon } from './WarungUI';

// Illustrative financial entries only; these values are not connected to Android data.
const example = {
  openingCash: 500000,
  cashSales: 213500,
  customerPayments: 50000,
  purchases: 225000,
  operatingExpenses: 18500,
  salesToday: 248500,
  purchasesToday: 75000,
  customerCreditSales: 97000,
};
const balance =
  example.openingCash +
  example.cashSales +
  example.customerPayments -
  example.purchases -
  example.operatingExpenses;
const receivables = example.customerCreditSales - example.customerPayments;
const amounts = [
  balance,
  example.salesToday,
  example.purchasesToday,
  example.operatingExpenses,
  receivables,
];
const menuItems = [
  { name: 'Es Jeruk (Sedikit Es)', quantity: 1, price: 3000 },
  { name: 'Es Jeruk (Bungkus)', quantity: 1, price: 3000 },
  { name: 'Es Teh (Jumbo)', quantity: 1, price: 4000 },
  { name: 'Es Teh', quantity: 1, price: 3000 },
  { name: 'Nasi Goreng (Setengah)', quantity: 1, price: 12500 },
  { name: 'Nasi Goreng', quantity: 1, price: 15000 },
  { name: 'Nasi Goreng (Jumbo)', quantity: 1, price: 17500 },
];
const receiptTotal = menuItems.reduce((total, item) => total + item.quantity * item.price, 0);
const expenses = [
  {
    name: 'Pembelian bahan',
    detail: 'Pembayaran tunai · hari ini',
    amount: example.purchasesToday,
    icon: 'i-receipt',
  },
  {
    name: 'Biaya menjalankan warung',
    detail: 'Gas dan kemasan · hari ini',
    amount: example.operatingExpenses,
    icon: 'i-coin',
  },
];
const screens = [
  { value: 'dashboard', label: 'Ringkasan', icon: 'i-chart' },
  { value: 'kasir', label: 'Kasir', icon: 'i-receipt' },
  { value: 'pengeluaran', label: 'Pengeluaran', icon: 'i-coin' },
  { value: 'utang', label: 'Utang-Piutang', icon: 'i-book' },
];

function MenuRows() {
  return (
    <Stack gap={14}>
      {menuItems.map((item) => (
        <Group key={item.name} gap={10} wrap="nowrap">
          <ThemeIcon size={34} radius="md" variant="light" color="gray">
            <Icon name="i-menu" size={18} />
          </ThemeIcon>
          <Box flex={1} miw={0}>
            <Text size="xs" fw={700}>
              {item.name}
            </Text>
            <Text size="xs" c="dimmed">
              {item.quantity} × {formatRupiah(item.price)}
            </Text>
          </Box>
          <Text size="xs" fw={700} style={{ flexShrink: 0 }}>
            {formatRupiah(item.quantity * item.price)}
          </Text>
        </Group>
      ))}
    </Stack>
  );
}

function RecentTransactions() {
  return (
    <Stack gap={10}>
      {[
        {
          label: 'Penjualan tunai',
          detail: '09.20 · detail transaksi',
          amount: '+Rp28.000',
          icon: 'i-receipt',
        },
        {
          label: 'Pembelian bahan tunai',
          detail: '08.45 · pengeluaran',
          amount: '−Rp75.000',
          icon: 'i-coin',
        },
      ].map((item) => (
        <Group key={item.label} gap={8} wrap="nowrap">
          <ThemeIcon size={28} radius="sm" variant="light" color="gray">
            <Icon name={item.icon} size={15} />
          </ThemeIcon>
          <Box flex={1}>
            <Text size="xs" fw={700}>
              {item.label}
            </Text>
            <Text size="xs" c="dimmed">
              {item.detail}
            </Text>
          </Box>
          <Text size="xs" fw={700}>
            {item.amount}
          </Text>
        </Group>
      ))}
    </Stack>
  );
}

function DashboardPreview({ phone = false }: { phone?: boolean }) {
  return (
    <Stack gap={phone ? 10 : 16} className={phone ? 'phone-dashboard' : undefined}>
      <Paper
        className={phone ? 'phone-sales' : 'dashboard-balance'}
        p={phone ? 12 : 16}
        radius="md"
      >
        <Text className="preview-label">{dashboardMetrics[0].label}</Text>
        <Text className={phone ? 'phone-amount' : 'preview-amount'}>{formatRupiah(balance)}</Text>
        <Text size="xs" className="balance-caption">
          Saldo menurut catatan aplikasi
        </Text>
      </Paper>
      <SimpleGrid cols={2} spacing={phone ? 8 : 12}>
        {dashboardMetrics.slice(1, 5).map((metric, index) => (
          <Paper key={metric.label} withBorder p={phone ? 8 : 11} radius="md">
            <Text size="xs" className="dashboard-metric-label">
              {metric.label}
            </Text>
            <Text size="sm" fw={800} mt={3}>
              {formatRupiah(amounts[index + 1])}
            </Text>
            {!phone && index >= 1 && index <= 2 && (
              <Text size="xs" c="dimmed">
                Hari ini
              </Text>
            )}
          </Paper>
        ))}
      </SimpleGrid>
      <Box>
        <Text fw={700} size="xs" mb={9}>
          {dashboardMetrics[5].label}
        </Text>
        <RecentTransactions />
      </Box>
    </Stack>
  );
}

export function FeaturePreview({ kind }: { kind: string }) {
  if (kind === 'dashboard') {
    return (
      <Paper withBorder className="feature-preview" p="xl" radius="lg">
        <Group justify="space-between" mb="lg">
          <Text fw={700} size="sm">
            Ringkasan penjualan
          </Text>
          <Badge variant="light" color="gray" size="xs">
            Data contoh
          </Badge>
        </Group>
        <DashboardPreview />
      </Paper>
    );
  }
  if (kind === 'expense') {
    return (
      <Paper withBorder className="feature-preview" p="xl" radius="lg">
        <Group justify="space-between" mb="lg">
          <Text fw={700} size="sm">
            Pengeluaran
          </Text>
          <Badge variant="light" color="gray" size="xs">
            Hari ini
          </Badge>
        </Group>
        <Text className="preview-label">Pembelian bahan + biaya menjalankan warung</Text>
        <Text className="preview-amount" mb="lg">
          {formatRupiah(example.purchasesToday + example.operatingExpenses)}
        </Text>
        <Stack gap={16}>
          {expenses.map((expense) => (
            <Group key={expense.name} gap={10} wrap="nowrap">
              <ThemeIcon size={34} color="gray" variant="light" radius="md">
                <Icon name={expense.icon} size={19} />
              </ThemeIcon>
              <Box flex={1}>
                <Text size="xs" fw={700}>
                  {expense.name}
                </Text>
                <Text size="xs" c="dimmed">
                  {expense.detail}
                </Text>
              </Box>
              <Text size="xs" fw={700}>
                {formatRupiah(expense.amount)}
              </Text>
            </Group>
          ))}
        </Stack>
        <Divider my="lg" />
        <Text className="preview-caption">Ilustrasi pencatatan uang keluar</Text>
      </Paper>
    );
  }
  if (kind === 'debt') {
    return (
      <Paper withBorder className="feature-preview" p="xl" radius="lg">
        <Group justify="space-between" mb="lg">
          <Text fw={700} size="sm">
            Buku utang-piutang
          </Text>
          <Icon name="i-book" size={19} />
        </Group>
        <Text className="preview-label" mb={12}>
          Piutang pelanggan
        </Text>
        <Stack gap={12}>
          {[
            { name: 'Bu Ratna', detail: 'Penjualan belum dibayar', amount: 35000 },
            { name: 'Pak Dedi', detail: 'Sisa piutang', amount: 12000 },
          ].map((person) => (
            <Group key={person.name} justify="space-between" wrap="nowrap">
              <Box>
                <Text size="xs" fw={700}>
                  {person.name}
                </Text>
                <Text c="dimmed" size="xs">
                  {person.detail}
                </Text>
              </Box>
              <Text size="xs" fw={700}>
                {formatRupiah(person.amount)}
              </Text>
            </Group>
          ))}
        </Stack>
        <Divider my="lg" />
        <Text className="preview-label" mb={12}>
          Utang modal
        </Text>
        <Group justify="space-between" wrap="nowrap">
          <Box>
            <Text size="xs" fw={600}>
              Pemasok Sinar
            </Text>
            <Text size="xs" c="dimmed">
              Pembelian bahan secara tempo
            </Text>
          </Box>
          <Text size="xs" fw={700}>
            Rp150.000
          </Text>
        </Group>
        <Text className="preview-caption" mt="lg">
          Piutang pelanggan dan utang kepada pemasok
        </Text>
      </Paper>
    );
  }
  if (kind === 'chart') {
    return (
      <Paper withBorder className="feature-preview" p="xl" radius="lg">
        <Group justify="space-between" mb="lg">
          <Text fw={700} size="sm">
            Laporan keuangan
          </Text>
          <Badge variant="light" color="gray" size="xs">
            Data contoh
          </Badge>
        </Group>
        <Text size="xs" c="dimmed" mb="lg">
          Rekap di layar: harian & bulanan
        </Text>
        <Stack gap={12}>
          {[
            { label: 'Penjualan hari ini', amount: example.salesToday },
            { label: 'Pembelian bahan hari ini', amount: example.purchasesToday },
            { label: 'Biaya menjalankan warung hari ini', amount: example.operatingExpenses },
          ].map((item) => (
            <Group key={item.label} justify="space-between" wrap="nowrap">
              <Text size="xs" c="dimmed">
                {item.label}
              </Text>
              <Text size="xs" fw={700}>
                {formatRupiah(item.amount)}
              </Text>
            </Group>
          ))}
        </Stack>
        <Divider my="lg" />
        <Group gap={10}>
          <ThemeIcon variant="light" color="teal" size={36} radius="md">
            <IconFileSpreadsheet size={21} />
          </ThemeIcon>
          <Box>
            <Text size="xs" fw={700}>
              Simpan ke Excel
            </Text>
            <Text size="xs" c="dimmed">
              Harian · Mingguan · Bulanan · Tahunan
            </Text>
          </Box>
        </Group>
        <Text className="preview-caption" mt="lg">
          Contoh laporan dan pilihan waktu laporan
        </Text>
      </Paper>
    );
  }
  return (
    <Paper withBorder className="feature-preview" p="xl" radius="lg">
      <Group justify="space-between" mb="lg">
        <Group gap={8}>
          <IconReceipt2 size={20} />
          <Text fw={700} size="sm">
            Detail transaksi #1042
          </Text>
        </Group>
        <Text c="dimmed" size="xs">
          09.20
        </Text>
      </Group>
      <MenuRows />
      <Divider my="lg" />
      <Group justify="space-between">
        <Text fw={700} size="sm">
          Total
        </Text>
        <Text fw={800} c="warung.8">
          {formatRupiah(receiptTotal)}
        </Text>
      </Group>
      <Group justify="center" className="saved-label" mt="lg" gap={7}>
        <IconCheck size={16} />
        <Text size="xs" fw={700}>
          Tercatat · dapat dibagikan dari aplikasi
        </Text>
      </Group>
      <Text className="preview-caption" mt="md">
        Contoh transaksi dengan catatan pesanan dan harga yang disesuaikan saat penjualan.
      </Text>
    </Paper>
  );
}

function PhoneScreen({ screen }: { screen: string }) {
  if (screen !== 'dashboard') {
    return (
      <Box className={`phone-detail${screen === 'kasir' ? ' phone-detail-receipt' : ''}`}>
        <Text size="xs" c="dimmed" mb={12}>
          Warung Bu Sari
        </Text>
        <FeaturePreview
          kind={screen === 'kasir' ? 'receipt' : screen === 'pengeluaran' ? 'expense' : 'debt'}
        />
      </Box>
    );
  }
  return (
    <Stack gap={10} className="phone-content">
      <Group justify="space-between" gap="xs">
        <Box>
          <Text size="xs" c="dimmed">
            Ringkasan penjualan
          </Text>
          <Text fw={800} size="sm">
            Warung Bu Sari
          </Text>
        </Box>
        <ThemeIcon radius="xl" size={30} variant="light">
          <IconBuildingStore size={17} />
        </ThemeIcon>
      </Group>
      <DashboardPreview phone />
    </Stack>
  );
}

export function HeroPhone() {
  const [screen, setScreen] = useState('dashboard');
  return (
    <Stack align="center" gap={20}>
      <Box className="hero-preview-stage">
        <Text className="stage-label">SEKILAS WARUNGKU</Text>
        <Box className="phone-frame">
          <Box className="phone-screen">
            <Group justify="space-between" className="phone-status" aria-hidden="true">
              <Text fw={800} size="xs">
                09:41
              </Text>
              <Box className="phone-camera" />
              <Group gap={4}>
                <IconWifi size={12} />
                <IconBattery3 size={15} />
              </Group>
            </Group>
            <Box className="phone-scroll-area" aria-live="polite">
              <PhoneScreen screen={screen} />
            </Box>
            <Group className="phone-nav" justify="space-around" aria-hidden="true">
              {screens.map((item) => (
                <Box key={item.value} c={screen === item.value ? 'warung.7' : 'gray.5'}>
                  <Icon name={item.icon} size={19} />
                </Box>
              ))}
            </Group>
          </Box>
        </Box>
        <Paper className="floating-note note-top" withBorder p="sm" radius="md">
          <Group gap={9}>
            <ThemeIcon variant="light" color="teal" radius="xl" size={30}>
              <IconCheck size={17} />
            </ThemeIcon>
            <Box>
              <Text size="xs" fw={800}>
                Transaksi tercatat rapi
              </Text>
              <Text size="xs" c="dimmed">
                Keuangan lebih terpantau
              </Text>
            </Box>
          </Group>
        </Paper>
        <Paper className="floating-note note-bottom" withBorder p="sm" radius="md">
          <Group gap={9}>
            <ThemeIcon variant="light" radius="xl" size={30}>
              <IconShieldCheck size={17} />
            </ThemeIcon>
            <Box>
              <Text size="xs" fw={800}>
                Cadangan data melalui file
              </Text>
              <Text size="xs" c="dimmed">
                Tersedia di Pengaturan
              </Text>
            </Box>
          </Group>
        </Paper>
      </Box>
      <Group
        gap={7}
        justify="center"
        aria-label="Lihat contoh layar aplikasi"
        className="screen-selector"
      >
        {screens.map((item) => (
          <UnstyledButton
            key={item.value}
            onClick={() => setScreen(item.value)}
            aria-pressed={screen === item.value}
            className={`screen-choice${screen === item.value ? ' selected' : ''}`}
          >
            <Icon name={item.icon} size={15} />
            <Text component="span" size="xs" fw={700}>
              {item.label}
            </Text>
          </UnstyledButton>
        ))}
      </Group>
    </Stack>
  );
}
