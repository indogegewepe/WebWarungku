import { useEffect } from 'react';
import { IconArrowUpRight, IconShieldCheck } from '@tabler/icons-react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  Anchor,
  AppShell,
  Box,
  Burger,
  Button,
  Container,
  Divider,
  Group,
  SimpleGrid,
  Stack,
  Text,
  Transition,
} from '@mantine/core';
import { useDisclosure, useHotkeys, useReducedMotion } from '@mantine/hooks';
import { appDefinition, siteConfig } from '../data/content';
import { Seo } from './Seo';
import { useScrollReveal } from './useScrollReveal';
import { DownloadButton } from './WarungUI';

const navigation = [
  { path: '/', label: 'Beranda' },
  { path: '/fitur', label: 'Fitur' },
  { path: '/harga', label: 'Ketersediaan' },
  { path: '/panduan', label: 'Pertanyaan umum & Panduan' },
];
export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Anchor
      component={NavLink}
      to="/"
      className={`brand${footer ? ' footer-brand' : ''}`}
      underline="never"
      aria-label="WarungKu, kembali ke beranda"
    >
      <img src="/logo_round.png" alt="" width={40} height={40} className="brand-logo" />
      <Text component="span" className="brand-name">
        Warung<span>Ku</span>
        <span className="brand-dot">.</span>
      </Text>
    </Anchor>
  );
}

function SiteFooter() {
  return (
    <Box component="footer" className="site-footer">
      <Container size="lg">
        <SimpleGrid cols={{ base: 1, xs: 2, md: 4 }} spacing={{ base: 32, md: 46 }}>
          <Stack gap={17}>
            <Brand footer />
            <Text size="sm" className="footer-copy">
              {appDefinition}
            </Text>
            <Text size="xs" className="footer-copy">
              Dikembangkan oleh{' '}
              <Anchor
                href={siteConfig.developerUrl}
                target="_blank"
                rel="noopener noreferrer"
                underline="hover"
              >
                {siteConfig.developerName || 'tim independen untuk pelaku usaha mikro Indonesia'}
              </Anchor>
              .
            </Text>
          </Stack>
          <Stack gap={14}>
            <Text fw={700} size="sm">
              Jelajahi
            </Text>
            {navigation.map((item) => (
              <Anchor
                key={item.path}
                component={NavLink}
                to={item.path}
                className="footer-link"
                underline="hover"
              >
                {item.label}
              </Anchor>
            ))}
          </Stack>
          <Stack gap={14}>
            <Text fw={700} size="sm">
              Dukungan
            </Text>
            <Anchor component={NavLink} to="/panduan" className="footer-link">
              Panduan penggunaan
            </Anchor>
            <Anchor component={NavLink} to="/fitur" className="footer-link">
              Status fitur
            </Anchor>
            <Anchor component={NavLink} to="/privasi" className="footer-link">
              Kebijakan Privasi
            </Anchor>
            <Anchor component={NavLink} to="/syarat" className="footer-link">
              Syarat & Ketentuan
            </Anchor>
          </Stack>
          <Stack gap={14}>
            <Text fw={700} size="sm">
              Mari terhubung
            </Text>
            <Stack gap={4}>
              <Text size="sm" className="footer-copy">
                Bantuan & dukungan
              </Text>
              <Anchor
                href={`tel:${siteConfig.supportPhone.replace(/[^+\d]/g, '')}`}
                className="footer-link"
              >
                {siteConfig.supportPhone}
              </Anchor>
            </Stack>
            {siteConfig.contactEmail ? (
              <Anchor href={`mailto:${siteConfig.contactEmail}`} className="footer-link">
                {siteConfig.contactEmail}
              </Anchor>
            ) : (
              <Text size="sm" className="footer-copy">
                Kontak bantuan sedang disiapkan.
              </Text>
            )}
            <Button
              component={NavLink}
              to="/panduan"
              variant="subtle"
              color="gray"
              justify="space-between"
              px={0}
              rightSection={<IconArrowUpRight size={18} />}
            >
              Kunjungi pusat panduan
            </Button>
          </Stack>
        </SimpleGrid>
        <Divider my={32} color="#e7ded1" />
        <Group justify="space-between" gap="md">
          <Text size="xs" className="footer-copy">
            © {new Date().getFullYear()} WarungKu. Seluruh hak cipta.
          </Text>
          <Group gap={7}>
            <IconShieldCheck size={15} />
            <Text size="xs" className="footer-copy">
              Catatan usaha tersimpan di perangkat Anda.
            </Text>
          </Group>
        </Group>
      </Container>
    </Box>
  );
}

export function SiteLayout() {
  const [opened, { toggle, close }] = useDisclosure(false);
  const { pathname } = useLocation();
  const reducedMotion = useReducedMotion();
  useScrollReveal(pathname);
  useHotkeys([['Escape', close]]);
  useEffect(() => {
    close();
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname, close]);
  const links = navigation.map((item) => (
    <NavLink
      key={item.path}
      to={item.path}
      end={item.path === '/'}
      onClick={close}
      className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
    >
      {item.label}
    </NavLink>
  ));
  return (
    <AppShell header={{ height: 78 }} padding={0}>
      <Seo />
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        Lewati ke konten utama
      </a>
      <AppShell.Header className="site-header">
        <Container size="lg" h="100%">
          <Group h="100%" justify="space-between" gap="sm">
            <Brand />
            <Group component="nav" aria-label="Navigasi utama" gap={6} visibleFrom="md">
              {links}
            </Group>
            <Box visibleFrom="md">
              <DownloadButton label="Gabung tester" size="sm" />
            </Box>
            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="md"
              size="sm"
              aria-label={opened ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={opened}
              aria-controls="mobile-navigation"
            />
          </Group>
        </Container>
        <Transition
          mounted={opened}
          transition="slide-down"
          duration={reducedMotion ? 0 : 400}
          timingFunction="ease"
        >
          {(styles) => (
            <Box
              id="mobile-navigation"
              component="nav"
              aria-label="Navigasi seluler"
              hiddenFrom="md"
              className="mobile-navigation"
              style={styles}
              inert={!opened}
              aria-hidden={!opened}
            >
              <Container size="lg">
                <Stack gap={5}>
                  {links}
                  <Box mt="sm">
                    <DownloadButton fullWidth label="Gabung tester" />
                  </Box>
                </Stack>
              </Container>
            </Box>
          )}
        </Transition>
      </AppShell.Header>
      <AppShell.Main id="main" tabIndex={-1} className="site-main">
        <Outlet />
        <SiteFooter />
      </AppShell.Main>
    </AppShell>
  );
}
