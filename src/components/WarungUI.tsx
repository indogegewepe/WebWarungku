import {
  IconArrowRight,
  IconBook,
  IconBrandGooglePlay,
  IconBuildingStore,
  IconChartBar,
  IconCheck,
  IconCoin,
  IconDeviceMobile,
  IconDownload,
  IconFileText,
  IconInfoCircle,
  IconPackage,
  IconPhoto,
  IconPlus,
  IconReceipt2,
  IconRefresh,
  IconShieldCheck,
  IconWallet,
  IconWifi,
  IconWifiOff,
  IconX,
} from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import {
  Accordion,
  Badge,
  Box,
  Button,
  Card,
  Divider,
  Group,
  List,
  Modal,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import {
  coreFeatureSummary,
  editionInformation,
  faqSupplements,
  faqs,
  offlineEditionNote,
  siteConfig,
} from '../data/content';

const icons = {
  'i-arrow': IconArrowRight,
  'i-book': IconBook,
  'i-box': IconPackage,
  'i-chart': IconChartBar,
  'i-check': IconCheck,
  'i-coin': IconCoin,
  'i-download': IconDownload,
  'i-info': IconInfoCircle,
  'i-plus': IconPlus,
  'i-receipt': IconReceipt2,
  'i-refresh': IconRefresh,
  'i-shield': IconShieldCheck,
  'i-store': IconBuildingStore,
  'i-wallet': IconWallet,
  'i-wifioff': IconWifiOff,
  'i-wifi': IconWifi,
  'i-menu': IconFileText,
  'i-x': IconX,
  photo: IconPhoto,
  document: IconFileText,
  phone: IconDeviceMobile,
};

export function Icon({ name, size = 22 }: { name: string; size?: number }) {
  const Component = icons[name as keyof typeof icons] ?? IconPackage;
  return <Component size={size} stroke={1.7} aria-hidden="true" />;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  page = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
  page?: boolean;
}) {
  return (
    <Stack gap={14} className={`section-heading${centered ? ' centered' : ''}`}>
      <Text className="section-kicker">{eyebrow}</Text>
      <Title order={page ? 1 : 2} className={page ? 'page-title' : 'section-title'}>
        {title}
      </Title>
      {description && <Text className="section-description">{description}</Text>}
    </Stack>
  );
}

