import type { ServiceKey } from '../i18n/types';

const analyticsConfig = {
  ga4Id: import.meta.env.VITE_GA4_ID?.trim() ?? '',
  metaPixelId: import.meta.env.VITE_META_PIXEL_ID?.trim() ?? '',
};

export type WhatsAppService =
  | 'amarres'
  | 'endulzamientos'
  | 'tarot'
  | 'limpiezas'
  | 'orientacion_espiritual'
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

const serviceAnalyticsNames: Record<ServiceKey, Exclude<WhatsAppService, 'general'>> = {
  love: 'amarres',
  sweetening: 'endulzamientos',
  tarot: 'tarot',
  cleansing: 'limpiezas',
  spiritual: 'orientacion_espiritual',
};

export const getWhatsAppService = (service: ServiceKey): Exclude<WhatsAppService, 'general'> =>
  serviceAnalyticsNames[service];

let initialized = false;

const getGtmId = () =>
  typeof document === 'undefined'
    ? ''
    : document.getElementById('gtm-bootstrap')?.getAttribute('data-container-id')?.trim() ?? '';

const hasGtm = () => /^GTM-[A-Z0-9]+$/i.test(getGtmId());

const injectScript = (id: string, src: string, async = true) => {
  if (typeof document === 'undefined' || document.getElementById(id)) return;
  const script = document.createElement('script');
  script.id = id;
  script.src = src;
  script.async = async;
  document.head.appendChild(script);
};

export const initializeAnalytics = () => {
  if (typeof window === 'undefined' || initialized) return;
  initialized = true;

  const { ga4Id, metaPixelId } = analyticsConfig;

  if (/^G-[A-Z0-9]+$/i.test(ga4Id) && !hasGtm()) {
    window.dataLayer = window.dataLayer ?? [];
    window.gtag = function () {
      window.dataLayer?.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', ga4Id, { send_page_view: false });
    injectScript('ga4-script', `https://www.googletagmanager.com/gtag/js?id=${ga4Id}`);
  }

  if (/^\d+$/.test(metaPixelId)) {
    const fbq: MetaPixelFunction = (...args) => {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue?.push(args);
    };
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.queue = [];
    window.fbq = fbq;
    window._fbq = fbq;
    injectScript(
      'meta-pixel-script',
      'https://connect.facebook.net/en_US/fbevents.js',
    );
    window.fbq('init', metaPixelId);
  }
};

export const trackPageView = (pathname: string) => {
  if (typeof window === 'undefined') return;
  const { ga4Id, metaPixelId } = analyticsConfig;
  const pageData = {
    page_path: pathname,
    page_location: window.location.href,
    page_title: document.title,
  };

  if (hasGtm()) {
    window.dataLayer = window.dataLayer ?? [];
    window.dataLayer?.push({ event: 'virtual_page_view', ...pageData });
  } else if (/^G-[A-Z0-9]+$/i.test(ga4Id)) {
    window.gtag?.('event', 'page_view', pageData);
  }

  if (/^\d+$/.test(metaPixelId)) {
    window.fbq?.('track', 'PageView');
  }
};

export interface WhatsAppConversionPayload {
  service: WhatsAppService;
  placement: WhatsAppPlacement;
  packageId?: 'basic' | 'complete' | 'deep';
  packageName?: string;
  priceUsd?: number;
}

export const trackWhatsAppClick = (
  payload: WhatsAppConversionPayload,
  link: HTMLAnchorElement,
) => {
  try {
    if (typeof window === 'undefined') return;
    const { ga4Id, metaPixelId } = analyticsConfig;
    const eventParams: Record<string, string | number> = {
      event_category: 'whatsapp',
      service: payload.service,
      placement: payload.placement,
      page_path: window.location.pathname,
      page_title: document.title,
      link_url: link.href,
      link_text: link.textContent?.trim() ?? '',
    };

    if (payload.packageId) eventParams.tarot_package = payload.packageId;
    if (payload.packageName) eventParams.package_name = payload.packageName;
    if (payload.priceUsd !== undefined) {
      eventParams.value = payload.priceUsd;
      eventParams.currency = 'USD';
    }

    if (hasGtm()) {
      window.dataLayer = window.dataLayer ?? [];
      window.dataLayer.push({ event: 'whatsapp_click', ...eventParams });
    } else if (/^G-[A-Z0-9]+$/i.test(ga4Id)) {
      window.gtag?.('event', 'whatsapp_click', eventParams);
    }

    if (/^\d+$/.test(metaPixelId)) {
      window.fbq?.('track', 'Contact', {
        content_category: payload.service,
        ...(payload.priceUsd !== undefined ? { value: payload.priceUsd, currency: 'USD' } : {}),
      });
    }
  } catch {
    // Never block WhatsApp navigation if analytics fails.
  }
};

interface MetaPixelFunction {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[][];
  push?: MetaPixelFunction;
  loaded?: boolean;
  version?: string;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: MetaPixelFunction;
    _fbq?: MetaPixelFunction;
  }
}
