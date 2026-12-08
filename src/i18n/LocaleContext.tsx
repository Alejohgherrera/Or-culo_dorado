import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import en from './en';
import es from './es';
import { getPageKey, getServiceKey, routes, serviceRoutes } from './paths';
import type { Language, ServiceKey, Translation } from './types';

interface LocaleContextValue {
  language: Language;
  t: Translation;
  switchLanguage: (language: Language) => void;
  pathFor: (page: keyof typeof routes) => string;
  pathForService: (service: ServiceKey) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const language: Language = location.pathname === '/en' || location.pathname.startsWith('/en/')
    ? 'en'
    : 'es';

  const value = useMemo<LocaleContextValue>(
    () => ({
      language,
      t: language === 'en' ? en : es,
      pathFor: (page) => routes[page][language],
      pathForService: (service) => serviceRoutes[service][language],
      switchLanguage: (nextLanguage) => {
        const serviceKey = getServiceKey(location.pathname);
        navigate(
          serviceKey
            ? serviceRoutes[serviceKey][nextLanguage]
            : routes[getPageKey(location.pathname)][nextLanguage],
        );
      },
    }),
    [language, location.pathname, navigate],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error('useLocale must be used within LocaleProvider');
  return context;
}
