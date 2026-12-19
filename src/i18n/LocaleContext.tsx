import { createContext, useContext, type ReactNode } from 'react';
import es from './es';
import { routes, serviceRoutes } from './paths';
import type { PageKey, ServiceKey, Translation } from './types';

interface LocaleContextValue {
  t: Translation;
  pathFor: (page: PageKey) => string;
  pathForService: (service: ServiceKey) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const value: LocaleContextValue = {
    t: es,
    pathFor: (page) => routes[page],
    pathForService: (service) => serviceRoutes[service],
  };

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error('useLocale must be used within LocaleProvider');
  return context;
}
