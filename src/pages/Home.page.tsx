import { IconArrowRight, IconBook, IconCheck, IconShieldCheck } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import {
  Anchor,
  Badge,
  Box,
  Button,
  Card,
  Container,
  Divider,
  Grid,
  Group,
  List,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from '@mantine/core';
import { FeaturePreview, HeroPhone } from '../components/AppPreview';
import {
  DownloadButton,
  EditionInformation,
  Icon,
  PricingCards,
  SectionHeading,
  StatusBadge,
} from '../components/WarungUI';
import {
  appDefinition,
  formatRupiah,
  homeFeatures,
  moreFeatures,
  offlineEditionNote,
} from '../data/content';

const saleExample = [
  { name: 'Nasi ayam · porsi biasa', quantity: 2, price: 15000 },
  { name: 'Nasi ayam · setengah porsi', quantity: 1, price: 10000 },
  { name: 'Es teh', quantity: 3, price: 4000 },
];
const saleTotal = saleExample.reduce((total, item) => total + item.quantity * item.price, 0);

const featureIcons = ['i-wallet', 'i-receipt', 'i-coin', 'i-chart'];
const problems = [
  'Transaksi sulit direkap ketika hanya mengandalkan ingatan atau catatan manual.',
  'Pembelian bahan dan biaya menjalankan warung sering tercecer di catatan yang berbeda.',
  'Piutang pelanggan dan utang modal kepada pemasok perlu dicatat secara terpisah.',
  'Ringkasan usaha dibutuhkan agar keputusan tidak hanya berdasarkan perkiraan.',
];
const steps = [
  {
    title: 'Unduh WarungKu',
    description:
      'Gabung Google Group tester untuk mendapatkan akses unduhan WarungKu. Aplikasi tidak memerlukan pembuatan akun.',
    icon: 'i-download',
  },
  {
    title: 'Siapkan daftar menu',
    description: 'Isi nama menu, satuan, dan harga untuk dipilih saat mencatat penjualan.',
    icon: 'i-store',
  },
  {
    title: 'Catat uang masuk & keluar',
    description:
      'Gunakan Kasir untuk penjualan dan Pengeluaran untuk pembelian bahan serta biaya menjalankan warung.',
    icon: 'i-receipt',
  },
  {
    title: 'Baca laporan & cadangkan',
    description:
      'Lihat ringkasan penjualan, simpan laporan ke Excel, lalu buat cadangan data melalui Pengaturan.',
    icon: 'i-chart',
  },
];
const privacy = [
  {
    icon: 'i-shield',
    title: 'Data tersimpan di HP',
    description: 'Catatan usaha utama tersimpan di HP Anda. Kami tidak menyimpan catatan tersebut.',
  },
  {
    icon: 'i-info',
    title: 'Catatan tidak bisa dibuka di website',
    description: 'Situs ini tidak menyediakan akses untuk membaca transaksi warung Anda dari jauh.',
  },
  {
    icon: 'i-wifioff',
    title: 'Pencatatan tanpa internet',
    description: 'Penjualan dan pencatatan keuangan utama dapat digunakan tanpa koneksi internet.',
  },
  {
    icon: 'i-refresh',
    title: 'Cadangan data melalui file',
    description: 'Cadangkan data ke file dan pulihkan melalui Pengaturan saat diperlukan.',
  },
];

export function HomePage() {
  return (
    <>
      <section className="hero">
        <Container size="lg">
          <Grid gap={{ base: 48, md: 64 }} align="center">
            <Grid.Col span={{ base: 12, md: 6 }}>
              <Stack gap={25} className="hero-copy">
                <Badge
                  variant="light"
                  radius="xl"
                  size="lg"
                  leftSection={<Icon name="i-store" size={15} />}
                  className="hero-badge"
                >
                  Teman usaha Anda
                </Badge>
                <Box>
                  <Text className="hero-tagline">Warung lebih tertata. Usaha lebih terpantau.</Text>
                  <Title order={1} className="hero-title">
                    Kelola warung jadi <span>lebih mudah.</span>
                  </Title>
                </Box>
                <Text className="hero-description">{appDefinition}</Text>
                <Group gap={12} className="hero-actions">
                  <DownloadButton size="lg" />
                  <Button
                    component={Link}
                    to="/fitur"
                    variant="outline"
                    size="lg"
                    rightSection={<IconArrowRight size={18} />}
                  >
                    Jelajahi Fitur
                  </Button>
                </Group>
                <Stack gap={11} mt={3}>
                  {[
                    { icon: 'i-store', label: 'Dirancang untuk warung dan usaha kecil' },
                    { icon: 'i-shield', label: 'Catatan usaha tersimpan di perangkat' },
                    {
                      icon: 'i-wallet',
                      label: 'Penjualan, pengeluaran, dan laporan dalam satu aplikasi',
                    },
                  ].map((point) => (
                    <Group gap={10} key={point.label} wrap="nowrap">
                      <Icon name={point.icon} size={18} />
                      <Text size="xs" fw={600} c="dimmed">
                        {point.label}
                      </Text>
                    </Group>
                  ))}
                </Stack>
              </Stack>
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 6 }}>
              <HeroPhone />
            </Grid.Col>
          </Grid>
        </Container>
      </section>

      <Box className="intro-strip">
        <Container size="lg">
          <Group justify="center" gap={35}>
            <Group gap={9}>
              <Icon name="i-receipt" size={19} />
              <Text size="xs" fw={600}>
                Transaksi lebih rapi
              </Text>
            </Group>
            <Group gap={9}>
              <Icon name="i-coin" size={19} />
              <Text size="xs" fw={600}>
                Pengeluaran tercatat
              </Text>
            </Group>
            <Group gap={9}>
              <Icon name="i-book" size={19} />
              <Text size="xs" fw={600}>
                Piutang & utang modal terpisah
              </Text>
            </Group>
          </Group>
        </Container>
      </Box>

      <section className="section section-white">
        <Container size="lg">
          <SectionHeading
            eyebrow="Sehari-hari di warung"
            title="Mengelola warung tidak harus merepotkan."
            description="Anda sudah tekun mencatat. Sekarang, saatnya memakai alat yang ikut membantu."
            centered
          />
          <Grid gap={{ base: 30, md: 58 }} align="center" mt={45}>
            <Grid.Col span={{ base: 12, md: 6 }}>
              <Paper className="manual-note" p="xl">
                <Group gap={9} mb="lg">
                  <IconBook size={20} />
                  <Text size="sm" fw={700}>
                    Catatan warung, hari ini…
                  </Text>
                </Group>
                <Text className="handwritten-note">
                  Bu Ratna beli menu 2, <span>belum bayar</span>
                  <br />
                  Utang modal ke pemasok: belum lunas
                  <br />
                  Beli bahan Rp75.000, lupa catat…
                  <br />
                  Jualan lumayan… berapa ya?
                  <br />
                  Plastik + gas = sudah berapa?
                </Text>
              </Paper>
              <Text size="xs" c="dimmed" ta="center" mt="lg">
                Catatan manual mudah hilang, sulit direkap.
              </Text>
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 6 }}>
              <Stack gap={23}>
                {problems.map((problem, index) => (
                  <Group align="flex-start" wrap="nowrap" gap={15} key={problem}>
                    <Text className="problem-number">0{index + 1}</Text>
                    <Text size="sm" lh={1.8}>
                      {problem}
                    </Text>
                  </Group>
                ))}
                <Group gap={8} mt={5}>
                  <ThemeIcon color="teal" variant="light" size={24} radius="xl">
                    <IconCheck size={15} />
                  </ThemeIcon>
                  <Text c="teal.9" size="sm" fw={700}>
                    Dengan WarungKu, semuanya tercatat rapi.
                  </Text>
                </Group>
              </Stack>
            </Grid.Col>
          </Grid>
        </Container>
      </section>

      <section className="section" id="fitur-unggulan">
        <Container size="lg">
          <Group justify="space-between" align="flex-end" gap="lg" mb={48}>
            <SectionHeading
              eyebrow="Fitur unggulan"
              title="Kebutuhan warung Anda, dalam satu aplikasi."
              description="Mengikuti alur kerja warung sehari-hari, supaya setiap pencatatan terasa sederhana."
            />
            <Anchor component={Link} to="/fitur" className="text-link">
              Semua fitur <IconArrowRight size={17} />
            </Anchor>
          </Group>
          <SimpleGrid cols={{ base: 1, md: 2 }} spacing="xl">
            {homeFeatures.map((feature, index) => (
              <Card key={feature.num} padding={0} className="home-feature-card" data-scroll-reveal>
                <Box className="feature-visual">
                  <FeaturePreview kind={feature.vg} />
                </Box>
                <Stack gap={15} p={{ base: 24, sm: 30 }}>
                  <Group justify="space-between">
                    <Group gap={11}>
                      <ThemeIcon size={38} radius="md" variant="light">
                        <Icon name={featureIcons[index]} size={21} />
                      </ThemeIcon>
                      <Text size="xs" fw={700} c="dimmed">
                        FITUR {feature.num}
                      </Text>
                    </Group>
                    <StatusBadge status={feature.status} />
                  </Group>
                  <Title order={3} className="feature-card-title">
                    {feature.title}
                  </Title>
                  <Text size="sm" c="dimmed" lh={1.85}>
                    {feature.desc}
                  </Text>
                  <Divider />
                  <Group gap={9} wrap="nowrap" align="flex-start">
                    <IconCheck size={19} className="check-icon" />
                    <Text size="xs" fw={600} lh={1.7}>
                      {feature.benefit}
                    </Text>
                  </Group>
                </Stack>
              </Card>
            ))}
          </SimpleGrid>
          <Paper
            withBorder
            radius="lg"
            p={{ base: 'lg', sm: 'xl' }}
            mt={32}
            className="more-features"
          >
            <Title order={3} size="h4" mb="xl">
              Dan masih ada yang lainnya.
            </Title>
            <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="xl">
              {moreFeatures.map((feature) => (
                <Group key={feature.name} gap={13} wrap="nowrap" align="flex-start">
                  <ThemeIcon variant="light" color="gray" radius="md" size={40}>
                    <Icon name={feature.icon} size={21} />
                  </ThemeIcon>
                  <Stack gap={7} flex={1}>
                    <Text size="sm" fw={700}>
                      {feature.name}
                    </Text>
                    <Text c="dimmed" size="xs" lh={1.7}>
                      {feature.desc}
                    </Text>
                    <Box>
                      <StatusBadge status={feature.status} />
                    </Box>
                  </Stack>
                </Group>
              ))}
            </SimpleGrid>
          </Paper>
        </Container>
      </section>

      <section className="section" aria-labelledby="sales-case-title">
        <Container size="lg">
          <Grid gap={{ base: 35, md: 68 }}>
            <Grid.Col span={{ base: 12, md: 5 }}>
              <Box>
                <Text className="section-kicker">Studi kasus penjualan</Text>
                <Title order={2} id="sales-case-title" mt="md">
                  Satu pesanan, beda porsi. Tetap mudah dicatat.
                </Title>
                <Text c="dimmed" size="sm" lh={1.85} mt="lg">
                  Tiga pelanggan memesan nasi ayam dan es teh. Salah satunya meminta setengah porsi.
                  Begini contoh mencatat pesanan tersebut melalui Kasir Warungku.
                </Text>
                <Stack gap="xl" mt="xl">
                  {[
                    {
                      title: 'Pilih menu dan jumlahnya',
                      description:
                        'Masukkan dua nasi ayam porsi biasa, satu setengah porsi, dan tiga es teh.',
                    },
                    {
                      title: 'Sesuaikan harga per item',
                      description:
                        'Isi harga setengah porsi menjadi Rp10.000 secara manual. Pilihan porsi tidak otomatis mengubah harga.',
                    },
                    {
                      title: 'Simpan dan periksa kembali',
                      description:
                        'Simpan transaksi dengan metode pembayaran yang dipilih. Buka Riwayat untuk melihat detailnya atau membagikan nota PNG.',
                    },
                  ].map((step, index) => (
                    <Group key={step.title} align="flex-start" wrap="nowrap" gap="md">
                      <ThemeIcon size={32} radius="xl" variant="light">
                        {index + 1}
                      </ThemeIcon>
                      <Box>
                        <Text fw={700} size="sm">
                          {step.title}
                        </Text>
                        <Text size="sm" c="dimmed" lh={1.8} mt={4}>
                          {step.description}
                        </Text>
                      </Box>
                    </Group>
                  ))}
                </Stack>
                <Button
                  component={Link}
                  to="/fitur"
                  variant="outline"
                  mt="xl"
                  rightSection={<IconArrowRight size={17} />}
                >
                  Lihat fitur kasir
                </Button>
              </Box>
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 7 }}>
              <Paper
                withBorder
                radius="lg"
                p={{ base: 24, sm: 40 }}
                bg="#fffaf0"
                data-scroll-reveal
              >
                <Group justify="space-between" gap="sm">
                  <Text className="section-kicker">Contoh transaksi</Text>
                  <Badge variant="light">Simulasi</Badge>
                </Group>
                <Title order={3} mt="lg">
                  Pesanan makan siang
                </Title>
                <Text size="sm" c="dimmed" mt={8}>
                  Pembayaran tunai · 3 pelanggan
                </Text>
                <Divider my="xl" />
                <Stack gap="xl">
                  {saleExample.map((item) => (
                    <Group key={item.name} justify="space-between" align="flex-start" wrap="nowrap">
                      <Box>
                        <Text fw={600} size="sm">
                          {item.name}
                        </Text>
                        <Text size="xs" c="dimmed" mt={5}>
                          {item.quantity} × {formatRupiah(item.price)}
                        </Text>
                      </Box>
                      <Text fw={700} size="sm" style={{ whiteSpace: 'nowrap' }}>
                        {formatRupiah(item.quantity * item.price)}
                      </Text>
                    </Group>
                  ))}
                </Stack>
                <Divider my="xl" variant="dashed" />
                <Group justify="space-between">
                  <Text fw={700}>Total penjualan</Text>
                  <Text fw={800} size="xl">
                    {formatRupiah(saleTotal)}
                  </Text>
                </Group>
                <Text size="xs" c="dimmed" lh={1.8} mt="xl">
                  Ilustrasi penggunaan dengan harga contoh. Sesuaikan menu, porsi, dan harga dengan
                  penjualan di warung Anda.
                </Text>
              </Paper>
            </Grid.Col>
          </Grid>
        </Container>
      </section>

      <section className="section section-alt">
        <Container size="lg">
          <SectionHeading
            eyebrow="Cara kerja"
            title="Mulai dari langkah kecil."
            description="Tidak perlu latar belakang teknologi. Ikuti alurnya, lalu lanjutkan hari Anda."
            centered
          />
          <SimpleGrid cols={{ base: 1, xs: 2, md: 4 }} spacing="xl" mt={48}>
            {steps.map((step, index) => (
              <Stack gap={17} key={step.title} className="step-card" data-scroll-reveal>
                <Group justify="space-between">
                  <ThemeIcon size={48} radius="md" variant="white">
                    <Icon name={step.icon} size={25} />
                  </ThemeIcon>
                  <Text className="step-number">0{index + 1}</Text>
                </Group>
                <Title order={3} size="h4">
                  {step.title}
                </Title>
                <Text size="sm" c="dimmed" lh={1.85}>
                  {step.description}
                </Text>
              </Stack>
            ))}
          </SimpleGrid>
        </Container>
      </section>

      <section className="section">
        <Container size="lg">
          <Grid gap={{ base: 40, md: 64 }} align="center">
            <Grid.Col span={{ base: 12, md: 7 }}>
              <SectionHeading
                eyebrow="Privasi & kendali"
                title="Data warung tetap milik Anda."
                description="WarungKu bekerja di perangkat Anda. Catatan usaha tetap berada dalam kendali Anda."
              />
              <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="xl" mt={34}>
                {privacy.map((point) => (
                  <Stack key={point.title} gap={9}>
                    <ThemeIcon variant="light" radius="md" size={35}>
                      <Icon name={point.icon} size={20} />
                    </ThemeIcon>
                    <Text fw={700} size="sm">
                      {point.title}
                    </Text>
                    <Text size="xs" c="dimmed" lh={1.85}>
                      {point.description}
                    </Text>
                    {point.icon === 'i-wifioff' && (
                      <Text size="xs" c="dimmed" lh={1.85}>
                        {offlineEditionNote}
                      </Text>
                    )}
                  </Stack>
                ))}
              </SimpleGrid>
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 5 }}>
              <Card className="privacy-card" p={{ base: 26, sm: 34 }}>
                <IconShieldCheck size={38} stroke={1.4} />
                <Title order={3} mt="xl" mb="lg">
                  Transparan sejak awal.
                </Title>
                <List spacing="lg" size="sm" icon={<IconCheck size={18} />}>
                  <List.Item>
                    Penjualan, pengeluaran, daftar menu, piutang pelanggan, dan utang modal
                    tersimpan di perangkat Anda.
                  </List.Item>
                  <List.Item>
                    File cadangan dan Excel disimpan atau dibagikan melalui pilihan Anda.
                  </List.Item>
                  <List.Item>
                    Informasi Wi-Fi pada struk hanya ditampilkan jika Anda mengaktifkan opsinya.
                  </List.Item>
                </List>
                <Button
                  component={Link}
                  to="/privasi"
                  variant="white"
                  mt={30}
                  rightSection={<IconArrowRight size={17} />}
                >
                  Baca Kebijakan Privasi
                </Button>
              </Card>
            </Grid.Col>
          </Grid>
        </Container>
      </section>

      <section className="section section-white">
        <Container size="lg">
          <SectionHeading
            eyebrow="Ketersediaan aplikasi"
            title="Catat usaha Anda, langsung dari perangkat."
            description="Kenali kemampuan aplikasi saat ini dan tempat mengunduhnya."
            centered
          />
          <Box mt={45}>
            <PricingCards />
            <EditionInformation />
          </Box>
          <Text ta="center" size="xs" c="dimmed" mt={23}>
            <Anchor component={Link} to="/harga" size="xs">
              Lihat informasi ketersediaan
            </Anchor>
          </Text>
        </Container>
      </section>

      <section className="final-section">
        <Container size="lg">
          <Paper className="final-cta" radius="xl" p={{ base: 30, sm: 58 }}>
            <Text className="section-kicker">Untuk warung Anda, setiap hari</Text>
            <Title order={2}>
              Warung lebih teratur.
              <br />
              Dagang lebih tenang.
            </Title>
            <Text mt="lg" mb={30}>
              Kenali fitur kasir, pencatatan keuangan, utang-piutang, dan laporan Warungku.
            </Text>
            <Group justify="center" gap={14}>
              <DownloadButton label="Gabung jadi tester" variant="white" size="lg" />
              <Button
                component={Link}
                to="/harga"
                variant="outline"
                color="white"
                size="lg"
                rightSection={<IconArrowRight size={18} />}
              >
                Lihat Selengkapnya
              </Button>
            </Group>
          </Paper>
        </Container>
      </section>
    </>
  );
}
