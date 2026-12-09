import type { Language, PageKey, ServiceKey } from './types';

export const routes: Record<PageKey, Record<Language, string>> = {
  home: { es: '/es/', en: '/en/' },
  about: { es: '/es/nosotros', en: '/en/about' },
  services: { es: '/es/servicios', en: '/en/services' },
  faq: { es: '/es/preguntas-frecuentes', en: '/en/faq' },
  contact: { es: '/es/contacto', en: '/en/contact' },
  privacy: { es: '/es/privacidad', en: '/en/privacy' },
};

export const serviceRoutes: Record<ServiceKey, Record<Language, string>> = {
  spiritual: {
    es: '/es/servicios/lecturas-espirituales',
    en: '/en/services/spiritual-readings',
  },
  tarot: {
    es: '/es/servicios/lecturas-de-tarot',
    en: '/en/services/tarot-readings',
  },
  sweetening: {
    es: '/es/servicios/endulzamientos-tradicionales',
    en: '/en/services/traditional-sweetening-rituals',
  },
  love: {
    es: '/es/servicios/rituales-tradicionales-del-amor',
    en: '/en/services/traditional-love-rituals',
  },
  cleansing: {
    es: '/es/servicios/limpiezas-energeticas',
    en: '/en/services/energy-cleansing',
  },
  harmony: {
    es: '/es/servicios/armonizacion-espiritual',
    en: '/en/services/spiritual-harmony',
  },
  despojos: {
    es: '/es/servicios/despojos',
    en: '/en/services/spiritual-cleansings',
  },
};

const normalizePath = (pathname: string) => pathname.replace(/\/+$/, '') || '/';

export const getPageKey = (pathname: string): PageKey => {
  return (
    (Object.entries(routes).find(([, paths]) =>
      Object.values(paths).some((path) => normalizePath(path) === normalizePath(pathname)),
    )?.[0] as PageKey | undefined) ?? 'home'
  );
};

export const getServiceKey = (pathname: string): ServiceKey | undefined =>
  Object.entries(serviceRoutes).find(([, paths]) =>
    Object.values(paths).some((path) => normalizePath(path) === normalizePath(pathname)),
  )?.[0] as ServiceKey | undefined;
