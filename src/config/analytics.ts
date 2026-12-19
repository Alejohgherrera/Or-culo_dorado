import {
  getAnalyticsRuntimeConfig,
  isProductionHostname,
  isValidGa4Id,
  isValidGtmId,
  isValidMetaPixelId,
  type AnalyticsRuntimeConfig,
} from './analytics-config.ts';
import {
  getCurrentConsentPreferences,
  readConsentPreferences,
  updateConsentPreferences,
  type ConsentPreferences,
} from './consent.ts';
import { installGa4NetworkGuard } from './ga4-network-guard.ts';
import type { ServiceKey } from '../i18n/types.ts';
import {
  ATTRIBUTION_PARAMETERS,
  createVirtualPageViewEvent,
  createWhatsAppClickEvent,
  resolveProviderAccess,
  sanitizeAttributionSearch,
  shouldEmitForNavigation,
  shouldInsertGtm,
} from './analytics-policy.ts';
import {
  sanitizeReferrer,
  stripPersonalHash,
  stripPersonalSearch,
} from './url-privacy.ts';

export { getAnalyticsRuntimeConfig } from './analytics-config.ts';
export { parseUsdAmount } from './analytics-policy.ts';

export type WhatsAppService =
  | 'amarres'
  | 'endulzamientos'
  | 'tarot'
  | 'limpiezas'
  | 'orientacion_espiritual'
  | 'prosperidad'
  | 'general';

export type WhatsAppPlacement =
  | 'hero'
  | 'service_card'
  | 'home_closing'
  | 'tarot_draw'
  | 'tarot_package'
  | 'service_detail'
  | 'services_closing'
  | 'contact'
  | 'footer';

const CANONICAL_ORIGIN = 'https://eloraculodorado.com';
const GTM_SCRIPT_ID = 'oraculo-gtm-script';

// Campaign parameters of the landing URL, captured once per page load (memory
// only). If the visitor consents after navigating away from the landing page,
// the first page view still carries the campaign attribution.
const landingAttributionSearch =
  typeof window === 'undefined' ? '' : sanitizeAttributionSearch(window.location?.search);

// Runs before React mounts and before any tag can load. GA4 reads the address
// bar directly (for example to build view_search_results), so personal data has
// to leave the URL itself. Campaign and unrelated parameters are preserved.
export const removePersonalDataFromAddressBar = () => {
  if (typeof window === 'undefined') return;
  const { pathname, search, hash } = window.location;
  const cleanSearch = stripPersonalSearch(search, ATTRIBUTION_PARAMETERS);
  const cleanHash = stripPersonalHash(hash);
  if (cleanSearch === search && cleanHash === hash) return;
  window.history.replaceState(window.history.state, '', `${pathname}${cleanSearch}${cleanHash}`);
};

const getProviderAccess = (
  config = getAnalyticsRuntimeConfig(),
  preferences = getCurrentConsentPreferences(),
) => {
  const hostname = typeof window === 'undefined' ? '' : window.location.hostname;
  const testMode = config.environment === 'test' && !isProductionHostname(hostname);
  const productionMode = config.environment === 'production' && isProductionHostname(hostname);

  return resolveProviderAccess(preferences, {
    testMode,
    productionMode,
    gtmConfigured: isValidGtmId(config.gtmId),
    ga4Configured: isValidGa4Id(config.ga4MeasurementId),
    metaConfigured: isValidMetaPixelId(config.metaPixelId),
  });
};

const refreshConsentFromStorage = () => {
  const stored = readConsentPreferences();
  const active = getCurrentConsentPreferences();
  if (
    active?.analytics !== stored?.analytics ||
    active?.marketing !== stored?.marketing
  ) {
    updateConsentPreferences(stored);
  }
  return getCurrentConsentPreferences();
};

let gtmRequested = false;
let lastAnalyticsPageViewKey = '';
let lastMetaPageViewKey = '';
let lastConfigurationSignature = '';
let lastPageLocation = '';
let lastPageContext = '';

// Default URL for every GA4 event, including the automatic ones, which would
// otherwise report the full browser URL and referrer.
const publishPageContext = (pageLocation: string, pageReferrer: string | undefined) => {
  if (pageLocation === lastPageContext) return;
  lastPageContext = pageLocation;
  window.gtag?.('set', { page_location: pageLocation, page_referrer: pageReferrer ?? '' });
};

const buildPageView = (pathname: string, search: string) => {
  const isFirstPageView = !lastPageLocation;
  const attributionSearch =
    isFirstPageView && !sanitizeAttributionSearch(search) ? landingAttributionSearch : search;
  return createVirtualPageViewEvent(
    pathname,
    attributionSearch,
    document.title,
    CANONICAL_ORIGIN,
    lastPageLocation || sanitizeReferrer(document.referrer),
  );
};

