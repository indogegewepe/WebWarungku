import { HashRouter, Route, Routes } from 'react-router-dom';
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

export function Router() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="beranda" element={<HomePage />} />
          <Route path="fitur" element={<FeaturesPage />} />
          <Route path="harga" element={<PricingPage />} />
          <Route path="panduan" element={<GuidesPage />} />
          <Route path="privasi" element={<PrivacyPage />} />
          <Route path="syarat" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
