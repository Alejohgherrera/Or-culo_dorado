import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile, stat } from 'node:fs/promises';
import {
  createVirtualPageViewEvent,
  createWhatsAppClickEvent,
  mapGoogleConsent,
  parseUsdAmount,
  resolveProviderAccess,
  sanitizeAttributionSearch,
  shouldEmitForNavigation,
  shouldInsertGtm,
} from '../src/config/analytics-policy.ts';
import { isMarketingAvailable } from '../src/config/analytics-config.ts';
import {
  bootstrapConsentState,
  readConsentPreferences,
  subscribeToConsentStorage,
  updateConsentPreferences,
  writeConsentPreferences,
} from '../src/config/consent.ts';
import {
  getAnalyticsRuntimeConfig,
  initializeAnalytics,
  trackPageView,
  trackWhatsAppClick,
} from '../src/config/analytics.ts';

const allDenied = {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
};

const providerConfiguration = {
  testMode: true,
  productionMode: false,
  gtmConfigured: true,
  ga4Configured: true,
  metaConfigured: true,
};

const metaTestConfig = () => ({
  environment: 'test',
  gtmId: 'GTM-UNITTEST',
  ga4MeasurementId: 'G-LRE4TXEDJE',
  metaPixelId: '1234567890',
});

const preferences = (analytics, marketing) => ({
  necessary: true,
  analytics,
  marketing,
});

const makeWindow = (stored = null) => {
  const values = new Map();
  if (stored) values.set('el-oraculo-consent-preferences-v1', JSON.stringify(stored));
  const gtagCalls = [];
  const appendedScripts = [];
  const pixelCalls = [];
  const listeners = new Map();
  const fakeWindow = {
    localStorage: {
      getItem: (key) => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value),
      removeItem: (key) => values.delete(key),
    },
    dataLayer: [],
    gtag: (...args) => gtagCalls.push(args),
    fbq: (...args) => pixelCalls.push(args),
    location: { hostname: '127.0.0.1', protocol: 'http:', search: '', reload: () => { fakeWindow.reloads += 1; } },
    reloads: 0,
    history: { state: null },
    addEventListener: (name, callback) => listeners.set(name, callback),
    removeEventListener: (name) => listeners.delete(name),
  };
  const fakeDocument = {
    cookie: '',
    title: 'Test title',
    head: { appendChild: (script) => appendedScripts.push(script) },
    getElementById: (id) => appendedScripts.find((script) => script.id === id) ?? null,
    createElement: (tag) => ({ tagName: tag }),
  };
  return {
    fakeWindow,
    fakeDocument,
    gtagCalls,
    appendedScripts,
    pixelCalls,
    values,
    fireStorage: (key) => listeners.get('storage')?.({ key }),
    hasStorageListener: () => listeners.has('storage'),
  };
};

const initial = makeWindow();
globalThis.window = initial.fakeWindow;
globalThis.document = initial.fakeDocument;

test('1. Sin elección, Consent Mode inicia con los cuatro estados denegados y no inserta tags', () => {
  assert.equal(bootstrapConsentState(), null);
  assert.deepEqual(initial.gtagCalls[0], ['consent', 'default', allDenied]);
  assert.deepEqual(initial.gtagCalls[1], ['consent', 'update', allDenied]);
  assert.equal(initial.appendedScripts.length, 0);
});

test('2. Rechazo total mantiene todos los estados denegados y no habilita proveedores', () => {
  const rejected = preferences(false, false);
  assert.deepEqual(mapGoogleConsent(rejected), allDenied);
  assert.deepEqual(
    resolveProviderAccess(rejected, providerConfiguration),
    { analytics: false, marketing: false, loadGtm: false },
  );
});

test('3. Solo Analítica habilita GA4 y mantiene Meta y estados publicitarios bloqueados', () => {
  assert.deepEqual(mapGoogleConsent(preferences(true, false)), allDeniedWithAnalytics());
  assert.deepEqual(
    resolveProviderAccess(preferences(true, false), providerConfiguration),
    { analytics: true, marketing: false, loadGtm: true },
  );
});

test('4. Solo Marketing no concede ningún permiso a Google y no carga proveedores sin Pixel', () => {
  assert.deepEqual(mapGoogleConsent(preferences(false, true)), allDenied);
  assert.deepEqual(
    resolveProviderAccess(preferences(false, true), providerConfiguration),
    { analytics: false, marketing: true, loadGtm: true },
  );
  assert.deepEqual(
    resolveProviderAccess(preferences(false, true), {
      ...providerConfiguration,
      metaConfigured: false,
    }),
    { analytics: false, marketing: false, loadGtm: false },
  );
});

test('5. Ambas categorías permiten ambos proveedores y Google solo recibe analytics_storage', () => {
  assert.deepEqual(mapGoogleConsent(preferences(true, true)), allDeniedWithAnalytics());
  assert.deepEqual(
    resolveProviderAccess(preferences(true, true), providerConfiguration),
    { analytics: true, marketing: true, loadGtm: true },
  );
  assert.equal(
    resolveProviderAccess(preferences(true, true), { ...providerConfiguration, testMode: false }).loadGtm,
    false,
  );
});

test('6. Retirar Analítica bloquea GA4 y conserva únicamente el permiso Meta concedido', () => {
  assert.deepEqual(
    resolveProviderAccess(preferences(false, true), providerConfiguration),
    { analytics: false, marketing: true, loadGtm: true },
  );
});

test('7. Retirar Marketing bloquea Meta y conserva únicamente Analítica concedida', () => {
  assert.deepEqual(
    resolveProviderAccess(preferences(true, false), providerConfiguration),
    { analytics: true, marketing: false, loadGtm: true },
  );
});

test('8. Retirar ambas categorías bloquea proveedores aunque GTM ya exista', () => {
  const access = resolveProviderAccess(preferences(false, false), providerConfiguration);
  assert.deepEqual(access, { analytics: false, marketing: false, loadGtm: false });
  assert.equal(shouldInsertGtm(true, access), false);
});

test('9. Preferencias persistidas se leen y se mapean antes de iniciar una sesión de medición', async () => {
  const stored = preferences(true, false);
  assert.equal(writeConsentPreferences(stored), true);
  assert.deepEqual(readConsentPreferences(), stored);
  assert.deepEqual(mapGoogleConsent(readConsentPreferences()), allDeniedWithAnalytics());

  const reloaded = makeWindow(stored);
  globalThis.window = reloaded.fakeWindow;
  globalThis.document = reloaded.fakeDocument;
  const consentModule = await import('../src/config/consent.ts?stored-preference-reload');
  assert.deepEqual(consentModule.bootstrapConsentState(), stored);
  assert.deepEqual(reloaded.gtagCalls[0], ['consent', 'default', allDenied]);
  assert.deepEqual(reloaded.gtagCalls[1], [
    'consent',
    'update',
    allDeniedWithAnalytics(),
  ]);
  globalThis.window = initial.fakeWindow;
  globalThis.document = initial.fakeDocument;
});

test('10. Pageview SPA usa URL canónica, elimina parámetros no permitidos y el fragmento', () => {
  assert.deepEqual(
    createVirtualPageViewEvent('/es/servicios/?email=x#top', '', 'Servicios', 'https://eloraculodorado.com/'),
    {
      event: 'virtual_page_view',
      page_path: '/es/servicios/',
      page_location: 'https://eloraculodorado.com/es/servicios/',
      page_title: 'Servicios',
      page_referrer: undefined,
    },
  );
});

test('11. React.StrictMode no duplica una navegación con la misma clave', () => {
  let lastKey = '';
  let emitted = 0;
  for (const key of ['route-key-1', 'route-key-1']) {
    if (shouldEmitForNavigation(lastKey, key)) {
      lastKey = key;
      emitted += 1;
    }
  }
  assert.equal(emitted, 1);
});

test('12. El loader de GTM es idempotente', () => {
  const access = resolveProviderAccess(preferences(true, false), providerConfiguration);
  assert.equal(shouldInsertGtm(false, access), true);
  assert.equal(shouldInsertGtm(true, access), false);
});

test('13. Sin IDs de prueba externos, la configuración no habilita proveedores', () => {
  assert.deepEqual(getAnalyticsRuntimeConfig(), {
    environment: 'disabled',
    gtmId: '',
    ga4MeasurementId: '',
    metaPixelId: '',
  });
  assert.equal(
    resolveProviderAccess(preferences(true, true), {
      testMode: false,
      gtmConfigured: false,
      ga4Configured: false,
      metaConfigured: false,
    }).loadGtm,
    false,
  );
});

test('14. Sin elección no existe camino de carga de solicitudes opcionales', () => {
  assert.equal(
    resolveProviderAccess(null, providerConfiguration).loadGtm,
    false,
  );
  assert.equal(initial.appendedScripts.length, 0);
});

test('15. Después de revocar no se emite un evento WhatsApp desde el código', () => {
  initial.fakeWindow.localStorage.removeItem('el-oraculo-consent-preferences-v1');
  updateConsentPreferences(null);
  const before = initial.fakeWindow.dataLayer
    .filter((entry) => entry && typeof entry === 'object' && entry.event === 'whatsapp_click')
    .length;
  trackWhatsAppClick({ service: 'general', placement: 'footer' });
  const after = initial.fakeWindow.dataLayer
    .filter((entry) => entry && typeof entry === 'object' && entry.event === 'whatsapp_click')
    .length;
  assert.equal(after, before);
});

test('16. Cambios de consentimiento actualizan primero Google y revocan Pixel cuando corresponde', () => {
  initial.fakeWindow.__ORACULO_ANALYTICS_CONFIG__ = metaTestConfig();
  initial.fakeWindow.__ORACULO_GTM_REQUESTED__ = true;
  updateConsentPreferences(preferences(true, true));
  const beforeRevoke = initial.gtagCalls.length;
  updateConsentPreferences(preferences(true, false));
  assert.deepEqual(initial.gtagCalls.at(-1), [
    'consent',
    'update',
    allDeniedWithAnalytics(),
  ]);
  assert.ok(initial.gtagCalls.length > beforeRevoke);
  assert.deepEqual(initial.pixelCalls.at(-1), ['consent', 'revoke']);
  initial.fakeWindow.__ORACULO_ANALYTICS_CONFIG__ = undefined;
});

test('17. Configuración de prueba con solo contenedor y sin IDs de proveedores no carga GTM', () => {
  initial.fakeWindow.__ORACULO_GTM_REQUESTED__ = false;
  initial.fakeWindow.__ORACULO_ANALYTICS_CONFIG__ = {
    environment: 'test',
    gtmId: 'GTM-UNITTEST',
    ga4MeasurementId: '',
    metaPixelId: '',
  };
  updateConsentPreferences(preferences(true, true));
  initializeAnalytics();
  assert.equal(initial.appendedScripts.length, 0);
});

