import { Link } from 'react-router-dom';
import {
  Accordion,
  Alert,
  Anchor,
  Badge,
  Box,
  Button,
  Card,
  Container,
  Divider,
  Grid,
  Group,
  Image,
  List,
  Stack,
  Table,
  Text,
  ThemeIcon,
  Title,
} from '@mantine/core';
import {
  DownloadButton,
  EditionInformation,
  FaqAccordion,
  Icon,
  MediaPlaceholder,
  PricingCards,
  SectionHeading,
  StatusBadge,
} from '../components/WarungUI';
import {
  appDefinition,
  coreFeatureSummary,
  dashboardMetrics,
  features,
  featureSupplements,
  guideSupplements,
  guides,
  legalContent,
  siteConfig,
  offlineEditionNote,
} from '../data/content';
import classes from './Details.module.css';

export function FeaturesPage() {
  const visibleFeatures = features.filter((feature) => !feature.hidden);
  const scrollToFeature = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'auto', block: 'start' });
  };

  return (
    <>
      <section className="page-intro">
        <Container size="lg">
          <SectionHeading
            page
            eyebrow="Fitur WarungKu"
            title="Semua yang WarungKu tawarkan."
            description={appDefinition}
          />
          <Group gap="xs" component="nav" aria-label="Lompat ke fitur" mt="xl">
            {visibleFeatures.map((feature) => (
              <Button
                key={feature.id}
                size="xs"
                variant="outline"
                radius="xl"
                className={classes.featureLink}
                onClick={() => scrollToFeature(feature.id)}
              >
                {feature.name}
              </Button>
            ))}
          </Group>
        </Container>
      </section>

      <section className="section" style={{ paddingTop: 24 }}>
        <Container size="lg">
          <Stack gap="xl">
            {visibleFeatures.map((feature, index) => (
              <Card
                key={feature.id}
                component="article"
                id={feature.id}
                withBorder
                radius="lg"
                className={classes.featureCard}
                data-scroll-reveal
              >
                <Grid gap={{ base: 'xl', md: 48 }} align="center">
                  <Grid.Col span={{ base: 12, md: 7 }}>
                    <Stack gap="lg">
                      <Group justify="space-between" align="center">
                        <Group gap="sm">
                          <ThemeIcon variant="light" size={40} radius="md">
                            <Icon name={feature.icon} size={22} />
                          </ThemeIcon>
                          <Text className={classes.featureNumber}>
                            {String(index + 1).padStart(2, '0')}
                          </Text>
                        </Group>
                        <StatusBadge status={feature.status} />
                      </Group>
                      <Title order={2} className={classes.featureTitle}>
                        {feature.name}
                      </Title>
                      <Box>
                        <Text fw={700} size="sm" mb={8}>
                          Masalah yang diselesaikan
                        </Text>
                        <Text c="dimmed" lh={1.8}>
                          {feature.problem}
                        </Text>
                        {featureSupplements[feature.id] && (
                          <Text c="dimmed" lh={1.8} mt="sm">
                            {featureSupplements[feature.id]}
                          </Text>
                        )}
                      </Box>
                      {feature.id === 'f-dashboard' && (
                        <Box component="section" aria-label="Arti angka pada ringkasan penjualan">
                          <Text fw={700} size="sm" mb="md">
                            Arti angka pada ringkasan penjualan
                          </Text>
                          <Stack component="dl" gap="md" m={0}>
                            {dashboardMetrics.map((metric) => (
                              <Box key={metric.label}>
                                <Text component="dt" fw={600} size="sm">
                                  {metric.label}
                                </Text>
                                <Text
                                  component="dd"
                                  c="dimmed"
                                  size="sm"
                                  lh={1.8}
                                  m={0}
                                  style={{ whiteSpace: 'pre-line' }}
                                >
                                  {metric.description}
                                </Text>
                              </Box>
                            ))}
                          </Stack>
                        </Box>
                      )}
                      <Box>
                        <Text fw={700} size="sm" mb={8}>
                          {feature.status === 'kembang'
                            ? 'Kemampuan yang direncanakan'
                            : 'Cara penggunaan'}
                        </Text>
                        <List type="ordered" spacing="xs" className={classes.steps}>
                          {feature.steps.map((step) => (
                            <List.Item key={step}>{step}</List.Item>
                          ))}
                        </List>
                      </Box>
                      <Group mt="xs">
                        <DownloadButton variant="outline" size="sm" />
                      </Group>
                    </Stack>
                  </Grid.Col>
                  <Grid.Col span={{ base: 12, md: 5 }}>
                    {feature.image ? (
                      <Box className={classes.featureMedia}>
                        <Image
                          src={feature.image}
                          alt={`Tampilan ${feature.name}`}
                          width={feature.imageWidth}
                          height={feature.imageHeight}
                          style={{ aspectRatio: `${feature.imageWidth} / ${feature.imageHeight}` }}
                          className={classes.featureImage}
                          loading="lazy"
                        />
                      </Box>
                    ) : (
                      <MediaPlaceholder
                        label={`Pratinjau ${feature.name}`}
                        description="Fitur ini masih dalam pengembangan. Dukung terus pengembangan WarungKu agar fitur ini dapat segera tersedia."
                        height={320}
                      />
                    )}
                  </Grid.Col>
                </Grid>
              </Card>
            ))}
          </Stack>
        </Container>
      </section>
    </>
  );
}

