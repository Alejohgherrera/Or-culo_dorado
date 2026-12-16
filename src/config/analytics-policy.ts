import type { ConsentPreferences } from './consent.ts';

export type ConsentModeState = 'granted' | 'denied';

export interface GoogleConsentState {
  analytics_storage: ConsentModeState;
  ad_storage: ConsentModeState;
  ad_user_data: ConsentModeState;
  ad_personalization: ConsentModeState;
}

export interface ProviderConfiguration {
  testMode: boolean;
  productionMode: boolean;
  gtmConfigured: boolean;
  ga4Configured: boolean;
  metaConfigured: boolean;
}

export interface ProviderAccess {
  analytics: boolean;
  marketing: boolean;
  loadGtm: boolean;
}

export const mapGoogleConsent = (
  preferences: ConsentPreferences | null,
): GoogleConsentState => ({
  analytics_storage: preferences?.analytics === true ? 'granted' : 'denied',
  ad_storage: preferences?.marketing === true ? 'granted' : 'denied',
  ad_user_data: preferences?.marketing === true ? 'granted' : 'denied',
  ad_personalization: preferences?.marketing === true ? 'granted' : 'denied',
});

export const resolveProviderAccess = (
  preferences: ConsentPreferences | null,
  configuration: ProviderConfiguration,
): ProviderAccess => {
  const environmentAllowed = configuration.testMode || configuration.productionMode;
  const canUseContainer = environmentAllowed && configuration.gtmConfigured;
  const analytics = Boolean(
    canUseContainer && preferences?.analytics && configuration.ga4Configured,
  );
  const marketing = Boolean(
    canUseContainer && preferences?.marketing && configuration.metaConfigured,
  );

  return { analytics, marketing, loadGtm: analytics || marketing };
};

export const shouldInsertGtm = (alreadyInserted: boolean, access: ProviderAccess) =>
  !alreadyInserted && access.loadGtm;

// Campaign and ad-click identifiers that GA4 needs for attribution. Every other
// query parameter is dropped from page_location because it could carry
// personal data (for example ?email=...).
export const ATTRIBUTION_PARAMETERS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'utm_id',
  'utm_source_platform',
  'utm_creative_format',
  'utm_marketing_tactic',
  'gclid',
  'gclsrc',
  'gbraid',
  'wbraid',
  'dclid',
  'fbclid',
  'msclkid',
  'ttclid',
] as const;

const MAX_ATTRIBUTION_VALUE_LENGTH = 300;
const EMAIL_PATTERN = /[^\s@]+@[^\s@]+/;
// International phone format (+ followed by 8-15 digits, optional separators).
// Plain digit strings are kept because campaign IDs are often numeric.
const INTERNATIONAL_PHONE_PATTERN = /^\+[\d\s().-]{8,}$/;

const looksPersonal = (value: string) => {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > MAX_ATTRIBUTION_VALUE_LENGTH) return true;
  if (EMAIL_PATTERN.test(trimmed)) return true;
  if (INTERNATIONAL_PHONE_PATTERN.test(trimmed)) {
    const digits = trimmed.replace(/\D/g, '');
    if (digits.length >= 8 && digits.length <= 15) return true;
  }
  return false;
};

export const sanitizeAttributionSearch = (search: string | undefined) => {
  if (!search) return '';
  const source = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  const kept = new URLSearchParams();
  for (const name of ATTRIBUTION_PARAMETERS) {
    const value = source.get(name);
    if (value !== null && !looksPersonal(value)) kept.set(name, value);
  }
  const query = kept.toString();
  return query ? `?${query}` : '';
};

export const normalizePagePath = (pathname: string) => {
  const path = pathname.split(/[?#]/, 1)[0] || '/';
  return path.startsWith('/') ? path : `/${path}`;
};

export interface VirtualPageViewEvent {
  event: 'virtual_page_view';
  page_path: string;
  page_location: string;
  page_title: string;
  // Always present so GTM's data model does not keep a stale value.
  page_referrer: string | undefined;
}

export const createVirtualPageViewEvent = (
  pathname: string,
  search: string,
  pageTitle: string,
  canonicalOrigin: string,
  pageReferrer?: string,
): VirtualPageViewEvent => {
  const pagePath = normalizePagePath(pathname);
  const inlineQuery = pathname.includes('?')
    ? pathname.slice(pathname.indexOf('?')).split('#', 1)[0]
    : '';
  const origin = new URL(canonicalOrigin).origin;
  const query = sanitizeAttributionSearch(search || inlineQuery);

  return {
    event: 'virtual_page_view',
    page_path: pagePath,
    page_location: `${origin}${pagePath}${query}`,
    page_title: pageTitle,
    page_referrer: pageReferrer || undefined,
  };
};

export interface WhatsAppClickDetails {
  service: string;
  placement: string;
  packageName?: string;
  valueUsd?: number;
}

export interface WhatsAppClickEvent {
  event: 'whatsapp_click';
  service: string;
  placement: string;
  // Optional keys are always present (undefined when not applicable) so a
  // package click does not leak its values into later clicks via GTM's model.
  package_name: string | undefined;
  value: number | undefined;
  currency: 'USD' | undefined;
}

// Contact intent, not a purchase. Never includes the phone number, the
// WhatsApp URL or the prefilled message.
export const createWhatsAppClickEvent = ({
  service,
  placement,
  packageName,
  valueUsd,
}: WhatsAppClickDetails): WhatsAppClickEvent => {
  const hasValue = typeof valueUsd === 'number' && Number.isFinite(valueUsd) && valueUsd > 0;
  return {
    event: 'whatsapp_click',
    service,
    placement,
    package_name: packageName?.trim() || undefined,
    value: hasValue ? valueUsd : undefined,
    currency: hasValue ? 'USD' : undefined,
  };
};

// Reads the published package price (for example "US$25") so the event value
// always matches what the visitor sees.
export const parseUsdAmount = (label: string | undefined) => {
  const match = label?.match(/(\d+(?:[.,]\d{1,2})?)/);
  if (!match) return undefined;
  const amount = Number(match[1].replace(',', '.'));
  return Number.isFinite(amount) && amount > 0 ? amount : undefined;
};

export const shouldEmitForNavigation = (lastKey: string, nextKey: string) =>
  Boolean(nextKey) && lastKey !== nextKey;
