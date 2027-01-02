import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AppsPage } from './pages/AppsPage';
import { AppDetailPage } from './pages/AppDetailPage';
import { AccessPage } from './pages/AccessPage';
import { TechStackPage } from './pages/TechStackPage';
import { DesignSystemPage } from './pages/DesignSystemPage';
import { ProfilePage } from './pages/ProfilePage';
import { LicenseCheckPage } from './pages/LicenseCheckPage';
import { PrivacyPolicyPage, TermsPage } from './pages/PolicyPages';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

export function AppRoutes() {
  return (
    <Layout>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/apps" element={<AppsPage />} />
        <Route path="/apps/:slug" element={<AppDetailPage />} />
        <Route path="/apps/:slug/privacy" element={<PrivacyPolicyPage />} />
        <Route path="/apps/:slug/terms" element={<TermsPage />} />
        <Route path="/access" element={<AccessPage />} />
        <Route path="/stack" element={<TechStackPage />} />
        <Route path="/design" element={<DesignSystemPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/license-check" element={<LicenseCheckPage />} />
        <Route path="/privacy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        {/* 기존 /docs 경로는 Apps 통합 페이지로 안전하게 리디렉션 */}
        <Route path="/docs" element={<Navigate to="/apps#guides" replace />} />
        <Route path="/docs/:slug" element={<Navigate to="/apps#guides" replace />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ErrorBoundary>
  );
}
