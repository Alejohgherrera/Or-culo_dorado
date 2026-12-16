// Runtime destinations for analytics. GTM is the only tag manager: GA4 and any
// future Meta Pixel are configured inside the container, never loaded directly.

export const PRODUCTION_GTM_ID = 'GTM-5D328WQS';
export const PRODUCTION_GA4_ID = 'G-3C0CS42VSM';
// No Meta Pixel is configured in production. While this stays empty the
// Marketing category is hidden and the Google advertising signals stay denied.
export const PRODUCTION_META_PIXEL_ID = '';

export interface AnalyticsRuntimeConfig {
  environment?: string;
  gtmId?: string;
  ga4MeasurementId?: string;
  metaPixelId?: string;
}

interface TestEnvironmentValues {
  VITE_ANALYTICS_ENV?: string;
  VITE_TEST_GTM_ID?: string;
  VITE_TEST_GA4_MEASUREMENT_ID?: string;
  VITE_TEST_META_PIXEL_ID?: string;
}

const getTestEnvironmentValues = (): TestEnvironmentValues => {
  const metaEnv = (import.meta as ImportMeta & { env?: TestEnvironmentValues }).env;
  return metaEnv ?? {};
};

export const isProductionHostname = (hostname: string) =>
  hostname === 'eloraculodorado.com' || hostname.endsWith('.eloraculodorado.com');

export const isValidGtmId = (id: string) => /^GTM-[A-Z0-9]+$/i.test(id);
export const isValidGa4Id = (id: string) => /^G-[A-Z0-9]+$/i.test(id);
export const isValidMetaPixelId = (id: string) => /^\d+$/.test(id);

export const getAnalyticsRuntimeConfig = (): Required<AnalyticsRuntimeConfig> => {
  const hostname = typeof window === 'undefined' ? '' : window.location.hostname;

  // Production destinations are selected only on the canonical production host.
  // A runtime test config or build-time VITE_TEST_* value cannot override them.
  if (isProductionHostname(hostname)) {
    return {
      environment: 'production',
      gtmId: PRODUCTION_GTM_ID,
      ga4MeasurementId: PRODUCTION_GA4_ID,
      metaPixelId: PRODUCTION_META_PIXEL_ID,
    };
  }

  const external = typeof window === 'undefined'
    ? undefined
    : window.__ORACULO_ANALYTICS_CONFIG__;
  const environment = getTestEnvironmentValues();
  const requestedEnvironment =
    external?.environment?.trim() || environment.VITE_ANALYTICS_ENV?.trim() || '';

  // Only an explicit test environment may enable analytics away from production.
  if (requestedEnvironment !== 'test') {
    return { environment: 'disabled', gtmId: '', ga4MeasurementId: '', metaPixelId: '' };
  }

  const requestedGtmId = external?.gtmId?.trim() || environment.VITE_TEST_GTM_ID?.trim() || '';
  const requestedGa4Id =
    external?.ga4MeasurementId?.trim() ||
    environment.VITE_TEST_GA4_MEASUREMENT_ID?.trim() ||
    '';

  return {
    environment: 'test',
    // Production IDs are never accepted outside the production host.
    gtmId: requestedGtmId === PRODUCTION_GTM_ID ? '' : requestedGtmId,
    ga4MeasurementId: requestedGa4Id === PRODUCTION_GA4_ID ? '' : requestedGa4Id,
    metaPixelId:
      external?.metaPixelId?.trim() ||
      environment.VITE_TEST_META_PIXEL_ID?.trim() ||
      '',
  };
};

// Marketing consent is only offered when the current environment has a Meta
// Pixel to manage through GTM.
export const isMarketingAvailable = () =>
  isValidMetaPixelId(getAnalyticsRuntimeConfig().metaPixelId);

declare global {
  interface Window {
    __ORACULO_ANALYTICS_CONFIG__?: AnalyticsRuntimeConfig;
  }
}