const pushGtmConfiguration = (
  config: Required<AnalyticsRuntimeConfig>,
  access: ReturnType<typeof getProviderAccess>,
  preferences: ConsentPreferences,
) => {
  window.dataLayer = window.dataLayer ?? [];
  const signature = [
    config.gtmId,
    config.ga4MeasurementId,
    config.metaPixelId,
    access.analytics,
    access.marketing,
    preferences.analytics,
    preferences.marketing,
  ].join('|');
  if (signature === lastConfigurationSignature) return;
  lastConfigurationSignature = signature;
  window.dataLayer.push({
    event: 'oraculo_analytics_config',
    oraculo_test_mode: config.environment === 'test',
    oraculo_analytics_consent: preferences.analytics,
    oraculo_meta_marketing_consent: preferences.marketing,
    oraculo_ga4_provider_enabled: access.analytics,
    oraculo_meta_provider_enabled: access.marketing,
    ga4_measurement_id: access.analytics ? config.ga4MeasurementId : '',
    meta_pixel_id: access.marketing ? config.metaPixelId : '',
  });
};

// GTM is the only loader: GA4 and Meta Pixel are never injected directly.
const loadGtm = (
  config: Required<AnalyticsRuntimeConfig>,
  access: ReturnType<typeof getProviderAccess>,
) => {
  const existingScript = document.getElementById(GTM_SCRIPT_ID);
  if (!shouldInsertGtm(Boolean(existingScript) || gtmRequested, access)) {
    if (existingScript) gtmRequested = true;
    return Boolean(existingScript) || gtmRequested;
  }

  window.dataLayer = window.dataLayer ?? [];
  installGa4NetworkGuard(() => getCurrentConsentPreferences()?.analytics !== true);
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });

  const script = document.createElement('script');
  script.id = GTM_SCRIPT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(config.gtmId)}`;
  script.onload = () => {
    window.__ORACULO_GTM_LOADED__ = true;
  };
  gtmRequested = true;
  window.__ORACULO_GTM_REQUESTED__ = true;
  window.__ORACULO_GTM_LOADED__ = false;
  document.head.appendChild(script);
  return true;
};

export const initializeAnalytics = () => {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const preferences = refreshConsentFromStorage();
  if (!preferences) return;

  const config = getAnalyticsRuntimeConfig();
  const access = getProviderAccess(config, preferences);
  if (!access.loadGtm && !gtmRequested) return;

  if (access.analytics && !gtmRequested) {
    const { page_location, page_referrer } = buildPageView(
      window.location.pathname ?? '/',
      window.location.search,
    );
    publishPageContext(page_location, page_referrer);
  }
  pushGtmConfiguration(config, access, preferences);
  if (access.loadGtm) loadGtm(config, access);
};

export const trackPageView = (pathname: string, search: string, navigationKey: string) => {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const preferences = refreshConsentFromStorage();
  if (!preferences) return;

  const config = getAnalyticsRuntimeConfig();
  const access = getProviderAccess(config, preferences);
  if (!access.loadGtm || !gtmRequested) return;

  if (access.analytics && shouldEmitForNavigation(lastAnalyticsPageViewKey, navigationKey)) {
    lastAnalyticsPageViewKey = navigationKey;
    const pageView = buildPageView(pathname, search);
    publishPageContext(pageView.page_location, pageView.page_referrer);
    lastPageLocation = pageView.page_location;
    window.dataLayer?.push(pageView);
  }

  if (access.marketing && shouldEmitForNavigation(lastMetaPageViewKey, navigationKey)) {
    lastMetaPageViewKey = navigationKey;
    window.dataLayer?.push({ event: 'meta_page_view' });
  }
};

export interface WhatsAppConversionPayload {
  service: WhatsAppService;
  placement: WhatsAppPlacement;
  packageName?: string;
  priceUsd?: number;
}

const serviceAnalyticsNames: Record<ServiceKey, Exclude<WhatsAppService, 'general'>> = {
  love: 'amarres',
  sweetening: 'endulzamientos',
  tarot: 'tarot',
  cleansing: 'limpiezas',
  spiritual: 'orientacion_espiritual',
  prosperity: 'prosperidad',
};

export const getWhatsAppService = (service: ServiceKey): Exclude<WhatsAppService, 'general'> =>
  serviceAnalyticsNames[service];

// Records contact intent only. The link element is intentionally not read, so
// the phone number, WhatsApp URL and prefilled message never reach analytics.
export const trackWhatsAppClick = (payload: WhatsAppConversionPayload) => {
  try {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    const preferences = refreshConsentFromStorage();
    if (!preferences?.analytics || !gtmRequested) return;

    const access = getProviderAccess(getAnalyticsRuntimeConfig(), preferences);
    if (!access.analytics) return;

    window.dataLayer?.push(createWhatsAppClickEvent({
      service: payload.service,
      placement: payload.placement,
      packageName: payload.packageName,
      valueUsd: payload.priceUsd,
    }));
  } catch {
    // Never block WhatsApp navigation if analytics fails.
  }
};
