const analyticsConfig = {
  ga4Id: import.meta.env.VITE_GA4_ID?.trim() ?? '',
  gtmId: import.meta.env.VITE_GTM_ID?.trim() ?? '',
  metaPixelId: import.meta.env.VITE_META_PIXEL_ID?.trim() ?? '',
};

let initialized = false;

const injectScript = (id: string, src: string, async = true) => {
  if (document.getElementById(id)) return;
  const script = document.createElement('script');
  script.id = id;
  script.src = src;
  script.async = async;
  document.head.appendChild(script);
};

export const initializeAnalytics = () => {
  if (initialized) return;
  initialized = true;

  const { ga4Id, gtmId, metaPixelId } = analyticsConfig;

  if (/^G-[A-Z0-9]+$/i.test(ga4Id)) {
    window.dataLayer = window.dataLayer ?? [];
    window.gtag = function () {
      window.dataLayer?.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', ga4Id, { send_page_view: false });
    injectScript('ga4-script', `https://www.googletagmanager.com/gtag/js?id=${ga4Id}`);
  }

  if (/^GTM-[A-Z0-9]+$/i.test(gtmId)) {
    window.dataLayer = window.dataLayer ?? [];
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    injectScript('gtm-script', `https://www.googletagmanager.com/gtm.js?id=${gtmId}`);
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
  const { ga4Id, gtmId, metaPixelId } = analyticsConfig;
  const pageData = {
    page_path: pathname,
    page_location: window.location.href,
    page_title: document.title,
  };

  if (/^G-[A-Z0-9]+$/i.test(ga4Id) && !/^GTM-[A-Z0-9]+$/i.test(gtmId)) {
    window.gtag?.('event', 'page_view', pageData);
  }

  if (/^GTM-[A-Z0-9]+$/i.test(gtmId)) {
    window.dataLayer?.push({ event: 'virtual_page_view', ...pageData });
  }

  if (/^\d+$/.test(metaPixelId)) {
    window.fbq?.('track', 'PageView');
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