function ComparisonValue({ text, available }: { text: string; available?: boolean }) {
  return (
    <Group gap={8} wrap="nowrap" align="flex-start">
      {available !== undefined && (
        <Box c={available ? 'green.8' : 'dimmed'} mt={2} className={classes.comparisonIcon}>
          <Icon name={available ? 'i-check' : 'i-x'} size={17} />
        </Box>
      )}
      <Text size="sm" lh={1.65}>
        {text}
      </Text>
    </Group>
  );
}

export function PricingPage() {
  const comparisonRows = [
    {
      label: 'Fitur inti',
      status: <ComparisonValue text={coreFeatureSummary} available />,
    },
    {
      label: 'Pencatatan tanpa internet',
      status: (
        <Stack gap="xs">
          <ComparisonValue
            text="Data tersimpan di HP Anda. Pencatatan dapat digunakan tanpa internet."
            available
          />
          <Text size="sm" c="dimmed" lh={1.8}>
            {offlineEditionNote}
          </Text>
        </Stack>
      ),
    },
    {
      label: 'Pembuatan akun',
      status: (
        <ComparisonValue text="Tidak perlu membuat akun untuk mencatat kegiatan warung. Login Google untuk menggunakan backup otomatis." />
      ),
    },
    {
      label: 'Cadangkan dan pulihkan data',
      status: (
        <ComparisonValue
          text="Tersedia melalui Pengaturan. Cukup login Google untuk backup otomatis. Backup manual juga tersedia. Pemulihan mengganti data saat ini dengan isi cadangan setelah Anda mengonfirmasi."
          available
        />
      ),
    },
    {
      label: 'Simpan laporan ke Excel',
      status: <ComparisonValue text="Harian, mingguan, bulanan, dan tahunan." available />,
    },
    {
      label: 'Tampilkan Wi-Fi di struk',
      status: (
        <ComparisonValue
          text="Nama Wi-Fi dan kata sandi dapat ditampilkan sesuai Pengaturan."
          available
        />
      ),
    },
    {
      label: 'Unduh di Google Play',
      status: (
        <ComparisonValue
          text={
            siteConfig.playStoreUrl
              ? 'WarungKu sudah rilis dan tersedia di Google Play.'
              : 'Tautan Google Play belum tersedia pada situs ini.'
          }
          available={Boolean(siteConfig.playStoreUrl)}
        />
      ),
    },
  ];

  return (
    <>
      <section className="page-intro">
        <Container size="lg">
          <SectionHeading
            page
            eyebrow="Ketersediaan aplikasi"
            title="Ketersediaan aplikasi dan harga."
            description="WarungKu sudah rilis di Google Play. Gunakan versi Gratis atau dukung pengembangan fitur melalui versi Pro."
          />
        </Container>
      </section>
      <section className="section" style={{ paddingTop: 24 }}>
        <Container size="lg">
          <PricingCards />
          <EditionInformation />
          <Box mt={64}>
            <Title order={2} size="h3" mb="lg">
              Kemampuan Warungku saat ini.
            </Title>
            <Card withBorder radius="lg" p={0}>
              <Table.ScrollContainer minWidth={560}>
                <Table verticalSpacing="lg" horizontalSpacing="lg" className={classes.comparison}>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th scope="col">Kemampuan</Table.Th>
                      <Table.Th scope="col">Status saat ini</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {comparisonRows.map((row) => (
                      <Table.Tr key={row.label}>
                        <Table.Th scope="row">
                          <Text size="sm" fw={600} lh={1.65}>
                            {row.label}
                          </Text>
                        </Table.Th>
                        <Table.Td>{row.status}</Table.Td>
                      </Table.Tr>
                    ))}
                  </Table.Tbody>
                </Table>
              </Table.ScrollContainer>
            </Card>
            <Text size="xs" c="dimmed" lh={1.8} mt="md">
              Versi Pro memiliki fitur yang sama dengan versi Gratis. Pembelian Pro mendukung
              pengembangan fitur WarungKu ke depannya.
            </Text>
          </Box>
          <Group justify="center" mt={48}>
            <DownloadButton />
            <Button component={Link} to="/panduan" variant="outline">
              Baca pertanyaan umum
            </Button>
          </Group>
        </Container>
      </section>
    </>
  );
}

