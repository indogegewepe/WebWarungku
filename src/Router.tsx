import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { SiteLayout } from './components/SiteLayout';
import {
  FeaturesPage,
  GuidesPage,
  NotFoundPage,
  PricingPage,
  PrivacyPage,
  TermsPage,
} from './pages/Details.pages';
import { HomePage } from './pages/Home.page';

function LegacyHashRedirect() {
  const navigate = useNavigate();

  useEffect(() => {
    const legacyPath = window.location.hash.match(/^#(\/[^?]*)/)?.[1];

    if (legacyPath) {
      window.history.replaceState({}, '', legacyPath);
      navigate(legacyPath, { replace: true });
    }
  }, [navigate]);

  return null;
}

export function Router() {
  return (
    <BrowserRouter>
      <LegacyHashRedirect />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="beranda" element={<Navigate to="/" replace />} />
          <Route path="fitur" element={<FeaturesPage />} />
          <Route path="harga" element={<PricingPage />} />
          <Route path="panduan" element={<GuidesPage />} />
          <Route path="privasi" element={<PrivacyPage />} />
          <Route path="syarat" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
