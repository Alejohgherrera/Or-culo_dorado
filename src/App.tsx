import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import AboutPage from './pages/AboutPage';
import AnalyticsToolPage from './pages/AnalyticsToolPage';
import ContactPage from './pages/ContactPage';
import FaqPage from './pages/FaqPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import PrivacyPage from './pages/PrivacyPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import { routes, serviceRoutes, unlistedRoutes } from './i18n/paths';
import type { ServiceKey } from './i18n/types';

const serviceKeys = Object.keys(serviceRoutes) as ServiceKey[];
const legacyEnglishRoutes: Record<string, string> = {
  '/en': routes.home,
  '/en/about': routes.about,
  '/en/services': routes.services,
  '/en/faq': routes.faq,
  '/en/contact': routes.contact,
  '/en/privacy': routes.privacy,
  '/en/love-rituals': serviceRoutes.love,
  '/en/sweetening-rituals': serviceRoutes.sweetening,
  '/en/tarot': serviceRoutes.tarot,
  '/en/spiritual-cleansing': serviceRoutes.cleansing,
  '/en/services/spiritual-readings': serviceRoutes.spiritual,
  '/en/services/traditional-love-rituals': serviceRoutes.love,
  '/en/services/traditional-sweetening-rituals': serviceRoutes.sweetening,
  '/en/services/tarot-readings': serviceRoutes.tarot,
  '/en/services/energy-cleansing': serviceRoutes.cleansing,
  '/en/services/spiritual-harmony': serviceRoutes.cleansing,
  '/en/services/spiritual-cleansings': serviceRoutes.cleansing,
};

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to={routes.home} replace />} />
        <Route path="/es" element={<Navigate to={routes.home} replace />} />
        <Route path={routes.home} element={<HomePage />} />
        <Route path={routes.about} element={<AboutPage />} />
        <Route path={routes.services} element={<ServicesPage />} />
        {serviceKeys.map((serviceKey) => (
          <Route
            element={<ServiceDetailPage serviceKey={serviceKey} />}
            key={serviceKey}
            path={serviceRoutes[serviceKey]}
          />
        ))}
        <Route path={routes.faq} element={<FaqPage />} />
        <Route path={routes.contact} element={<ContactPage />} />
        <Route path={routes.privacy} element={<PrivacyPage />} />
        <Route path={unlistedRoutes.analyticsTool} element={<AnalyticsToolPage />} />

        {/* Legacy unprefixed redirects */}
        <Route path="/nosotros" element={<Navigate to={routes.about} replace />} />
        <Route path="/servicios" element={<Navigate to={routes.services} replace />} />
        <Route path="/preguntas-frecuentes" element={<Navigate to={routes.faq} replace />} />
        <Route path="/contacto" element={<Navigate to={routes.contact} replace />} />
        <Route path="/privacidad" element={<Navigate to={routes.privacy} replace />} />

        {/* Migrated old service URLs -> canonical routes */}
        <Route
          path="/es/servicios/rituales-tradicionales-del-amor"
          element={<Navigate to={serviceRoutes.love} replace />}
        />
        <Route
          path="/es/servicios/endulzamientos-tradicionales"
          element={<Navigate to={serviceRoutes.sweetening} replace />}
        />
        <Route
          path="/es/servicios/lecturas-de-tarot"
          element={<Navigate to={serviceRoutes.tarot} replace />}
        />
        <Route
          path="/es/servicios/limpiezas-energeticas"
          element={<Navigate to={serviceRoutes.cleansing} replace />}
        />
        <Route
          path="/es/servicios/armonizacion-espiritual"
          element={<Navigate to={serviceRoutes.cleansing} replace />}
        />
        <Route
          path="/es/servicios/despojos"
          element={<Navigate to={serviceRoutes.cleansing} replace />}
        />

        {Object.entries(legacyEnglishRoutes).map(([path, destination]) => (
          <Route
            element={<Navigate to={destination} replace />}
            key={path}
            path={path}
          />
        ))}

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