export function GuidesPage() {
  return (
    <>
      <section className="page-intro">
        <Container size="lg">
          <SectionHeading
            page
            eyebrow="Panduan & Pertanyaan umum"
            title="Panduan penggunaan WarungKu."
            description="Pelajari ringkasan penjualan, kasir, pengeluaran, daftar menu, utang-piutang, laporan keuangan, riwayat transaksi, dan pengaturan data."
          />
        </Container>
      </section>
      <section className="section" style={{ paddingTop: 24 }}>
        <Container size="lg">
          <div className={classes.readingWidth}>
            <Group gap="md" mb="sm">
              <ThemeIcon size={42} radius="md" variant="light">
                <Icon name="i-book" size={24} />
              </ThemeIcon>
              <Title order={2} size="h3">
                Panduan penggunaan
              </Title>
            </Group>
            <Text c="dimmed" size="sm" mb="xl">
              Ketuk untuk membuka langkah-langkahnya. Mulai sedikit demi sedikit, sesuai kebutuhan
              warung Anda.
            </Text>
            <Accordion
              variant="separated"
              radius="md"
              defaultValue={guides.length > 0 ? 'guide-0' : undefined}
              classNames={{ item: classes.guideItem, control: classes.guideControl }}
            >
              {guides.map((guide, index) => (
                <Accordion.Item key={guide.title} value={`guide-${index}`} data-scroll-reveal>
                  <Accordion.Control>
                    <Group gap="sm" wrap="nowrap" justify="space-between" pr="xs">
                      <Group gap="sm" wrap="nowrap">
                        <Text size="xs" c="dimmed" className={classes.guideNumber}>
                          {String(index + 1).padStart(2, '0')}
                        </Text>
                        <Text fw={600} size="sm">
                          {guide.title}
                        </Text>
                      </Group>
                      <Badge color="green" variant="light" size="xs" className={classes.guideBadge}>
                        Tersedia
                      </Badge>
                    </Group>
                  </Accordion.Control>
                  <Accordion.Panel>
                    <List type="ordered" spacing="sm" className={classes.steps} mt="xs" mb="md">
                      {guide.steps.map((step) => (
                        <List.Item key={step}>{step}</List.Item>
                      ))}
                    </List>
                    {guideSupplements[guide.title] && (
                      <Text size="sm" c="dimmed" lh={1.8} mb="md">
                        {guideSupplements[guide.title]}
                      </Text>
                    )}
                    {guide.note && (
                      <Alert
                        color="warung"
                        variant="light"
                        radius="md"
                        icon={<Icon name="i-info" />}
                      >
                        {guide.note}
                      </Alert>
                    )}
                  </Accordion.Panel>
                </Accordion.Item>
              ))}
            </Accordion>

            <Box mt={64}>
              <Divider mb="xl" />
              <SectionHeading eyebrow="Pertanyaan umum" title="Pertanyaan yang sering diajukan." />
              <FaqAccordion />
            </Box>
          </div>
        </Container>
      </section>
    </>
  );
}

