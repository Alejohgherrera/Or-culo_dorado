import { isMarketingAvailable } from './analytics-config.ts';
import { mapGoogleConsent } from './analytics-policy.ts';

export interface ConsentPreferences {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
}

export const CONSENT_STORAGE_KEY = 'el-oraculo-consent-preferences-v1';

let activePreferences: ConsentPreferences | null = null;
let consentBootstrapped = false;

// Marketing can only be granted when the environment has a Meta Pixel managed
// by GTM. Otherwise the category is hidden and treated as denied everywhere,
// so the Google advertising signals can never be granted by a stale value.
const normalizePreferences = (
  preferences: ConsentPreferences | null,
): ConsentPreferences | null =>
  preferences
    ? {
      necessary: true,
      analytics: preferences.analytics === true,
      marketing: preferences.marketing === true && isMarketingAvailable(),
    }
    : null;

const preferencesEqual = (
  first: ConsentPreferences | null,
  second: ConsentPreferences | null,
) =>
  first === second || Boolean(
    first && second &&
    first.analytics === second.analytics &&
    first.marketing === second.marketing,
  );

const ensureConsentQueue = () => {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = window.gtag ?? function () {
    window.dataLayer?.push(arguments);
  };
};

const publishConsentState = (preferences: ConsentPreferences | null) => {
  if (typeof window === 'undefined') return;
  ensureConsentQueue();
  window.gtag?.('consent', 'update', mapGoogleConsent(preferences));
  const state = {
    oraculo_analytics_consent: preferences?.analytics === true,
    oraculo_meta_marketing_consent: preferences?.marketing === true,
  };
  window.dataLayer?.push(
    window.__ORACULO_GTM_REQUESTED__
      ? { event: 'oraculo_consent_update', ...state }
      : state,
  );
};

const discardQueuedMeasurements = (
  previous: ConsentPreferences | null,
  next: ConsentPreferences | null,
) => {
  if (typeof window === 'undefined' || window.__ORACULO_GTM_LOADED__) return;

  const revokeAnalytics = previous?.analytics === true && next?.analytics !== true;
  const revokeMarketing = previous?.marketing === true && next?.marketing !== true;
  if (!revokeAnalytics && !revokeMarketing) return;

  const eventsToDiscard = new Set(['oraculo_analytics_config']);
  if (revokeAnalytics) {
    eventsToDiscard.add('virtual_page_view');
    eventsToDiscard.add('whatsapp_click');
  }
  if (revokeMarketing) eventsToDiscard.add('meta_page_view');

  const queue = window.dataLayer;
  if (!queue) return;
  for (let index = queue.length - 1; index >= 0; index -= 1) {
    const entry = queue[index];
    if (
      entry && typeof entry === 'object' && 'event' in entry &&
      typeof entry.event === 'string' && eventsToDiscard.has(entry.event)
    ) {
      queue.splice(index, 1);
    }
  }
};

export const readConsentPreferences = (): ConsentPreferences | null => {
  if (typeof window === 'undefined') return null;

  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;

    const value: unknown = JSON.parse(raw);
    if (
      !value ||
      typeof value !== 'object' ||
      !('necessary' in value) ||
      !('analytics' in value) ||
      !('marketing' in value)
    ) return null;

    const preferences = value as Record<string, unknown>;
    if (
      preferences.necessary !== true ||
      typeof preferences.analytics !== 'boolean' ||
      typeof preferences.marketing !== 'boolean'
    ) return null;

    return normalizePreferences({
      necessary: true,
      analytics: preferences.analytics,
      marketing: preferences.marketing,
    });
  } catch {
    return null;
  }
};

export const writeConsentPreferences = (preferences: ConsentPreferences): boolean => {
  if (typeof window === 'undefined') return false;

  try {
    const normalized = normalizePreferences(preferences);
    window.localStorage.setItem(
      CONSENT_STORAGE_KEY,
      JSON.stringify({
        necessary: true,
        analytics: normalized?.analytics === true,
        marketing: normalized?.marketing === true,
      }),
    );
    return true;
  } catch {
    return false;
  }
};

export const clearConsentPreferences = (): boolean => {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.removeItem(CONSENT_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
};

const isAnalyticsCookie = (name: string) =>
  name === '_ga' || name.startsWith('_ga_') || name === '_gid' || name.startsWith('_gat');

const isMarketingCookie = (name: string) =>
  name === '_fbp' || name === '_fbc' || name.startsWith('_gcl_');

export const clearRevokedOptionalCookies = (
  previous: ConsentPreferences | null,
  next: ConsentPreferences | null,
) => {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const revokeAnalytics = !next?.analytics && (previous?.analytics ?? true);
  const revokeMarketing = !next?.marketing && (previous?.marketing ?? true);
  if (!revokeAnalytics && !revokeMarketing) return;

  const names = document.cookie
    .split(';')
    .map((cookie) => cookie.slice(0, cookie.indexOf('=')).trim())
    .filter((name) => name && (
      (revokeAnalytics && isAnalyticsCookie(name)) ||
      (revokeMarketing && isMarketingCookie(name))
    ));

  const hostname = window.location.hostname;
  const domains: Array<string | null> = [null];
  const labels = hostname.split('.');
  if (labels.length > 1 && !/^\d+(\.\d+){3}$/.test(hostname)) {
    domains.push(hostname, `.${labels.slice(-2).join('.')}`);
  }

  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  for (const name of new Set(names)) {
    for (const domain of new Set(domains)) {
      const domainAttribute = domain ? `; Domain=${domain}` : '';
      document.cookie = `${name}=; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT; Path=/; SameSite=Lax${secure}${domainAttribute}`;
    }
  }
};

export const getCurrentConsentPreferences = () => activePreferences;

export const bootstrapConsentState = (): ConsentPreferences | null => {
  if (typeof window === 'undefined') return null;
  if (consentBootstrapped) return activePreferences;

  ensureConsentQueue();
  window.gtag?.('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });

  const stored = readConsentPreferences();
  activePreferences = stored;
  clearRevokedOptionalCookies(
    { necessary: true, analytics: true, marketing: true },
    stored,
  );
  publishConsentState(stored);
  consentBootstrapped = true;
  return stored;
};

export const updateConsentPreferences = (next: ConsentPreferences | null) => {
  if (typeof window === 'undefined') return;
  if (!consentBootstrapped) bootstrapConsentState();
  const normalizedNext = normalizePreferences(next);
  if (preferencesEqual(activePreferences, normalizedNext)) return;

  const previous = activePreferences;
  activePreferences = normalizedNext;

  // Queue the consent update before any subsequent app event can be pushed.
  // GTM consumes dataLayer entries in order; remote tags must still be configured
  // to honor these consent states.
  publishConsentState(activePreferences);
  discardQueuedMeasurements(previous, activePreferences);
  clearRevokedOptionalCookies(previous, activePreferences);

  if (previous?.marketing && !activePreferences?.marketing) {
    window.fbq?.('consent', 'revoke');
  }
};

export const subscribeToConsentStorage = (
  onChange: (preferences: ConsentPreferences | null) => void,
) => {
  if (typeof window === 'undefined') return () => undefined;

  const handleStorageChange = (event: StorageEvent) => {
    if (event.key !== CONSENT_STORAGE_KEY && event.key !== null) return;
    const next = readConsentPreferences();
    updateConsentPreferences(next);
    onChange(next);
  };

  window.addEventListener('storage', handleStorageChange);
  return () => window.removeEventListener('storage', handleStorageChange);
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    __ORACULO_GTM_REQUESTED__?: boolean;
    __ORACULO_GTM_LOADED__?: boolean;
  }
}