test('18. El evento WhatsApp sin paquete contiene servicio y ubicación, y reinicia los campos opcionales', () => {
  assert.deepEqual(
    createWhatsAppClickEvent({ service: 'tarot', placement: 'tarot_draw' }),
    {
      event: 'whatsapp_click',
      service: 'tarot',
      placement: 'tarot_draw',
      package_name: undefined,
      value: undefined,
      currency: undefined,
    },
  );
});

test('19. La revocación descarta eventos propios pendientes de la categoría retirada', () => {
  initial.fakeWindow.__ORACULO_ANALYTICS_CONFIG__ = metaTestConfig();
  initial.fakeWindow.dataLayer = [];
  initial.fakeWindow.__ORACULO_GTM_REQUESTED__ = true;
  updateConsentPreferences(preferences(true, true));
  initial.fakeWindow.dataLayer.push(
    { event: 'virtual_page_view' },
    { event: 'whatsapp_click' },
    { event: 'meta_page_view' },
    { event: 'oraculo_analytics_config' },
  );

  updateConsentPreferences(preferences(false, true));

  const events = initial.fakeWindow.dataLayer
    .filter((entry) => entry && typeof entry === 'object' && 'event' in entry)
    .map((entry) => entry.event);
  assert.equal(events.includes('virtual_page_view'), false);
  assert.equal(events.includes('whatsapp_click'), false);
  assert.equal(events.includes('meta_page_view'), true);
  const consentUpdates = initial.fakeWindow.dataLayer.filter(
    (entry) => entry?.event === 'oraculo_consent_update',
  );
  assert.deepEqual(consentUpdates.at(-1), {
    event: 'oraculo_consent_update',
    oraculo_analytics_consent: false,
    oraculo_meta_marketing_consent: true,
  });
  assert.equal(events.includes('oraculo_analytics_config'), false);
  initial.fakeWindow.__ORACULO_ANALYTICS_CONFIG__ = undefined;
});

test('20. El shim usa argumentos reales y encola default antes de update y del estado de aplicación', async () => {
  const fresh = makeWindow();
  fresh.fakeWindow.gtag = undefined;
  fresh.fakeWindow.dataLayer = [];
  globalThis.window = fresh.fakeWindow;
  globalThis.document = fresh.fakeDocument;

  const consentModule = await import('../src/config/consent.ts?official-gtag-shim');
  consentModule.bootstrapConsentState();

  const [defaultCommand, updateCommand, appState] = fresh.fakeWindow.dataLayer;
  assert.equal(Array.isArray(defaultCommand), false);
  assert.equal(Object.prototype.toString.call(defaultCommand), '[object Arguments]');
  assert.deepEqual(Array.from(defaultCommand), ['consent', 'default', allDenied]);
  assert.equal(Array.isArray(updateCommand), false);
  assert.equal(Object.prototype.toString.call(updateCommand), '[object Arguments]');
  assert.deepEqual(Array.from(updateCommand), ['consent', 'update', allDenied]);
  assert.deepEqual(appState, {
    oraculo_analytics_consent: false,
    oraculo_meta_marketing_consent: false,
  });

  consentModule.updateConsentPreferences(preferences(true, false));
  const updatedCommand = fresh.fakeWindow.dataLayer.at(-2);
  assert.deepEqual(Array.from(updatedCommand), [
    'consent',
    'update',
    allDeniedWithAnalytics(),
  ]);
  globalThis.window = initial.fakeWindow;
  globalThis.document = initial.fakeDocument;
});

test('21. Revocar categorías tras cargar proveedores bloquea nuevas emisiones propias', () => {
  initial.fakeWindow.dataLayer = [];
  const originalGtag = initial.fakeWindow.gtag;
  initial.fakeWindow.gtag = function (...args) {
    initial.gtagCalls.push(args);
    initial.fakeWindow.dataLayer.push(arguments);
  };
  initial.fakeWindow.localStorage.setItem(
    'el-oraculo-consent-preferences-v1',
    JSON.stringify(preferences(true, true)),
  );
  initial.fakeWindow.__ORACULO_ANALYTICS_CONFIG__ = {
    environment: 'test',
    gtmId: 'GTM-UNITTEST',
    ga4MeasurementId: 'G-LRE4TXEDJE',
    metaPixelId: '1234567890',
  };
  const persistAndApply = (value) => {
    initial.fakeWindow.localStorage.setItem(
      'el-oraculo-consent-preferences-v1',
      JSON.stringify(value),
    );
    updateConsentPreferences(value);
  };
  persistAndApply(preferences(true, true));
  initializeAnalytics();
  initial.fakeWindow.__ORACULO_GTM_LOADED__ = true;

  trackPageView('/es/', '', 'consent-revoke-start');
  assert.equal(initial.fakeWindow.dataLayer.filter((entry) => entry?.event === 'virtual_page_view').length, 1);
  assert.equal(initial.fakeWindow.dataLayer.filter((entry) => entry?.event === 'meta_page_view').length, 1);

  persistAndApply(preferences(false, true));
  const commandIndex = initial.gtagCalls.length - 1;
  assert.deepEqual(initial.gtagCalls[commandIndex], [
    'consent',
    'update',
    allDenied,
  ]);
  const revokeCommandPosition = initial.fakeWindow.dataLayer.findIndex(
    (entry) => Object.prototype.toString.call(entry) === '[object Arguments]' &&
      Array.from(entry)[0] === 'consent' && Array.from(entry)[1] === 'update' &&
      Array.from(entry)[2].analytics_storage === 'denied',
  );
  const revokeStatePosition = initial.fakeWindow.dataLayer.findIndex(
    (entry) => entry?.event === 'oraculo_consent_update' &&
      entry.oraculo_analytics_consent === false,
  );
  assert.ok(revokeCommandPosition >= 0 && revokeStatePosition > revokeCommandPosition);
  trackWhatsAppClick({ service: 'general', placement: 'footer' });
  trackPageView('/es/servicios/', '', 'consent-revoke-analytics');
  assert.equal(initial.fakeWindow.dataLayer.filter((entry) => entry?.event === 'virtual_page_view').length, 1);
  assert.equal(initial.fakeWindow.dataLayer.filter((entry) => entry?.event === 'whatsapp_click').length, 0);
  assert.equal(initial.fakeWindow.dataLayer.filter((entry) => entry?.event === 'meta_page_view').length, 2);

  persistAndApply(preferences(true, true));
  persistAndApply(preferences(true, false));
  const metaCount = initial.fakeWindow.dataLayer.filter((entry) => entry?.event === 'meta_page_view').length;
  trackPageView('/es/nosotros/', '', 'consent-revoke-marketing');
  assert.equal(initial.fakeWindow.dataLayer.filter((entry) => entry?.event === 'meta_page_view').length, metaCount);
  assert.deepEqual(initial.pixelCalls.at(-1), ['consent', 'revoke']);

  persistAndApply(preferences(false, false));
  persistAndApply(preferences(true, false));
  persistAndApply(preferences(true, true));
  assert.deepEqual(initial.gtagCalls.at(-1), [
    'consent',
    'update',
    allDeniedWithAnalytics(),
  ]);
  initial.fakeWindow.__ORACULO_GTM_LOADED__ = false;
  initial.fakeWindow.__ORACULO_ANALYTICS_CONFIG__ = undefined;
  initial.fakeWindow.gtag = originalGtag;
});

test('22. La suscripción de storage sincroniza cambios de otra pestaña y permite cancelar la escucha', () => {
  const synced = makeWindow(preferences(true, true));
  synced.fakeWindow.__ORACULO_ANALYTICS_CONFIG__ = metaTestConfig();
  globalThis.window = synced.fakeWindow;
  globalThis.document = synced.fakeDocument;
  const consentModulePromise = import('../src/config/consent.ts?cross-tab-sync');
  return consentModulePromise.then((consentModule) => {
    consentModule.bootstrapConsentState();
    const received = [];
    const unsubscribe = consentModule.subscribeToConsentStorage((value) => received.push(value));

    synced.fakeWindow.localStorage.setItem(
      'el-oraculo-consent-preferences-v1',
      JSON.stringify(preferences(false, true)),
    );
    synced.fireStorage('el-oraculo-consent-preferences-v1');
    assert.deepEqual(received, [preferences(false, true)]);
    assert.deepEqual(synced.gtagCalls.at(-1), [
      'consent',
      'update',
      allDenied,
    ]);

    synced.fakeWindow.localStorage.removeItem('el-oraculo-consent-preferences-v1');
    synced.fireStorage('unrelated-key');
    assert.equal(received.length, 1);
    synced.fireStorage(null);
    assert.deepEqual(received.at(-1), null);
    assert.equal(synced.hasStorageListener(), true);
    unsubscribe();
    assert.equal(synced.hasStorageListener(), false);
    globalThis.window = initial.fakeWindow;
    globalThis.document = initial.fakeDocument;
  });
});

test('23. Las navegaciones SPA deduplicadas generan un solo evento por clave autorizada', () => {
  initial.fakeWindow.__ORACULO_ANALYTICS_CONFIG__ = {
    environment: 'test',
    gtmId: 'GTM-UNITTEST',
    ga4MeasurementId: 'G-LRE4TXEDJE',
    metaPixelId: '',
  };
  initial.fakeWindow.localStorage.setItem(
    'el-oraculo-consent-preferences-v1',
    JSON.stringify(preferences(true, false)),
  );
  updateConsentPreferences(preferences(true, false));
  initializeAnalytics();
  initial.fakeWindow.dataLayer = [];
  trackPageView('/es/servicios/', '', 'services-route-key');
  trackPageView('/es/servicios/', '', 'services-route-key');
  assert.equal(initial.fakeWindow.dataLayer.filter((entry) => entry?.event === 'virtual_page_view').length, 1);
  assert.equal(initial.fakeWindow.dataLayer.filter((entry) => entry?.event === 'meta_page_view').length, 0);
  initial.fakeWindow.__ORACULO_GTM_LOADED__ = false;
  initial.fakeWindow.__ORACULO_ANALYTICS_CONFIG__ = undefined;
});

test('24. La entrada ejecuta bootstrap de consentimiento antes de montar React', async () => {
  const source = await readFile(new URL('../src/main.tsx', import.meta.url), 'utf8');
  const bootstrapCall = source.indexOf('bootstrapConsentState();');
  const rootMount = Math.min(
    ...['createRoot(rootElement).render(app);', 'hydrateRoot(rootElement, app);']
      .map((marker) => source.indexOf(marker))
      .filter((position) => position >= 0),
  );
  assert.ok(bootstrapCall >= 0);
  assert.ok(rootMount > bootstrapCall);
});

