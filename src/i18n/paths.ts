import type { Language, PageKey } from './types';

export const routes: Record<PageKey, Record<Language, string>> = {
  home: { es: '/es/', en: '/en/' },
  about: { es: '/es/nosotros', en: '/en/about' },
  services: { es: '/es/servicios', en: '/en/services' },
  faq: { es: '/es/preguntas-frecuentes', en: '/en/faq' },
  contact: { es: '/es/contacto', en: '/en/contact' },
  privacy: { es: '/es/privacidad', en: '/en/privacy' },
};

const normalizePath = (pathname: string) => pathname.replace(/\/+$/, '') || '/';

export const getPageKey = (pathname: string): PageKey => {
  return (
    (Object.entries(routes).find(([, paths]) =>
      Object.values(paths).some((path) => normalizePath(path) === normalizePath(pathname)),
    )?.[0] as PageKey | undefined) ?? 'home'
  );
};
