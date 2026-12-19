import {
  getAnalyticsRuntimeConfig,
  isMarketingAvailable,
  isValidGa4Id,
} from './analytics-config.ts';
import { mapGoogleConsent } from './analytics-policy.ts';

export interface ConsentPreferences {
  necessary: true;
  // Google Analytics only.
  analytics: boolean;
  // Meta Pixel only. It never grants anything to Google.
  marketing: boolean;
}

export const CONSENT_STORAGE_KEY = 'el-oraculo-consent-preferences-v1';

let activePreferences: ConsentPreferences | null = null;
let consentBootstrapped = false;

// Marketing can only be granted when the environment has a Meta Pixel managed
// by GTM. Otherwise the category is hidden and treated as denied everywhere, so
// a stale value can never enable Meta.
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

// Consent Mode alone does not silence GA4 once it is loaded: automatic events
// (scroll, user_engagement) continue as cookieless pings. Google's opt-out flag
// is read before every hit, so it stops them and can be lifted without a reload.
const setGa4Blocked = (blocked: boolean) => {
  const { ga4MeasurementId } = getAnalyticsRuntimeConfig();
  if (isValidGa4Id(ga4MeasurementId)) window[`ga-disable-${ga4MeasurementId}`] = blocked;
};

interface MetaPixel {
  (...args: unknown[]): void;
  // Added by fbevents.js once it has loaded. Until then calls wait in `queue`.
  callMethod?: unknown;
  queue?: unknown[];
}

// Pixels that may have received a revocation on this page. Once loaded, the
// library cannot be resumed cleanly: a revocation read from its queue stops it for
// good, and one received later keeps the events tracked meanwhile and sends them
// all on `grant`.
const revokedPixels = new WeakSet<MetaPixel>();

const isRevocation = (call: unknown) => {
  const entry = call as ArrayLike<unknown> | null;
  return String(entry?.[0]) === 'consent' && String(entry?.[1]) === 'revoke';
};

const pauseMetaPixel = (pixel: MetaPixel) => {
  revokedPixels.add(pixel);
  if (!pixel.callMethod && Array.isArray(pixel.queue)) {
    // fbevents.js will replay the queue in order, so a revocation added at the
    // end would arrive after the pending events. Drop them and revoke first.
    const setup = pixel.queue.filter(
      (call) => !/^(consent|track)/.test(String((call as ArrayLike<unknown>)?.[0])),
    );
    pixel.queue.splice(0, pixel.queue.length, ['consent', 'revoke'], ...setup);
    return;
  }
  pixel('consent', 'revoke');
};

// GTM creates `fbq` on its own schedule, possibly after a revocation. Watching
// the assignment pauses the Pixel before fbevents.js can load. The getter stays
// undefined because Meta's snippet does nothing when `fbq` already exists.
const watchMetaPixelCreation = () => {
  if (typeof window === 'undefined' || 'fbq' in window) return;
  Object.defineProperty(window, 'fbq', {
    configurable: true,
    enumerable: true,
    get: () => undefined,
    set: (pixel: MetaPixel | undefined) => {
      Object.defineProperty(window, 'fbq', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: pixel,
      });
      // The snippet adds the queue right after this assignment.
      queueMicrotask(() => {
        if (pixel && activePreferences?.marketing !== true) pauseMetaPixel(pixel);
      });
    },
  });
};

// Reloading starts Meta again from the saved choice, which is already granted.
const reloadPage = () => window.location.reload();

const resumeMetaPixel = (pixel: MetaPixel) => {
  if (!pixel.callMethod && Array.isArray(pixel.queue)) {
    // fbevents.js has not loaded yet. It would stop at the queued revocation and
    // never read a `grant` added after it, so the revocation is taken out instead.
    const kept = pixel.queue.filter((call) => !isRevocation(call));
    pixel.queue.splice(0, pixel.queue.length, ...kept);
    revokedPixels.delete(pixel);
    return;
  }
  if (revokedPixels.has(pixel)) {
    // Loaded and revoked: a `grant` would do nothing or would release the events
    // tracked while consent was withdrawn. The preference is saved before this
    // runs, so the reloaded page starts Meta normally.
    reloadPage();
    return;
  }
  pixel('consent', 'grant');
};

const applyMetaConsent = (
  previous: ConsentPreferences | null,
  next: ConsentPreferences | null,
) => {
  const wasGranted = previous?.marketing === true;
  const isGranted = next?.marketing === true;
  if (wasGranted === isGranted || !window.fbq) return;
  if (isGranted) resumeMetaPixel(window.fbq);
  else pauseMetaPixel(window.fbq);
};

const publishConsentState = (preferences: ConsentPreferences | null) => {
  if (typeof window === 'undefined') return;
  ensureConsentQueue();
  // Before the update, so GA4 cannot react to a revocation with a last hit.
  setGa4Blocked(preferences?.analytics !== true);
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

const isMetaCookie = (name: string) => name === '_fbp' || name === '_fbc';

// Google Ads has no consent category here, so its cookies are always removed,
// whatever the visitor chose for Meta.
const isGoogleAdsCookie = (name: string) =>
  name.startsWith('_gcl_') || name.startsWith('_gac_');

export const clearRevokedOptionalCookies = (
  previous: ConsentPreferences | null,
  next: ConsentPreferences | null,
) => {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const revokeAnalytics = !next?.analytics && (previous?.analytics ?? true);
  const revokeMarketing = !next?.marketing && (previous?.marketing ?? true);

  const names = document.cookie
    .split(';')
    .map((cookie) => cookie.slice(0, cookie.indexOf('=')).trim())
    .filter((name) => name && (
      isGoogleAdsCookie(name) ||
      (revokeAnalytics && isAnalyticsCookie(name)) ||
      (revokeMarketing && isMetaCookie(name))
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
  watchMetaPixelCreation();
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

  applyMetaConsent(previous, activePreferences);
  // Queue the consent update before any subsequent app event can be pushed.
  // GTM consumes dataLayer entries in order; remote tags must still be configured
  // to honor these consent states.
  publishConsentState(activePreferences);
  discardQueuedMeasurements(previous, activePreferences);
  clearRevokedOptionalCookies(previous, activePreferences);
};

export const subscribeToConsentStorage = (
  onChange: (preferences: ConsentPreferences | null) => void,
) => {
  if (typeof window === 'undefined') return () => undefined;

  const syncFromStorage = () => {
    const next = readConsentPreferences();
    updateConsentPreferences(next);
    onChange(next);
  };

  const handleStorageChange = (event: StorageEvent) => {
    if (event.key === CONSENT_STORAGE_KEY || event.key === null) syncFromStorage();
  };
  // A page restored from the back/forward cache missed any storage event.
  const handlePageShow = (event: PageTransitionEvent) => {
    if (event.persisted) syncFromStorage();
  };

  window.addEventListener('storage', handleStorageChange);
  window.addEventListener('pageshow', handlePageShow);
  return () => {
    window.removeEventListener('storage', handleStorageChange);
    window.removeEventListener('pageshow', handlePageShow);
  };
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: MetaPixel;
    __ORACULO_GTM_REQUESTED__?: boolean;
    __ORACULO_GTM_LOADED__?: boolean;
    [gaDisableFlag: `ga-disable-${string}`]: boolean | undefined;
  }
}