export function DownloadButton({
  label = 'Unduh Warungku',
  variant = 'filled',
  size = 'md',
  fullWidth = false,
}: {
  label?: string;
  variant?: 'filled' | 'light' | 'outline' | 'white';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}) {
  const [opened, { open, close }] = useDisclosure(false);
  const props = { variant, size, fullWidth, leftSection: <IconBrandGooglePlay size={19} /> };
  if (siteConfig.playStoreUrl) {
    return (
      <Button
        component="a"
        href={siteConfig.playStoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      >
        {label}
      </Button>
    );
  }
  return (
    <>
      <Button onClick={open} {...props}>
        {label}
      </Button>
      <Modal
        opened={opened}
        onClose={close}
        centered
        title="Tautan unduhan belum tersedia"
        transitionProps={{ duration: 0 }}
      >
        <Stack gap="lg">
          <ThemeIcon size={54} radius="xl" variant="light">
            <IconBrandGooglePlay size={27} />
          </ThemeIcon>
          <Text>
            Tautan unduhan Google Play belum tersedia. Tautannya akan ditambahkan setelah tempat
            mengunduh aplikasi resmi ditentukan.
          </Text>
          <Button
            component={Link}
            to="/panduan"
            variant="light"
            onClick={close}
            rightSection={<IconArrowRight size={18} />}
          >
            Lihat panduan penggunaan
          </Button>
        </Stack>
      </Modal>
    </>
  );
}

export function StatusBadge({ status }: { status: 'tersedia' | 'kembang' }) {
  return (
    <Badge
      variant="light"
      color={status === 'tersedia' ? 'teal' : 'warung'}
      size="sm"
      className="status-badge"
    >
      {status === 'tersedia' ? 'Tersedia' : 'Dalam pengembangan'}
    </Badge>
  );
}

export function MediaPlaceholder({
  label,
  description = 'Gambar akan ditambahkan nanti',
  height = 230,
}: {
  label: string;
  description?: string;
  height?: number;
}) {
  return (
    <Box className="media-placeholder" mih={height} role="img" aria-label={label}>
      <ThemeIcon size={54} radius="xl" color="gray" variant="light">
        <IconPhoto size={26} />
      </ThemeIcon>
      <Text fw={700} size="sm">
        {label}
      </Text>
      <Text size="xs" c="dimmed" ta="center">
        {description}
      </Text>
    </Box>
  );
}

export function FaqAccordion({ items = faqs }: { items?: { q: string; a: string }[] }) {
  return (
    <Accordion variant="separated" radius="md" className="faq-accordion">
      {items.map((item, index) => (
        <Accordion.Item value={`faq-${index}`} key={item.q} data-scroll-reveal>
          <Accordion.Control>{item.q}</Accordion.Control>
          <Accordion.Panel>
            <Text size="sm" lh={1.85} c="dimmed">
              {item.a}
            </Text>
            {faqSupplements[item.q] && (
              <Text size="sm" lh={1.85} c="dimmed" mt="sm">
                {faqSupplements[item.q]}
              </Text>
            )}
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}

export function EditionInformation() {
  return (
    <Box component="section" aria-labelledby="edition-information-title" mt="xl">
      <Title order={3} id="edition-information-title">
        {editionInformation.title}
      </Title>
      <Text size="sm" c="dimmed" lh={1.8} mt="sm">
        {editionInformation.availability}
      </Text>
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg" mt="lg">
        {editionInformation.editions.map((edition) => (
          <Box key={edition.name}>
            <Text fw={700} size="sm">
              {edition.name}
            </Text>
            <Text size="sm" c="dimmed" lh={1.8} mt={6}>
              {edition.description}
            </Text>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  );
}

export function PricingCards({ onPricingPage = false }: { onPricingPage?: boolean }) {
  return (
    <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="xl" className="pricing-grid">
      <Card className="price-card" padding="xl" data-scroll-reveal>
        <Stack gap="lg" h="100%">
          <Group justify="space-between">
            <ThemeIcon size={44} variant="light" color="gray" radius="md">
              <IconBuildingStore size={24} />
            </ThemeIcon>
            <Badge variant="light" color="gray">
              Tersedia saat ini
            </Badge>
          </Group>
          <Box>
            <Title order={3}>Catatan usaha di HP</Title>
            <Text c="dimmed" size="sm" mt={9}>
              Kelola catatan usaha langsung di perangkat Anda.
            </Text>
          </Box>
          <Box>
            <Text className="price-amount">Tanpa internet</Text>
            <Text c="dimmed" size="xs" mt={4}>
              Pencatatan utama dapat digunakan tanpa internet.
            </Text>
            <Text c="dimmed" size="xs" mt="sm" lh={1.8}>
              {offlineEditionNote}
            </Text>
          </Box>
          <Divider />
          <List spacing="md" size="sm" icon={<IconCheck size={18} className="check-icon" />}>
            <List.Item>{coreFeatureSummary}</List.Item>
            <List.Item>Tanpa perlu membuat akun.</List.Item>
            <List.Item>
              Ringkasan harian dan bulanan. Laporan Excel untuk harian, mingguan, bulanan, dan
              tahunan.
            </List.Item>
            <List.Item>Buat file cadangan dan pulihkan data melalui Pengaturan.</List.Item>
          </List>
          <Box mt="auto" pt="md">
            <Button component={Link} to="/fitur" fullWidth variant="outline">
              Lihat fitur aplikasi
            </Button>
          </Box>
        </Stack>
      </Card>
      <Card className="price-card availability-card" padding="xl" data-scroll-reveal>
        <Stack gap="lg" h="100%">
          <Group justify="space-between">
            <ThemeIcon size={44} variant="light" radius="md">
              <IconShieldCheck size={24} />
            </ThemeIcon>
            <Badge variant="filled">Informasi unduhan</Badge>
          </Group>
          <Box>
            <Title order={3}>Unduhan resmi</Title>
            <Text c="dimmed" size="sm" mt={9}>
              Periksa ketersediaan tautan aplikasi sebelum mengunduh.
            </Text>
          </Box>
          <Box>
            <Text className="price-amount">
              {siteConfig.playStoreUrl ? 'Google Play' : 'Belum tersedia'}
            </Text>
            <Text c="dimmed" size="xs" mt={4}>
              {siteConfig.playStoreUrl
                ? 'Tautan unduhan resmi telah dicantumkan.'
                : 'Tautan unduhan resmi belum dicantumkan pada situs ini.'}
            </Text>
          </Box>
          <Divider />
          <List spacing="md" size="sm" icon={<IconCheck size={18} className="check-icon" />}>
            <List.Item>Website menyediakan informasi fitur dan panduan penggunaan.</List.Item>
            <List.Item>Pencatatan transaksi dilakukan di aplikasi Android.</List.Item>
            <List.Item>
              Informasi unduhan dan harga akan diumumkan melalui situs atau halaman resmi aplikasi.
            </List.Item>
          </List>
          <Box mt="auto" pt="md">
            {onPricingPage ? (
              <DownloadButton fullWidth label="Lihat di Google Play" />
            ) : (
              <Button
                component={Link}
                to="/harga"
                fullWidth
                rightSection={<IconArrowRight size={18} />}
              >
                Informasi ketersediaan
              </Button>
            )}
          </Box>
        </Stack>
      </Card>
    </SimpleGrid>
  );
}