function LegalText({ text }: { text: string }) {
  const googlePolicy = 'Kebijakan Privasi Google (https://policies.google.com/privacy)';
  const googlePolicyIndex = text.indexOf(googlePolicy);

  if (googlePolicyIndex !== -1) {
    return (
      <>
        {text.slice(0, googlePolicyIndex)}
        <Anchor
          href="https://policies.google.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
          inherit
        >
          Kebijakan Privasi Google
        </Anchor>
        {text.slice(googlePolicyIndex + googlePolicy.length)}
      </>
    );
  }

  const contactEmail = siteConfig.contactEmail.trim();
  const emailIndex = contactEmail ? text.indexOf(contactEmail) : -1;

  if (emailIndex !== -1) {
    return (
      <>
        {text.slice(0, emailIndex)}
        <Anchor href={`mailto:${contactEmail}`} inherit>
          {contactEmail}
        </Anchor>
        {text.slice(emailIndex + contactEmail.length)}
      </>
    );
  }

  return text;
}

function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const document = legalContent[type];

  return (
    <>
      <section className="page-intro">
        <Container size="lg">
          <div className={classes.readingWidth}>
            <SectionHeading
              page
              eyebrow="Legal"
              title={document.title}
              description={document.description}
            />
          </div>
        </Container>
      </section>
      <section className="section" style={{ paddingTop: 24 }}>
        <Container size="lg">
          <Stack gap={36} className={classes.readingWidth}>
            {document.sections.map((section) => (
              <Box key={section.title} component="section">
                <Title order={2} size="h3" mb="md">
                  {section.title}
                </Title>
                <Stack gap="sm">
                  {section.paragraphs.slice(0, section.items ? 1 : undefined).map((paragraph) => (
                    <Text key={paragraph} c="dimmed" lh={1.9} className={classes.legalText}>
                      <LegalText text={paragraph} />
                    </Text>
                  ))}
                  {section.items && (
                    <List spacing="sm" className={classes.steps}>
                      {section.items.map((item) => (
                        <List.Item key={item}>{item}</List.Item>
                      ))}
                    </List>
                  )}
                  {section.items &&
                    section.paragraphs.slice(1).map((paragraph) => (
                      <Text key={paragraph} c="dimmed" lh={1.9} className={classes.legalText}>
                        <LegalText text={paragraph} />
                      </Text>
                    ))}
                </Stack>
              </Box>
            ))}
            <Divider />
            <Group justify="space-between" gap="md">
              <Anchor component={Link} to="/" size="sm" className="text-link">
                Kembali ke beranda
              </Anchor>
              <Anchor
                component={Link}
                to={type === 'privacy' ? '/syarat' : '/privasi'}
                size="sm"
                className="text-link"
              >
                {type === 'privacy' ? 'Syarat & Ketentuan' : 'Kebijakan Privasi'}
              </Anchor>
            </Group>
          </Stack>
        </Container>
      </section>
    </>
  );
}

export function PrivacyPage() {
  return <LegalPage type="privacy" />;
}

export function TermsPage() {
  return <LegalPage type="terms" />;
}

export function NotFoundPage() {
  return (
    <section className={classes.notFound}>
      <Container size="sm">
        <Stack align="center" gap="xl" ta="center">
          <Text className={classes.notFoundNumber} aria-hidden="true">
            404
          </Text>
          <SectionHeading
            page
            centered
            eyebrow="Halaman tidak ditemukan"
            title="Sepertinya salah jalan."
            description="Halaman yang Anda cari tidak ditemukan. Mari kembali ke beranda WarungKu."
          />
          <Button component={Link} to="/" size="md" leftSection={<Icon name="i-arrow" size={18} />}>
            Kembali ke beranda
          </Button>
        </Stack>
      </Container>
    </section>
  );
}
