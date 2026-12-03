import { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import MainLayout from './components/MainLayout';
import Home from './pages/Home';
import CookieConsent from './components/CookieConsent';
import ErrorBoundary from './components/ErrorBoundary';
import { services } from './data/services';
import { REGIONAL_SLUGS } from './data/regionalNav';
import {
  ServiceRoute,
  RegionalRoute,
  Galerie,
  AdminGallery,
  Impressum,
  Datenschutz,
  NotFound,
} from './routes';

function App() {
  return (
    <HelmetProvider>
      <ErrorBoundary>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Home />} />
              {services.map((service) => (
                <Route
                  key={service.slug}
                  path={service.slug}
                  element={<ServiceRoute slug={service.slug} />}
                />
              ))}
              {REGIONAL_SLUGS.map((slug) => (
                <Route
                  key={slug}
                  path={slug}
                  element={<RegionalRoute slug={slug} />}
                />
              ))}
              <Route path="galerie" element={<Galerie />} />
              <Route path="admin" element={<AdminGallery />} />
              <Route path="impressum" element={<Impressum />} />
              <Route path="datenschutz" element={<Datenschutz />} />
              <Route path="datenschutzerklaerung" element={<Navigate to="/datenschutz" replace />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </ErrorBoundary>
      <CookieConsent />
    </HelmetProvider>
  );
}

export default App;
