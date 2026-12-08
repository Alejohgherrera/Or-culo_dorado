import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import FaqPage from './pages/FaqPage';
import HomePage from './pages/HomePage';
import PrivacyPage from './pages/PrivacyPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import { routes, serviceRoutes } from './i18n/paths';
import type { ServiceKey } from './i18n/types';

const serviceKeys = Object.keys(serviceRoutes) as ServiceKey[];

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to={routes.home.es} replace />} />
        <Route path={routes.home.es} element={<HomePage />} />
        <Route path={routes.about.es} element={<AboutPage />} />
        <Route path={routes.services.es} element={<ServicesPage />} />
        {serviceKeys.map((serviceKey) => (
          <Route
            element={<ServiceDetailPage serviceKey={serviceKey} />}
            key={`es-${serviceKey}`}
            path={serviceRoutes[serviceKey].es}
          />
        ))}
        <Route path={routes.faq.es} element={<FaqPage />} />
        <Route path={routes.contact.es} element={<ContactPage />} />
        <Route path={routes.privacy.es} element={<PrivacyPage />} />
        <Route path="/nosotros" element={<Navigate to={routes.about.es} replace />} />
        <Route path="/servicios" element={<Navigate to={routes.services.es} replace />} />
        <Route path="/preguntas-frecuentes" element={<Navigate to={routes.faq.es} replace />} />
        <Route path="/contacto" element={<Navigate to={routes.contact.es} replace />} />
        <Route path="/en" element={<Navigate to={routes.home.en} replace />} />
        <Route path={routes.home.en} element={<HomePage />} />
        <Route path={routes.about.en} element={<AboutPage />} />
        <Route path={routes.services.en} element={<ServicesPage />} />
        {serviceKeys.map((serviceKey) => (
          <Route
            element={<ServiceDetailPage serviceKey={serviceKey} />}
            key={`en-${serviceKey}`}
            path={serviceRoutes[serviceKey].en}
          />
        ))}
        <Route path={routes.faq.en} element={<FaqPage />} />
        <Route path={routes.contact.en} element={<ContactPage />} />
        <Route path={routes.privacy.en} element={<PrivacyPage />} />
        <Route path="*" element={<Navigate to={routes.home.es} replace />} />
      </Route>
    </Routes>
  );
}