test('25. Una configuración de prueba aislada solo carga el contenedor simulado con consentimiento', async () => {
  const runtime = makeWindow(preferences(true, false));
  runtime.fakeWindow.__ORACULO_ANALYTICS_CONFIG__ = {
    environment: 'test',
    gtmId: 'GTM-UNITTEST',
    ga4MeasurementId: 'G-LRE4TXEDJE',
    metaPixelId: '',
  };
  globalThis.window = runtime.fakeWindow;
  globalThis.document = runtime.fakeDocument;
  updateConsentPreferences(preferences(true, false));

  const analyticsModule = await import('../src/config/analytics.ts?confirmed-test-destinations');
  assert.deepEqual(analyticsModule.getAnalyticsRuntimeConfig(), {
    environment: 'test',
    gtmId: 'GTM-UNITTEST',
    ga4MeasurementId: 'G-LRE4TXEDJE',
    metaPixelId: '',
  });
  analyticsModule.initializeAnalytics();

  assert.equal(runtime.appendedScripts.length, 1);
  assert.equal(
    runtime.appendedScripts[0].src,
    'https://www.googletagmanager.com/gtm.js?id=GTM-UNITTEST',
  );
  const configEvent = runtime.fakeWindow.dataLayer.find(
    (entry) => entry?.event === 'oraculo_analytics_config',
  );
  assert.equal(configEvent.ga4_measurement_id, 'G-LRE4TXEDJE');
  assert.equal(configEvent.meta_pixel_id, '');
  assert.equal(configEvent.oraculo_ga4_provider_enabled, true);
  assert.equal(configEvent.oraculo_meta_provider_enabled, false);

  globalThis.window = initial.fakeWindow;
  globalThis.document = initial.fakeDocument;
});

test('26. El modo de prueba se bloquea en producción y el dominio oficial usa los destinos de producción', async () => {
  const denied = makeWindow();
  denied.fakeWindow.__ORACULO_ANALYTICS_CONFIG__ = {
    environment: 'test',
    gtmId: 'GTM-UNITTEST',
    ga4MeasurementId: 'G-LRE4TXEDJE',
    metaPixelId: '',
  };
  globalThis.window = denied.fakeWindow;
  globalThis.document = denied.fakeDocument;
  updateConsentPreferences(null);
  const deniedModule = await import('../src/config/analytics.ts?confirmed-test-no-consent');
  deniedModule.initializeAnalytics();
  assert.equal(denied.appendedScripts.length, 0);

  const productionHost = makeWindow(preferences(true, true));
  productionHost.fakeWindow.location.hostname = 'eloraculodorado.com';
  productionHost.fakeWindow.__ORACULO_ANALYTICS_CONFIG__ = {
    environment: 'test',
    gtmId: 'GTM-UNITTEST',
    ga4MeasurementId: 'G-LRE4TXEDJE',
    metaPixelId: '',
  };
  globalThis.window = productionHost.fakeWindow;
  globalThis.document = productionHost.fakeDocument;
  updateConsentPreferences(preferences(true, true));
  const productionModule = await import('../src/config/analytics.ts?confirmed-test-production-host');
  productionModule.initializeAnalytics();
  assert.equal(productionHost.appendedScripts.length, 1);
  assert.equal(
    productionHost.appendedScripts[0].src,
    'https://www.googletagmanager.com/gtm.js?id=GTM-PLPCS9KC',
  );
  assert.deepEqual(productionModule.getAnalyticsRuntimeConfig(), {
    environment: 'production',
    gtmId: 'GTM-PLPCS9KC',
    ga4MeasurementId: 'G-WL13R6W3FL',
    metaPixelId: '',
  });
  const productionEvent = productionHost.fakeWindow.dataLayer.find(
    (entry) => entry?.event === 'oraculo_analytics_config',
  );
  assert.equal(productionEvent.oraculo_test_mode, false);
  assert.equal(productionEvent.ga4_measurement_id, 'G-WL13R6W3FL');

  globalThis.window = initial.fakeWindow;
  globalThis.document = initial.fakeDocument;
});

test('27. Sin Meta Pixel, una preferencia de Marketing guardada no concede estados publicitarios', async () => {
  const withoutPixel = makeWindow(preferences(false, true));
  globalThis.window = withoutPixel.fakeWindow;
  globalThis.document = withoutPixel.fakeDocument;
  const withoutPixelModule = await import('../src/config/consent.ts?stored-marketing-without-pixel');
  assert.deepEqual(withoutPixelModule.bootstrapConsentState(), preferences(false, false));
  assert.deepEqual(withoutPixel.gtagCalls[0], ['consent', 'default', allDenied]);
  assert.deepEqual(withoutPixel.gtagCalls[1], ['consent', 'update', allDenied]);
  assert.equal(withoutPixel.appendedScripts.length, 0);

  const withPixel = makeWindow(preferences(false, true));
  withPixel.fakeWindow.__ORACULO_ANALYTICS_CONFIG__ = metaTestConfig();
  globalThis.window = withPixel.fakeWindow;
  globalThis.document = withPixel.fakeDocument;
  const withPixelModule = await import('../src/config/consent.ts?stored-marketing-with-pixel');
  withPixelModule.bootstrapConsentState();
  assert.deepEqual(withPixel.gtagCalls[0], ['consent', 'default', allDenied]);
  assert.deepEqual(withPixel.gtagCalls[1], ['consent', 'update', allDenied]);
  assert.equal(withPixel.appendedScripts.length, 0);

  globalThis.window = initial.fakeWindow;
  globalThis.document = initial.fakeDocument;
});

test('28. Un clic WhatsApp autorizado produce una única emisión propia de la aplicación', async () => {
  const clickTest = makeWindow(preferences(true, false));
  clickTest.fakeWindow.__ORACULO_ANALYTICS_CONFIG__ = {
    environment: 'test',
    gtmId: 'GTM-UNITTEST',
    ga4MeasurementId: 'G-LRE4TXEDJE',
    metaPixelId: '',
  };
  globalThis.window = clickTest.fakeWindow;
  globalThis.document = clickTest.fakeDocument;
  updateConsentPreferences(preferences(true, false));

  const analyticsModule = await import('../src/config/analytics.ts?single-whatsapp-click');
  analyticsModule.initializeAnalytics();
  analyticsModule.trackWhatsAppClick({ service: 'tarot', placement: 'service_detail' });

  const events = clickTest.fakeWindow.dataLayer.filter(
    (entry) => entry?.event === 'whatsapp_click',
  );
  assert.deepEqual(events, [
    {
      event: 'whatsapp_click',
      service: 'tarot',
      placement: 'service_detail',
      package_name: undefined,
      value: undefined,
      currency: undefined,
    },
  ]);

  globalThis.window = initial.fakeWindow;
  globalThis.document = initial.fakeDocument;
});

test('29. El manifiesto conserva las 12 rutas canónicas declaradas por Vercel y el dominio del sitemap', async () => {
  const [manifestText, robotsText, vercelText] = await Promise.all([
    readFile(new URL('../src/i18n/routeManifest.json', import.meta.url), 'utf8'),
    readFile(new URL('../public/robots.txt', import.meta.url), 'utf8'),
    readFile(new URL('../vercel.json', import.meta.url), 'utf8'),
  ]);
  const manifest = JSON.parse(manifestText);
  const vercel = JSON.parse(vercelText);
  const manifestRoutes = [
    ...Object.values(manifest.routes),
    ...Object.values(manifest.serviceRoutes),
  ];
  const redirectDestinations = [...new Set(
    vercel.redirects
      .map(({ destination }) => destination)
      .filter((destination) => destination.startsWith('/es/')),
  )].sort();

  assert.equal(manifest.siteUrl, 'https://eloraculodorado.com');
  assert.equal(new Set(manifestRoutes).size, 12);
  assert.deepEqual([...manifestRoutes].sort(), redirectDestinations);
  assert.match(robotsText, /Sitemap: https:\/\/eloraculodorado\.com\/sitemap\.xml/);
});

test('30. Existen las nueve imágenes de Tarot requeridas y los recursos públicos usados por las páginas', async () => {
  const tarotSource = await readFile(new URL('../src/components/TarotDraw.tsx', import.meta.url), 'utf8');
  const tarotImages = [...tarotSource.matchAll(/imageFor\('(tarot-[^']+\.webp)'\)/g)]
    .map(([, filename]) => filename);
  const publicImages = [
    'brand-mark.webp',
    'brand-mark-small.webp',
    'cover.webp',
    'cover-mobile.avif',
    'cover.avif',
    'service-cleansing.webp',
    'service-love.webp',
    'service-prosperity.webp',
    'service-sweetening.webp',
    'service-tarot.webp',
    'tarot-hermit.webp',
  ];

  assert.equal(tarotImages.length, 9);
  for (const filename of tarotImages) {
    const image = await stat(new URL(`../src/assets/webp/${filename}`, import.meta.url));
    assert.ok(image.isFile() && image.size > 0, `Tarot image missing or empty: ${filename}`);
  }
  for (const filename of publicImages) {
    const image = await stat(new URL(`../public/${filename}`, import.meta.url));
    assert.ok(image.isFile() && image.size > 0, `Public image missing or empty: ${filename}`);
  }
});

test('31. Un entorno local descarta los IDs oficiales de producción aunque lleguen en su configuración', async () => {
  const isolated = makeWindow(preferences(true, false));
  isolated.fakeWindow.__ORACULO_ANALYTICS_CONFIG__ = {
    environment: 'test',
    gtmId: 'GTM-PLPCS9KC',
    ga4MeasurementId: 'G-WL13R6W3FL',
    metaPixelId: '',
  };
  globalThis.window = isolated.fakeWindow;
  globalThis.document = isolated.fakeDocument;
  updateConsentPreferences(preferences(true, false));

  const isolatedModule = await import('../src/config/analytics.ts?strip-production-ids-from-test');
  assert.deepEqual(isolatedModule.getAnalyticsRuntimeConfig(), {
    environment: 'test',
    gtmId: '',
    ga4MeasurementId: '',
    metaPixelId: '',
  });
  isolatedModule.initializeAnalytics();
  assert.equal(isolated.appendedScripts.length, 0);
  assert.equal(isolated.fakeWindow.dataLayer.some(
    (entry) => entry?.event === 'oraculo_analytics_config',
  ), false);

  globalThis.window = initial.fakeWindow;
  globalThis.document = initial.fakeDocument;
});

test('32. page_location conserva UTM e identificadores publicitarios y descarta datos personales', () => {
  const search = '?utm_source=google&utm_campaign=navidad&gclid=Cj0abc_123-x&email=ana%40mail.com'
    + '&nombre=Ana&tel=%2B15205981736&utm_term=%2B1%20520%20598%201736'
    + '&utm_content=ana%40mail.com&utm_id=12345678901';
  // utm_id has the digits of a phone number, so it must not reach GA4.
  const expected = '?utm_source=google&utm_campaign=navidad&gclid=Cj0abc_123-x';
  assert.equal(sanitizeAttributionSearch(search), expected);
  // Output follows the allow-list order, independent of the input order.
  assert.equal(
    sanitizeAttributionSearch('?fbclid=IwAR0x&msclkid=abc123&wbraid=w1&gbraid=g1'),
    '?gbraid=g1&wbraid=w1&fbclid=IwAR0x&msclkid=abc123',
  );
  assert.equal(sanitizeAttributionSearch(''), '');
  assert.equal(sanitizeAttributionSearch(undefined), '');
  assert.deepEqual(
    createVirtualPageViewEvent('/es/tarot/', search, 'Tarot', 'https://eloraculodorado.com'),
    {
      event: 'virtual_page_view',
      page_path: '/es/tarot/',
      page_location: `https://eloraculodorado.com/es/tarot/${expected}`,
      page_title: 'Tarot',
      page_referrer: undefined,
    },
  );
});

test('33. La primera vista conserva la atribución de llegada y las siguientes envían page_referrer interno', async () => {
  const landing = makeWindow(preferences(true, false));
  landing.fakeWindow.location.search = '?utm_source=newsletter&utm_medium=email&email=x%40y.com';
  landing.fakeWindow.__ORACULO_ANALYTICS_CONFIG__ = {
    environment: 'test',
    gtmId: 'GTM-UNITTEST',
    ga4MeasurementId: 'G-LRE4TXEDJE',
    metaPixelId: '',
  };
  globalThis.window = landing.fakeWindow;
  globalThis.document = landing.fakeDocument;
  updateConsentPreferences(preferences(true, false));

  const analyticsModule = await import('../src/config/analytics.ts?landing-attribution');
  analyticsModule.initializeAnalytics();
  // The visitor navigated before consenting: the current URL has no campaign parameters.
  analyticsModule.trackPageView('/es/servicios', '', 'route-1');
  analyticsModule.trackPageView('/es/tarot/', '', 'route-2');

  const pageViews = landing.fakeWindow.dataLayer.filter((entry) => entry?.event === 'virtual_page_view');
  assert.equal(pageViews.length, 2);
  assert.equal(
    pageViews[0].page_location,
    'https://eloraculodorado.com/es/servicios?utm_source=newsletter&utm_medium=email',
  );
  assert.equal(pageViews[0].page_referrer, undefined);
  assert.equal(pageViews[1].page_location, 'https://eloraculodorado.com/es/tarot/');
  assert.equal(pageViews[1].page_referrer, pageViews[0].page_location);

  globalThis.window = initial.fakeWindow;
  globalThis.document = initial.fakeDocument;
});

test('34. whatsapp_click de paquete envía package_name, value y currency sin datos de contacto', () => {
  const event = createWhatsAppClickEvent({
    service: 'tarot',
    placement: 'tarot_package',
    packageName: 'Lectura Básica',
    valueUsd: parseUsdAmount('US$25'),
  });
  assert.deepEqual(event, {
    event: 'whatsapp_click',
    service: 'tarot',
    placement: 'tarot_package',
    package_name: 'Lectura Básica',
    value: 25,
    currency: 'USD',
  });
  assert.deepEqual(
    Object.keys(event).sort(),
    ['currency', 'event', 'package_name', 'placement', 'service', 'value'],
  );
  assert.equal(parseUsdAmount('US$45'), 45);
  assert.equal(parseUsdAmount('Cotización personalizada'), undefined);
  assert.equal(createWhatsAppClickEvent({ service: 'tarot', placement: 'tarot_package', valueUsd: 0 }).value, undefined);
  assert.equal(createWhatsAppClickEvent({ service: 'tarot', placement: 'tarot_package', valueUsd: 0 }).currency, undefined);
});

test('35. Marketing solo está disponible con Meta Pixel y nunca en producción sin Pixel', () => {
  const noPixel = makeWindow();
  globalThis.window = noPixel.fakeWindow;
  globalThis.document = noPixel.fakeDocument;
  assert.equal(isMarketingAvailable(), false);
  assert.equal(writeConsentPreferences(preferences(true, true)), true);
  assert.deepEqual(
    JSON.parse(noPixel.values.get('el-oraculo-consent-preferences-v1')),
    preferences(true, false),
  );

  noPixel.fakeWindow.__ORACULO_ANALYTICS_CONFIG__ = metaTestConfig();
  assert.equal(isMarketingAvailable(), true);

  noPixel.fakeWindow.location.hostname = 'eloraculodorado.com';
  assert.equal(isMarketingAvailable(), false);

  globalThis.window = initial.fakeWindow;
  globalThis.document = initial.fakeDocument;
});

test('36. index.html no carga GTM y el prerender usa el mismo proveedor de consentimiento', async () => {
  const [html, entryServer, main, banner] = await Promise.all([
    readFile(new URL('../index.html', import.meta.url), 'utf8'),
    readFile(new URL('../src/entry-server.tsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/main.tsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/components/CookieConsent.tsx', import.meta.url), 'utf8'),
  ]);
  assert.equal(/googletagmanager|GTM-[A-Z0-9]+|gtag\/js|fbevents/i.test(html), false);
  assert.match(entryServer, /<CookieConsentProvider>[\s\S]*<StaticRouter/);
  assert.match(main, /<CookieConsentProvider>[\s\S]*<BrowserRouter>/);
  assert.match(banner, /\{marketingAvailable && \(/);
});

test('37. Ningún botón de WhatsApp pasa el enlace (teléfono o mensaje) a la analítica', async () => {
  const files = [
    '../src/components/Footer.tsx',
    '../src/components/TarotDraw.tsx',
    '../src/pages/HomePage.tsx',
    '../src/pages/ContactPage.tsx',
    '../src/pages/ServicesPage.tsx',
    '../src/pages/ServiceDetailPage.tsx',
  ];
  let calls = 0;
  for (const file of files) {
    const source = await readFile(new URL(file, import.meta.url), 'utf8');
    const matches = [...source.matchAll(/trackWhatsAppClick\(\{[\s\S]*?\}\)/g)].map(([call]) => call);
    calls += matches.length;
    for (const call of matches) {
      assert.equal(/currentTarget|href|whatsapp(Url|Message)|wa\.me/i.test(call), false, `${file}: ${call}`);
    }
  }
  assert.equal(calls, 9);
});

function allDeniedWithAnalytics() {
  return { ...allDenied, analytics_storage: 'granted' };
}

test('38. Mapa de entornos: producción GTM-PLPCS9KC/G-WL13R6W3FL y testing GTM-5D328WQS/G-LRE4TXEDJE', async () => {
  const { PRODUCTION_GTM_ID, PRODUCTION_GA4_ID } = await import('../src/config/analytics-config.ts');
  assert.equal(PRODUCTION_GTM_ID, 'GTM-PLPCS9KC');
  assert.equal(PRODUCTION_GA4_ID, 'G-WL13R6W3FL');

  // The testing container and property are accepted away from production.
  const testing = makeWindow(preferences(true, false));
  testing.fakeWindow.__ORACULO_ANALYTICS_CONFIG__ = {
    environment: 'test',
    gtmId: 'GTM-5D328WQS',
    ga4MeasurementId: 'G-LRE4TXEDJE',
    metaPixelId: '',
  };
  globalThis.window = testing.fakeWindow;
  globalThis.document = testing.fakeDocument;
  updateConsentPreferences(preferences(true, false));

  const testingModule = await import('../src/config/analytics.ts?testing-container-accepted');
  assert.deepEqual(testingModule.getAnalyticsRuntimeConfig(), {
    environment: 'test',
    gtmId: 'GTM-5D328WQS',
    ga4MeasurementId: 'G-LRE4TXEDJE',
    metaPixelId: '',
  });
  testingModule.initializeAnalytics();
  assert.equal(testing.appendedScripts.length, 1);
  assert.equal(
    testing.appendedScripts[0].src,
    'https://www.googletagmanager.com/gtm.js?id=GTM-5D328WQS',
  );

  // The local testing server is wired to the testing IDs, never to production.
  const testingConfig = await readFile(new URL('../vite.testing.config.ts', import.meta.url), 'utf8');
  assert.match(testingConfig, /gtmId: 'GTM-5D328WQS'/);
  assert.match(testingConfig, /ga4MeasurementId: 'G-LRE4TXEDJE'/);
  assert.equal(testingConfig.includes(`'${PRODUCTION_GTM_ID}'`), false);
  assert.equal(testingConfig.includes(PRODUCTION_GA4_ID), false);

  globalThis.window = initial.fakeWindow;
  globalThis.document = initial.fakeDocument;
});

const loadFreshAnalytics = async (tag, { stored = null, config = {}, location = {}, referrer = '' } = {}) => {
  const browser = makeWindow(stored);
  delete browser.fakeWindow.gtag;
  browser.fakeWindow.__ORACULO_ANALYTICS_CONFIG__ = {
    environment: 'test',
    gtmId: 'GTM-UNITTEST',
    ga4MeasurementId: 'G-LRE4TXEDJE',
    metaPixelId: '',
    ...config,
  };
  Object.assign(browser.fakeWindow.location, { pathname: '/es/', hash: '' }, location);
  browser.replaced = [];
  browser.fakeWindow.history.replaceState = (_state, _title, url) => browser.replaced.push(url);
  browser.fakeDocument.referrer = referrer;
  globalThis.window = browser.fakeWindow;
  globalThis.document = browser.fakeDocument;
  const consent = await import('../src/config/consent.ts');
  const analytics = await import(`../src/config/analytics.ts?${tag}`);
  consent.updateConsentPreferences(null);
  consent.updateConsentPreferences(stored);
  return { ...browser, consent, analytics };
};
const GA_FLAG = 'ga-disable-G-LRE4TXEDJE';

test('39. GA4 queda bloqueado hasta aceptar, al revocar y se reactiva al volver a aceptar', async () => {
  const { fakeWindow, consent } = await loadFreshAnalytics('ga-disable');
  consent.updateConsentPreferences(preferences(false, false));
  assert.equal(fakeWindow[GA_FLAG], true);
  consent.updateConsentPreferences(preferences(true, false));
  assert.equal(fakeWindow[GA_FLAG], false);
  consent.updateConsentPreferences(preferences(false, false));
  assert.equal(fakeWindow[GA_FLAG], true);
  consent.updateConsentPreferences(preferences(true, false));
  assert.equal(fakeWindow[GA_FLAG], false);
  consent.updateConsentPreferences(null);
  assert.equal(fakeWindow[GA_FLAG], true);
});

test('40. El bloqueo de GA4 se aplica antes de comunicar la revocación a Google', async () => {
  const { fakeWindow, consent } = await loadFreshAnalytics('ga-order');
  consent.updateConsentPreferences(preferences(true, false));
  const flagsAtUpdate = [];
  fakeWindow.gtag = (command, action, state) => {
    if (command === 'consent' && action === 'update') {
      flagsAtUpdate.push([state.analytics_storage, fakeWindow[GA_FLAG]]);
    }
  };
  consent.updateConsentPreferences(preferences(false, false));
  consent.updateConsentPreferences(preferences(true, false));
  assert.deepEqual(flagsAtUpdate, [['denied', true], ['granted', false]]);
});

test('41. Volver a aceptar no repite la vista de página ni vuelve a insertar GTM', async () => {
  const stored = preferences(true, false);
  const { fakeWindow, appendedScripts, values, consent, analytics } =
    await loadFreshAnalytics('reaccept', { stored });
  const save = (next) => {
    values.set(consent.CONSENT_STORAGE_KEY, JSON.stringify(next));
    consent.updateConsentPreferences(next);
    analytics.initializeAnalytics();
  };
  const views = () => fakeWindow.dataLayer.filter((entry) => entry.event === 'virtual_page_view');
  analytics.initializeAnalytics();
  analytics.trackPageView('/es/', '', 'a');
  assert.equal(views().length, 1);
  fakeWindow.__ORACULO_GTM_LOADED__ = true;
  save(preferences(false, false));
  analytics.trackPageView('/es/servicios', '', 'b');
  assert.equal(views().length, 1);
  save(preferences(true, false));
  analytics.trackPageView('/es/servicios', '', 'b');
  analytics.trackPageView('/es/servicios', '', 'b');
  assert.equal(views().length, 2);
  assert.equal(appendedScripts.length, 1);
});

test('42. Los eventos automáticos reciben una URL y un referente sin datos personales antes de cargar GTM', async () => {
  const { fakeWindow, analytics } = await loadFreshAnalytics('context', {
    stored: preferences(true, false),
    location: { search: '?utm_source=prueba&email=ana@example.com&foo=Ana' },
    referrer: 'https://eloraculodorado.com/es/contacto?name=Ana&email=ana@example.com',
  });
  analytics.initializeAnalytics();
  const entries = fakeWindow.dataLayer.map((entry) => Array.from(entry.length === undefined ? [entry.event] : entry));
  const setIndex = entries.findIndex(([command]) => command === 'set');
  assert.ok(setIndex >= 0 && setIndex < entries.findIndex(([name]) => name === 'gtm.js'));
  assert.deepEqual(entries[setIndex][1], {
    page_location: 'https://eloraculodorado.com/es/?utm_source=prueba',
    page_referrer: 'https://eloraculodorado.com/es/contacto',
  });
  analytics.trackPageView('/es/', '?utm_source=prueba&email=ana@example.com', 'a');
  analytics.trackPageView('/es/tarot/', '', 'b');
  const contexts = fakeWindow.dataLayer.map((entry) => Array.from(entry)).filter(([command]) => command === 'set');
  assert.equal(contexts.length, 2);
  assert.equal(contexts[1][1].page_location, 'https://eloraculodorado.com/es/tarot/');
  assert.doesNotMatch(JSON.stringify(fakeWindow.dataLayer), /ana@|name=|foo=/);
});

test('43. La barra de direcciones pierde solo los datos personales y conserva campañas y otros parámetros', async () => {
  const cases = [
    ['?utm_source=ig&gclid=abc&email=ana@example.com&tel=%2B573001234567&ref=home', '', '/es/?utm_source=ig&gclid=abc&ref=home'],
    ['?q=Ana+Perez&nombre=Ana', '', '/es/'],
    ['?ref=llamar%20300-123-4567&utm_term=+573001234567&utm_id=12345678901', '', '/es/?utm_id=12345678901'],
    ['?utm_source=ig', '#ana@example.com', '/es/?utm_source=ig'],
    ['?utm_source=ig&ref=home', '#main-content', null],
    ['', '', null],
  ];
  for (const [index, [search, hash, expected]] of cases.entries()) {
    const { replaced, analytics } = await loadFreshAnalytics(`address-${index}`, { location: { search, hash } });
    analytics.removePersonalDataFromAddressBar();
    assert.deepEqual(replaced, expected === null ? [] : [expected]);
  }
});

test('44. Rutas y referentes con correo o teléfono se ocultan y las rutas reales no cambian', async () => {
  const { redactPersonalPath, sanitizeReferrer } = await import('../src/config/url-privacy.ts');
  assert.equal(redactPersonalPath('/es/ana%40example.com/x'), '/es/redacted/x');
  assert.equal(redactPersonalPath('/es/+573001234567'), '/es/redacted');
  const manifest = JSON.parse(
    await readFile(new URL('../src/i18n/routeManifest.json', import.meta.url), 'utf8'),
  );
  for (const path of [...Object.values(manifest.routes), ...Object.values(manifest.serviceRoutes)]) {
    assert.equal(redactPersonalPath(path), path);
  }
  assert.equal(sanitizeReferrer('https://www.google.com/search?q=ana'), 'https://www.google.com/search');
  assert.equal(sanitizeReferrer('android-app://com.google.android.gm/ana'), 'android-app://com.google.android.gm/');
  assert.equal(sanitizeReferrer('file:///Users/ana'), undefined);
  assert.equal(sanitizeReferrer(''), undefined);
});

test('45. La limpieza de URL se ejecuta antes de montar React y el formulario declara su destino', async () => {
  const main = await readFile(new URL('../src/main.tsx', import.meta.url), 'utf8');
  const clean = main.indexOf('\nremovePersonalDataFromAddressBar();');
  assert.ok(clean > 0 && clean < main.indexOf('createRoot(rootElement)'));
  const form = await readFile(new URL('../src/components/ContactForm.tsx', import.meta.url), 'utf8');
  assert.match(form, /<form action=\{routes\.contact\}/);
});

test('46. Al volver desde la caché del navegador se aplica una revocación hecha en otra pestaña', async () => {
  const { fakeWindow, values, consent } = await loadFreshAnalytics('bfcache', { stored: preferences(true, false) });
  const listeners = {};
  fakeWindow.addEventListener = (name, callback) => { listeners[name] = callback; };
  fakeWindow.removeEventListener = (name) => { delete listeners[name]; };
  const unsubscribe = consent.subscribeToConsentStorage(() => {});
  values.set(consent.CONSENT_STORAGE_KEY, JSON.stringify(preferences(false, false)));
  listeners.pageshow({ persisted: false });
  assert.equal(fakeWindow[GA_FLAG], false);
  listeners.pageshow({ persisted: true });
  assert.equal(fakeWindow[GA_FLAG], true);
  unsubscribe();
  assert.deepEqual(listeners, {});
});

test('47. Con la analítica revocada se descartan solo las mediciones de GA4 pendientes', async () => {
  const sent = [];
  globalThis.window = {
    fetch: async (url) => { sent.push(String(url)); return new Response('ok'); },
    navigator: { sendBeacon: (url) => { sent.push(String(url)); return true; } },
  };
  const { installGa4NetworkGuard } = await import('../src/config/ga4-network-guard.ts?guard');
  let blocked = false;
  installGa4NetworkGuard(() => blocked);
  const guardedFetch = window.fetch;
  installGa4NetworkGuard(() => blocked);
  assert.equal(window.fetch, guardedFetch);
  const hits = [
    'https://www.google-analytics.com/g/collect?v=2',
    'https://region1.google-analytics.com/g/collect?v=2',
    'https://region1.analytics.google.com/g/collect?v=2',
  ];
  const others = ['https://eloraculodorado.com/collect', '/es/', 'https://notgoogle-analytics.com/g/collect'];
  const sendAll = async () => {
    for (const url of [...hits, ...others]) {
      await window.fetch(url);
      assert.equal(window.navigator.sendBeacon(url), true);
    }
    return sent.splice(0);
  };
  assert.equal((await sendAll()).length, 12);
  blocked = true;
  assert.deepEqual([...new Set(await sendAll())], others);
  blocked = false;
  assert.equal((await sendAll()).length, 12);
});

const cleanAddress = async (tag, search) => {
  const { replaced, analytics } = await loadFreshAnalytics(tag, { location: { search } });
  analytics.removePersonalDataFromAddressBar();
  return replaced.length === 0 ? `/es/${search}` : replaced[0];
};

test('48. gtm_debug numérico: se conserva la marca de tiempo de Google y se elimina un teléfono', async () => {
  for (const search of ['?gtm_debug=1797466432595', '?gtm_debug=1', '?utm_source=ig&gtm_debug=1797466432595']) {
    assert.equal(await cleanAddress(`debug-num-${search}`, search), `/es/${search}`);
  }
  for (const phone of ['3001234567', '573001234567', '13001234567', '%2B573001234567', '300-123-4567']) {
    assert.equal(await cleanAddress(`debug-phone-${phone}`, `?gtm_debug=${phone}`), '/es/');
  }
});

test('49. gtm_debug alfanumérico y los demás parámetros de Vista previa se conservan', async () => {
  const searches = [
    '?gtm_debug=x',
    '?gtm_debug=abc123XYZ',
    '?gtm_debug=x&gtm_auth=aB3-123456789_xYz0Qw9R&gtm_preview=env-29&gtm_cookies_win=x',
  ];
  for (const search of searches) {
    assert.equal(await cleanAddress(`debug-alpha-${search}`, search), `/es/${search}`);
  }
  for (const name of ['gtm_debug', 'gtm_auth', 'gtm_preview', 'gtm_cookies_win']) {
    for (const value of ['ana%40example.com', '%2B573001234567']) {
      assert.equal(await cleanAddress(`debug-pii-${name}-${value}`, `?${name}=${value}`), '/es/');
    }
  }
});

test('50. La excepción de Vista previa no se extiende a otros parámetros con correos o teléfonos', async () => {
  const searches = [
    '?ref=1797466432595',
    '?tel=1797466432595',
    '?ref=3001234567&contacto=ana%40example.com',
    '?ref=env-3001234567',
    '?nombre=Ana+Perez&email=ana@example.com&telefono=%2B573001234567',
  ];
  for (const search of searches) {
    assert.equal(await cleanAddress(`pii-${search}`, search), '/es/');
  }
});

test('51. Con Vista previa y datos personales juntos solo quedan los técnicos y nada llega a GA4', async () => {
  const technical = 'gtm_debug=1797466432595&gtm_auth=aB3dE6fGhIjKlMnOpQrStU&gtm_preview=env-29';
  const search = `?email=ana@example.com&${technical}&tel=3001234567&nombre=Ana+Perez&utm_source=ig`;
  const { replaced, fakeWindow, analytics } = await loadFreshAnalytics('debug-mixed', {
    stored: preferences(true, false),
    location: { search },
    referrer: `https://eloraculodorado.com/es/contacto${search}`,
  });
  analytics.removePersonalDataFromAddressBar();
  assert.deepEqual(replaced, [`/es/?${technical}&utm_source=ig`]);
  analytics.initializeAnalytics();
  analytics.trackPageView('/es/', search, 'a');
  const set = fakeWindow.dataLayer.map((entry) => Array.from(entry)).find(([command]) => command === 'set');
  const view = fakeWindow.dataLayer.find((entry) => entry.event === 'virtual_page_view');
  for (const { page_location, page_referrer } of [set[1], view]) {
    assert.equal(page_location, 'https://eloraculodorado.com/es/?utm_source=ig');
    assert.equal(page_referrer, 'https://eloraculodorado.com/es/contacto');
  }
  assert.doesNotMatch(JSON.stringify(fakeWindow.dataLayer), /ana@|Perez|3001234567|gtm_auth/);
});

// Same order of operations as Meta's official base code, without the network.
const installPixelSnippet = (browserWindow) => {
  if (browserWindow.fbq) return;
  let pixel;
  pixel = browserWindow.fbq = function (...args) {
    if (pixel.callMethod) pixel.callMethod(...args);
    else pixel.queue.push(args);
  };
  pixel.loaded = true;
  pixel.queue = [];
  pixel('init', '1234567890');
  pixel('track', 'PageView');
};

// fbevents.js as observed with the real library: it replays the queue in order,
// but a revocation found there stops it for good (it never reads a later grant).
// Revoked after loading, it keeps the events tracked meanwhile and sends them all
// on `grant`.
const loadPixelLibrary = (browserWindow) => {
  const sent = [];
  const retained = [];
  let paused = false;
  let stopped = false;
  const { fbq } = browserWindow;
  fbq.callMethod = (command, value) => {
    if (stopped) return;
    if (command === 'consent' && value === 'revoke') paused = true;
    else if (command === 'consent' && value === 'grant' && paused) {
      paused = false;
      sent.push(...retained.splice(0));
    } else if (command.startsWith('track')) (paused ? retained : sent).push(value);
  };
  for (const call of fbq.queue.splice(0)) {
    fbq.callMethod(...call);
    if (call[0] === 'consent' && call[1] === 'revoke') stopped = true;
  }
  return sent;
};

const visit = async (tag, { stored = null, cookies = '', pixel = true } = {}) => {
  const browser = await loadFreshAnalytics(`scenario-${tag}`, {
    stored,
    config: { metaPixelId: '1234567890' },
  });
  const jar = new Map(cookies.split('; ').filter(Boolean).map((cookie) => cookie.split('=')));
  Object.defineProperty(browser.fakeDocument, 'cookie', {
    get: () => [...jar].map(([name, value]) => `${name}=${value}`).join('; '),
    set: (cookie) => jar.delete(cookie.split('=')[0]),
  });
  delete browser.fakeWindow.fbq;
  if (pixel) installPixelSnippet(browser.fakeWindow);
  const sent = pixel ? loadPixelLibrary(browser.fakeWindow) : [];
  sent.length = 0;
  const { fakeWindow, values, consent, analytics } = browser;
  let visits = 0;
  const choose = (analyticsGranted, marketingGranted) => {
    const next = preferences(analyticsGranted, marketingGranted);
    values.set(consent.CONSENT_STORAGE_KEY, JSON.stringify(next));
    consent.updateConsentPreferences(next);
    analytics.initializeAnalytics();
  };
  // Events emitted by one navigation plus one WhatsApp click.
  const use = () => {
    const start = fakeWindow.dataLayer.length;
    visits += 1;
    analytics.trackPageView('/es/servicios', '', `visit-${visits}`);
    analytics.trackWhatsAppClick({ service: 'general', placement: 'footer' });
    const events = fakeWindow.dataLayer.slice(start).map((entry) => entry.event).filter(Boolean);
    if (events.includes('meta_page_view')) fakeWindow.fbq?.('track', 'PageView');
    return events;
  };
  const googleStates = () => fakeWindow.dataLayer
    .map((entry) => Array.from(entry))
    .filter(([command, action]) => command === 'consent' && action !== undefined)
    .map((entry) => entry[2]);
  const cookieNames = () => [...jar.keys()];
  return { ...browser, choose, use, sent, googleStates, cookieNames };
};
const GOOGLE_EVENTS = ['virtual_page_view', 'whatsapp_click'];
const ALL_COOKIES = '_ga=1; _ga_LRE4TXEDJE=1; _fbp=1; _fbc=1; _gcl_au=1; _gac_x=1; propia=1';

test('52. Escenario A: un visitante nuevo no carga nada y Google queda denegado', async () => {
  const { use, googleStates, appendedScripts, fakeWindow, analytics } = await visit('a', { pixel: false });
  analytics.initializeAnalytics();
  assert.deepEqual(use(), []);
  assert.equal(appendedScripts.length, 0);
  assert.equal(fakeWindow.fbq, undefined);
  assert.equal(fakeWindow[GA_FLAG], true);
  assert.ok(googleStates().every((state) => Object.values(state).every((value) => value === 'denied')));
});

test('53. Escenario B: solo analítica concede analytics_storage y nada a Meta', async () => {
  const { choose, use, googleStates, fakeWindow, sent } = await visit('b');
  choose(true, false);
  assert.deepEqual(use(), GOOGLE_EVENTS);
  assert.deepEqual(googleStates().at(-1), allDeniedWithAnalytics());
  assert.equal(fakeWindow[GA_FLAG], false);
  assert.deepEqual(sent, []);
});

test('54. Escenario C: solo Marketing de Meta no concede ningún permiso a Google', async () => {
  const { choose, use, googleStates, fakeWindow, sent } = await visit('c');
  choose(false, true);
  assert.deepEqual(use(), ['meta_page_view']);
  assert.deepEqual(googleStates().at(-1), allDenied);
  assert.equal(fakeWindow[GA_FLAG], true);
  assert.deepEqual(sent, ['PageView']);
});

test('55. Escenario D: ambas categorías dan a Google solo analytics_storage', async () => {
  const { choose, use, googleStates, sent } = await visit('d');
  choose(true, true);
  assert.deepEqual(use().sort(), [...GOOGLE_EVENTS, 'meta_page_view'].sort());
  assert.deepEqual(googleStates().at(-1), allDeniedWithAnalytics());
  assert.deepEqual(sent, ['PageView']);
});

test('56. Escenario E: revocar analítica detiene Google, borra sus cookies y mantiene Meta', async () => {
  const { choose, use, googleStates, fakeWindow, cookieNames, sent } = await visit('e', { cookies: ALL_COOKIES });
  choose(true, true);
  choose(false, true);
  assert.deepEqual(use(), ['meta_page_view']);
  assert.deepEqual(googleStates().at(-1), allDenied);
  assert.equal(fakeWindow[GA_FLAG], true);
  assert.deepEqual(cookieNames(), ['_fbp', '_fbc', 'propia']);
  assert.deepEqual(sent, ['PageView']);
});

test('57. Escenario F: revocar Marketing detiene Meta sin tocar la analítica', async () => {
  const { choose, use, googleStates, fakeWindow, cookieNames, sent } = await visit('f', { cookies: ALL_COOKIES });
  choose(true, true);
  choose(true, false);
  assert.deepEqual(use(), GOOGLE_EVENTS);
  fakeWindow.fbq('track', 'EventoAjeno');
  assert.deepEqual(sent, []);
  assert.deepEqual(googleStates().at(-1), allDeniedWithAnalytics());
  assert.equal(fakeWindow[GA_FLAG], false);
  assert.deepEqual(cookieNames(), ['_ga', '_ga_LRE4TXEDJE', 'propia']);
});

test('58. Escenario G: revocar todo detiene Google y Meta y borra todas las cookies opcionales', async () => {
  const { choose, use, googleStates, fakeWindow, cookieNames, sent } = await visit('g', { cookies: ALL_COOKIES });
  choose(true, true);
  choose(false, false);
  assert.deepEqual(use(), []);
  fakeWindow.fbq('track', 'EventoAjeno');
  assert.deepEqual(sent, []);
  assert.deepEqual(googleStates().at(-1), allDenied);
  assert.deepEqual(cookieNames(), ['propia']);
});

test('59. Google nunca recibe permisos publicitarios en ninguna transición de preferencias', async () => {
  const { choose, googleStates } = await visit('transitions');
  const states = [[false, false], [true, false], [false, true], [true, true]];
  for (const from of states) {
    for (const to of states) {
      choose(...from);
      choose(...to);
      assert.equal(googleStates().at(-1).analytics_storage, to[0] ? 'granted' : 'denied');
    }
  }
  assert.ok(googleStates().length > 10);
  for (const state of googleStates()) {
    assert.deepEqual(
      [state.ad_storage, state.ad_user_data, state.ad_personalization],
      ['denied', 'denied', 'denied'],
    );
  }
});

test('60. Volver a aceptar Meta con el Pixel cargado recarga sin liberar lo registrado durante la revocación', async () => {
  const { choose, use, sent, appendedScripts, fakeWindow } = await visit('regrant');
  choose(true, true);
  use();
  choose(true, false);
  use();
  fakeWindow.fbq('track', 'DuranteLaRevocacion');
  assert.deepEqual(sent, ['PageView']);
  assert.equal(fakeWindow.reloads, 0);
  choose(true, true);
  assert.equal(fakeWindow.reloads, 1);
  assert.deepEqual(sent, ['PageView'], 'no envía lo retenido mientras estaba revocado');
  assert.equal(appendedScripts.length, 1);
});

test('61. Revocar con fbevents.js aún sin cargar descarta lo pendiente y permite reaceptar', async () => {
  const { choose, fakeWindow } = await visit('pending', { pixel: false });
  choose(false, true);
  installPixelSnippet(fakeWindow);
  choose(false, false);
  assert.deepEqual(fakeWindow.fbq.queue, [['consent', 'revoke'], ['init', '1234567890']]);
  choose(false, true);
  const sent = loadPixelLibrary(fakeWindow);
  assert.deepEqual(sent, []);
  fakeWindow.fbq('track', 'PageView');
  assert.deepEqual(sent, ['PageView']);
});

test('62. Un Pixel creado por GTM después de la revocación nace en pausa; con permiso, funciona', async () => {
  for (const granted of [false, true]) {
    const late = makeWindow(preferences(true, true));
    late.fakeWindow.__ORACULO_ANALYTICS_CONFIG__ = metaTestConfig();
    delete late.fakeWindow.fbq;
    globalThis.window = late.fakeWindow;
    globalThis.document = late.fakeDocument;
    const consent = await import(`../src/config/consent.ts?late-pixel-${granted}`);
    consent.bootstrapConsentState();
    consent.updateConsentPreferences(preferences(true, false));
    if (granted) consent.updateConsentPreferences(preferences(true, true));
    assert.equal(late.fakeWindow.fbq, undefined);
    installPixelSnippet(late.fakeWindow);
    await Promise.resolve();
    const sent = loadPixelLibrary(late.fakeWindow);
    late.fakeWindow.fbq('track', 'Otro');
    assert.deepEqual(sent, granted ? ['PageView', 'Otro'] : []);
  }
  globalThis.window = initial.fakeWindow;
  globalThis.document = initial.fakeDocument;
});

test('63. Un cambio desde otra pestaña revoca Meta y, al reaceptar, recarga sin conceder nada a Google', async () => {
  const { choose, use, sent, fakeWindow, values, consent, fireStorage, googleStates } = await visit('tabs');
  choose(true, true);
  const unsubscribe = consent.subscribeToConsentStorage(() => {});
  const fromOtherTab = (next) => {
    values.set(consent.CONSENT_STORAGE_KEY, JSON.stringify(next));
    fireStorage(consent.CONSENT_STORAGE_KEY);
  };
  fromOtherTab(preferences(true, false));
  assert.deepEqual(use(), GOOGLE_EVENTS);
  fakeWindow.fbq('track', 'EventoAjeno');
  assert.deepEqual(sent, []);
  fromOtherTab(preferences(false, true));
  assert.equal(fakeWindow.reloads, 1);
  assert.deepEqual(sent, [], 'lo registrado durante la revocación no se envía');
  assert.deepEqual(googleStates().at(-1), allDenied);
  unsubscribe();
});

test('64. Preferencias ya guardadas: Google solo recibe analytics_storage y se borran cookies de Google Ads', async () => {
  for (const [analyticsGranted, marketingGranted] of [[false, false], [true, false], [false, true], [true, true]]) {
    const saved = makeWindow(preferences(analyticsGranted, marketingGranted));
    saved.fakeWindow.__ORACULO_ANALYTICS_CONFIG__ = metaTestConfig();
    const removed = [];
    Object.defineProperty(saved.fakeDocument, 'cookie', {
      get: () => ALL_COOKIES,
      set: (cookie) => removed.push(cookie.split('=')[0]),
    });
    globalThis.window = saved.fakeWindow;
    globalThis.document = saved.fakeDocument;
    const consent = await import(`../src/config/consent.ts?saved-${analyticsGranted}-${marketingGranted}`);
    assert.deepEqual(consent.bootstrapConsentState(), preferences(analyticsGranted, marketingGranted));
    assert.deepEqual(saved.gtagCalls.at(-1)[2], analyticsGranted ? allDeniedWithAnalytics() : allDenied);
    assert.equal(removed.includes('_gcl_au') && removed.includes('_gac_x'), true);
    assert.equal(removed.includes('_fbp'), !marketingGranted);
    assert.equal(removed.includes('_ga'), !analyticsGranted);
  }
  globalThis.window = initial.fakeWindow;
  globalThis.document = initial.fakeDocument;
});

test('65. El aviso identifica la categoría como Marketing de Meta y no menciona permisos de Google Ads', async () => {
  const source = await readFile(new URL('../src/components/CookieConsent.tsx', import.meta.url), 'utf8');
  assert.match(source, /<strong>Marketing de Meta<\/strong>/);
  assert.match(source, /No autoriza servicios publicitarios de Google\./);
  assert.doesNotMatch(source, /<strong>Marketing<\/strong>/);
});

const { ATTRIBUTION_PARAMETERS } = await import('../src/config/analytics-policy.ts');

test('66. gad_campaignid se conserva en la barra de direcciones solo con su forma numérica', async () => {
  const { stripPersonalSearch } = await import('../src/config/url-privacy.ts');
  const strip = (search) => stripPersonalSearch(search, ATTRIBUTION_PARAMETERS);
  const ads = '?gad_source=1&gad_campaignid=21456789012&gbraid=0AAAA&gclid=Cj0KCQ';
  assert.equal(strip(ads), ads);
  assert.equal(strip('?gad_campaignid=ana%40example.com&gclid=x'), '?gclid=x');
  assert.equal(strip('?gad_campaignid=%2B573001234567&gclid=x'), '?gclid=x');
  assert.equal(strip('?otro=21456789012&gclid=x'), '?gclid=x');
});

test('67. Ningún número que parezca un teléfono llega a GA4, tampoco gad_campaignid', async () => {
  for (const phone of ['3001234567', '573001234567', '21456789012', '%2B573001234567', '300-123-4567', '(300)+123+4567']) {
    for (const name of [...ATTRIBUTION_PARAMETERS, 'gad_campaignid']) {
      assert.equal(sanitizeAttributionSearch(`?${name}=${phone}`), '', `${name}=${phone}`);
    }
    assert.equal(sanitizeAttributionSearch(`?utm_term=llamar+${phone}`), '', phone);
  }
  const legitimate = '?utm_source=google&utm_campaign=verano-2026-12&utm_term=amarres+de+amor&utm_content=20261217'
    + '&gclid=Cj0KCQ-123456789-a_B&gbraid=0AAAA';
  assert.equal(sanitizeAttributionSearch(legitimate), legitimate);

  const search = '?gad_source=1&gad_campaignid=21456789012&gclid=Cj0KCQ&utm_id=3001234567';
  const { fakeWindow, analytics } = await loadFreshAnalytics('phone-like', {
    stored: preferences(true, false),
    location: { search },
  });
  analytics.initializeAnalytics();
  analytics.trackPageView('/es/', search, 'landing');
  const sent = JSON.stringify(fakeWindow.dataLayer.map((entry) => (entry.event ? entry : Array.from(entry))));
  assert.match(sent, /gclid=Cj0KCQ/);
  assert.doesNotMatch(sent, /21456789012|3001234567|gad_campaignid/);
});

test('68. Los enlaces internos de la página no cuentan como otra visita y las navegaciones sí', async () => {
  const { resolvePageViewKey } = await import('../src/config/analytics-policy.ts');
  const { fakeWindow, analytics } = await loadFreshAnalytics('in-page-links', { stored: preferences(true, false) });
  analytics.initializeAnalytics();
  let previous = null;
  const visit = (key, pathname, hash = '', search = '') => {
    const next = { key, pathname, search, hash };
    const pageViewKey = resolvePageViewKey(previous, next);
    previous = { ...next, key: pageViewKey };
    analytics.trackPageView(pathname, search, pageViewKey);
    return fakeWindow.dataLayer.filter((entry) => entry.event === 'virtual_page_view').length;
  };
  assert.equal(visit('default', '/es/'), 1);
  assert.equal(visit('a', '/es/nosotros'), 2);
  assert.equal(visit('default', '/es/nosotros', '#main-content'), 2);
  assert.equal(visit('default', '/es/nosotros', '#main-content'), 2);
  assert.equal(visit('a', '/es/nosotros'), 2);
  assert.equal(visit('b', '/es/servicios'), 3);
  assert.equal(visit('c', '/es/servicios', '', '?utm_source=x'), 4);
  assert.equal(visit('a', '/es/nosotros'), 5);

  const layout = await readFile(new URL('../src/components/Layout.tsx', import.meta.url), 'utf8');
  assert.match(layout, /trackPageView\(pathname, search, pageViewKey\)/);
});

test('69. El aviso y la privacidad informan de los eventos automáticos de GA4', async () => {
  const { default: es } = await import('../src/i18n/es.ts');
  const section = es.privacy.sections.find(({ title }) => /Eventos automáticos/.test(title));
  for (const topic of [/final de una página/, /formulario/, /nunca lo que escribes/, /búsquedas/, /descargar archivos/, /vídeos/, /al retirarla/]) {
    assert.match(section.description, topic);
  }
  const notice = await readFile(new URL('../src/components/CookieConsent.tsx', import.meta.url), 'utf8');
  assert.match(notice, /desplazamiento, formularios, búsquedas, descargas y vídeos/);
});

// The behaviour itself needs a real browser; these checks protect the wiring.
test('70. El diálogo de cookies gestiona el foco, se cierra con Escape y precede al contenido', async () => {
  const source = await readFile(new URL('../src/components/CookieConsent.tsx', import.meta.url), 'utf8');
  assert.match(source, /role="dialog" aria-labelledby="cookie-consent-title" aria-modal="false" tabIndex=\{-1\}/);
  assert.match(source, /event\.key !== 'Escape'[\s\S]{0,120}cancelPreferences\(\)/);
  assert.match(source, /document\.removeEventListener\('keydown', handleKeyDown\)/);
  assert.ok(source.lastIndexOf('{children}') > source.indexOf('role="dialog"'));
  const layout = await readFile(new URL('../src/components/Layout.tsx', import.meta.url), 'utf8');
  assert.match(layout, /<main id="main-content" tabIndex=\{-1\}>/);
});

test('72. El código no vuelve a relacionar los permisos de Google con el Pixel de Meta', async () => {
  const config = await readFile(new URL('../src/config/analytics-config.ts', import.meta.url), 'utf8');
  assert.doesNotMatch(config, /Marketing category is hidden and the Google advertising/);
  assert.match(config, /signals are always denied/);
});

test('73. Las fuentes se sirven desde el sitio, con su licencia y sin solicitudes a Google Fonts', async () => {
  const { readdir, stat } = await import('node:fs/promises');
  const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');
  const html = await read('index.html');
  assert.doesNotMatch(html, /fonts\.googleapis\.com|fonts\.gstatic\.com/);
  for (const file of ['DMSans-latin', 'CormorantGaramond-latin']) {
    assert.match(html, new RegExp(`<link rel="preload" href="/fonts/${file}\\.woff2" as="font" type="font/woff2" crossorigin />`));
  }
  const css = await read('src/styles/fonts.css');
  const faces = [...css.matchAll(/@font-face \{([^}]*)\}/g)].map(([, body]) => body);
  assert.equal(faces.length, 16);
  for (const family of ['Cormorant Garamond', 'DM Sans']) {
    for (const weight of ['400', '500', '600', '700']) {
      const own = faces.filter((face) => face.includes(`'${family}'`) && face.includes(`font-weight: ${weight};`));
      assert.equal(own.length, 2, `${family} ${weight}`);
      assert.ok(own.every((face) => /font-style: normal;/.test(face) && /font-display: swap;/.test(face)));
    }
  }
  const files = [...new Set([...css.matchAll(/url\('\/fonts\/([^']+)'\)/g)].map(([, name]) => name))];
  assert.equal(files.length, 4);
  const present = await readdir(new URL('../public/fonts/', import.meta.url));
  for (const file of files) {
    assert.ok(present.includes(file), file);
    const { size } = await stat(new URL(`../public/fonts/${file}`, import.meta.url));
    assert.ok(size > 10000 && size < 60000, `${file}: ${size}`);
  }
  for (const licence of ['OFL-DMSans.txt', 'OFL-CormorantGaramond.txt']) {
    assert.match(await read(`public/fonts/${licence}`), /SIL OPEN FONT LICENSE Version 1\.1/);
  }
  const notices = await read('public/THIRD_PARTY_NOTICES.txt');
  assert.match(notices, /FUENTE: Cormorant Garamond[\s\S]*FUENTE: DM Sans/);
  const main = await read('src/main.tsx');
  assert.ok(main.indexOf("./styles/fonts.css") < main.indexOf("./styles/global.css"));
  for (const path of ['src/styles/global.css', 'src/i18n/es.ts', 'src/components/CookieConsent.tsx']) {
    assert.doesNotMatch(await read(path), /fonts\.googleapis|fonts\.gstatic|hoja de estilos de Google Fonts/, path);
  }
});

test('74. La CSP de Vercel está solo en modo Report-Only y permite únicamente lo necesario para GTM y GA4', async () => {
  const vercel = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
  const headers = vercel.headers.flatMap((rule) => rule.headers.map((header) => ({ ...header, source: rule.source })));
  assert.equal(headers.some(({ key }) => key.toLowerCase() === 'content-security-policy'), false, 'CSP aplicada todavía no');
  const reportOnly = headers.filter(({ key }) => key === 'Content-Security-Policy-Report-Only');
  assert.equal(reportOnly.length, 1);
  assert.equal(reportOnly[0].source, '/(.*)');
  const directives = Object.fromEntries(
    reportOnly[0].value.split(';').map((part) => part.trim().split(/\s+/)).map(([name, ...values]) => [name, values]),
  );
  assert.deepEqual(directives['default-src'], ["'self'"]);
  assert.deepEqual(directives['script-src'], ["'self'", 'https://www.googletagmanager.com']);
  assert.deepEqual(directives['style-src'], ["'self'"]);
  assert.deepEqual(directives['style-src-attr'], ["'unsafe-inline'"]);
  assert.deepEqual(directives['font-src'], ["'self'"]);
  assert.deepEqual(directives['img-src'], ["'self'", 'https://www.googletagmanager.com', 'https://*.google-analytics.com']);
  assert.deepEqual(directives['connect-src'], ["'self'", 'https://www.googletagmanager.com', 'https://*.google-analytics.com']);
  for (const [name, value] of [['frame-src', "'none'"], ['object-src', "'none'"], ['frame-ancestors', "'none'"], ['form-action', "'self'"], ['base-uri', "'self'"]]) {
    assert.deepEqual(directives[name], [value], name);
  }
  const value = reportOnly[0].value;
  assert.doesNotMatch(value, /unsafe-eval|fonts\.googleapis|fonts\.gstatic|facebook|report-uri|report-to/);
  assert.doesNotMatch(value, /GTM-|G-[A-Z0-9]{6,}/, 'la política no depende de los identificadores');
});

test('75. Reaceptar Meta antes de que cargue fbevents.js quita la revocación de la cola y no recarga', async () => {
  const { choose, fakeWindow } = await visit('regrant-pending', { pixel: false });
  choose(false, true);
  installPixelSnippet(fakeWindow);
  choose(false, false);
  choose(false, true);
  assert.equal(fakeWindow.fbq.queue.some(([command, value]) => command === 'consent' && value === 'revoke'), false);
  assert.equal(fakeWindow.reloads, 0);
  const sent = loadPixelLibrary(fakeWindow);
  fakeWindow.fbq('track', 'PageView');
  assert.deepEqual(sent, ['PageView']);
  // Revoking again after it loaded, then accepting, needs the reload.
  choose(false, false);
  fakeWindow.fbq('track', 'DuranteLaRevocacion');
  choose(false, true);
  assert.equal(fakeWindow.reloads, 1);
  assert.deepEqual(sent, ['PageView']);
});

test('76. Un Pixel que cargó en pausa (creado sin permiso) se reanuda recargando, sin enviar nada antes', async () => {
  const late = makeWindow(preferences(true, false));
  late.fakeWindow.__ORACULO_ANALYTICS_CONFIG__ = metaTestConfig();
  delete late.fakeWindow.fbq;
  globalThis.window = late.fakeWindow;
  globalThis.document = late.fakeDocument;
  const consent = await import('../src/config/consent.ts?paused-at-load');
  consent.bootstrapConsentState();
  installPixelSnippet(late.fakeWindow);
  await Promise.resolve();
  const sent = loadPixelLibrary(late.fakeWindow);
  late.fakeWindow.fbq('track', 'Bloqueado');
  late.values.set(consent.CONSENT_STORAGE_KEY, JSON.stringify(preferences(true, true)));
  consent.updateConsentPreferences(preferences(true, true));
  assert.equal(late.fakeWindow.reloads, 1);
  assert.deepEqual(sent, []);
  globalThis.window = initial.fakeWindow;
  globalThis.document = initial.fakeDocument;
});

test('77. Solo eloraculodorado.com y www usan los IDs de producción; otros subdominios no los heredan', async () => {
  const { isProductionHostname } = await import('../src/config/analytics-config.ts');
  for (const host of ['eloraculodorado.com', 'www.eloraculodorado.com', 'ELORACULODORADO.COM', 'eloraculodorado.com.']) {
    assert.equal(isProductionHostname(host), true, host);
  }
  for (const host of ['staging.eloraculodorado.com', 'preview.www.eloraculodorado.com', 'eloraculodorado.com.evil.test', 'noeloraculodorado.com', 'el-oraculo-dorado.vercel.app', '127.0.0.1']) {
    assert.equal(isProductionHostname(host), false, host);
  }
  for (const [host, config, expected] of [
    ['staging.eloraculodorado.com', undefined, { environment: 'disabled', gtmId: '', ga4MeasurementId: '' }],
    ['staging.eloraculodorado.com', { environment: 'test', gtmId: 'GTM-5D328WQS', ga4MeasurementId: 'G-LRE4TXEDJE', metaPixelId: '' }, { environment: 'test', gtmId: 'GTM-5D328WQS', ga4MeasurementId: 'G-LRE4TXEDJE' }],
    ['staging.eloraculodorado.com', { environment: 'test', gtmId: 'GTM-PLPCS9KC', ga4MeasurementId: 'G-WL13R6W3FL', metaPixelId: '' }, { environment: 'test', gtmId: '', ga4MeasurementId: '' }],
    ['www.eloraculodorado.com', { environment: 'test', gtmId: 'GTM-5D328WQS', ga4MeasurementId: 'G-LRE4TXEDJE', metaPixelId: '' }, { environment: 'production', gtmId: 'GTM-PLPCS9KC', ga4MeasurementId: 'G-WL13R6W3FL' }],
  ]) {
    const browser = makeWindow();
    browser.fakeWindow.location.hostname = host;
    if (config) browser.fakeWindow.__ORACULO_ANALYTICS_CONFIG__ = config;
    globalThis.window = browser.fakeWindow;
    const { getAnalyticsRuntimeConfig } = await import(`../src/config/analytics-config.ts?host-${host}-${config?.gtmId ?? 'none'}`);
    const { environment, gtmId, ga4MeasurementId } = getAnalyticsRuntimeConfig();
    assert.deepEqual({ environment, gtmId, ga4MeasurementId }, expected, `${host} ${config?.gtmId ?? 'sin configuración'}`);
  }
  globalThis.window = initial.fakeWindow;
});

test('78. Vercel envía las cabeceras de seguridad y la CSP sigue solo en Report-Only', async () => {
  const vercel = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
  const rule = vercel.headers.find(({ source }) => source === '/(.*)');
  const header = (key) => rule.headers.find((entry) => entry.key === key)?.value;
  assert.equal(header('X-Content-Type-Options'), 'nosniff');
  assert.equal(header('Referrer-Policy'), 'strict-origin-when-cross-origin');
  assert.equal(header('X-Frame-Options'), 'DENY');
  assert.ok(header('Content-Security-Policy-Report-Only'));
  assert.equal(header('Content-Security-Policy'), undefined);
  const permissions = Object.fromEntries(header('Permissions-Policy').split(', ').map((entry) => entry.split('=')));
  for (const feature of ['camera', 'microphone', 'geolocation', 'payment', 'usb']) assert.equal(permissions[feature], '()', feature);
  assert.equal(permissions.fullscreen, '(self)');
  // Features Chrome no longer recognises would only print console warnings.
  for (const feature of ['interest-cohort', 'browsing-topics', 'attribution-reporting', 'run-ad-auction']) {
    assert.equal(feature in permissions, false, feature);
  }
});

test('79. Títulos de hasta 60 caracteres, descripciones de hasta 155 y logotipo ligero solo en la interfaz', async () => {
  const { default: es } = await import('../src/i18n/es.ts');
  const manifest = JSON.parse(await readFile(new URL('../src/i18n/routeManifest.json', import.meta.url), 'utf8'));
  const unlisted = Object.keys(manifest.unlistedRoutes ?? {});
  const pages = Object.entries(es.seo);
  // The 12 canonical pages plus the unlisted ones; every one keeps the length limits.
  assert.equal(pages.filter(([page]) => !unlisted.includes(page)).length, 12);
  assert.equal(pages.length, 12 + unlisted.length);
  for (const [page, { title, description }] of pages) {
    assert.ok(title.length <= 60, `${page}: título de ${title.length}`);
    assert.ok(description.length >= 100 && description.length <= 155, `${page}: descripción de ${description.length}`);
  }
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  for (const match of html.matchAll(/(?:name="description"|property="og:description"|name="twitter:description")\s+content="([^"]+)"/g)) {
    assert.equal(match[1], es.seo.home.description);
  }
  const source = (path) => readFile(new URL(`../src/${path}`, import.meta.url), 'utf8');
  assert.match(await source('components/BrandMark.tsx'), /src="\/brand-mark-small\.webp"/);
  assert.match(await source('components/TarotDraw.tsx'), /src="\/brand-mark-small\.webp"/);
  assert.match(await source('seo/metadata.ts'), /new URL\('\/brand-mark\.webp'/);
  const { size: small } = await stat(new URL('../public/brand-mark-small.webp', import.meta.url));
  const { size: original } = await stat(new URL('../public/brand-mark.webp', import.meta.url));
  assert.ok(small < 30000 && small < original / 4, `${small} frente a ${original}`);
});

test('80. Las páginas no listadas se prerenderizan con noindex y quedan fuera del menú y del sitemap', async () => {
  const manifest = JSON.parse(await readFile(new URL('../src/i18n/routeManifest.json', import.meta.url), 'utf8'));
  assert.deepEqual(manifest.unlistedRoutes, { analyticsTool: '/es/oraculo-analytics/' });
  const { default: es } = await import('../src/i18n/es.ts');
  assert.ok(es.seo.analyticsTool.title.length <= 60);
  const source = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');
  const [sitemap, prerender, header, footer, metadata, paths] = await Promise.all([
    source('scripts/generate-sitemap.mjs'), source('scripts/prerender.mjs'),
    source('src/components/Header.tsx'), source('src/components/Footer.tsx'),
    source('src/seo/metadata.ts'), source('src/i18n/paths.ts'),
  ]);
  // noindex for unlisted pages, the usual robots value for the rest, and no breadcrumb.
  assert.match(metadata, /content: unlisted \? 'noindex,follow' : 'index,follow,max-image-preview:large'/);
  assert.match(metadata, /if \(page !== 'home' && !unlisted\)/);
  assert.match(paths, /routeManifest\.unlistedRoutes/);
  assert.doesNotMatch(sitemap, /unlistedRoutes/);
  assert.match(prerender, /manifest\.unlistedRoutes/);
  for (const file of [header, footer]) assert.doesNotMatch(file, /analyticsTool|oraculo-analytics/);
});
