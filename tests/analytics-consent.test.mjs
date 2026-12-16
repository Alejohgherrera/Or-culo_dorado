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
    location: { hostname: '127.0.0.1', protocol: 'http:', search: '' },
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

test('4. Solo Marketing concede los tres estados publicitarios pero no carga proveedores sin Pixel', () => {
  assert.deepEqual(mapGoogleConsent(preferences(false, true)), allDeniedWithMarketing());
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

test('5. Ambas categorías permiten ambos proveedores solo con configuración de prueba', () => {
  assert.deepEqual(mapGoogleConsent(preferences(true, true)), allGrantedByCategory());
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
    allDeniedWithMarketing(),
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
    allGrantedByCategory(),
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
      allDeniedWithMarketing(),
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
    'https://www.googletagmanager.com/gtm.js?id=GTM-5D328WQS',
  );
  assert.deepEqual(productionModule.getAnalyticsRuntimeConfig(), {
    environment: 'production',
    gtmId: 'GTM-5D328WQS',
    ga4MeasurementId: 'G-3C0CS42VSM',
    metaPixelId: '',
  });
  const productionEvent = productionHost.fakeWindow.dataLayer.find(
    (entry) => entry?.event === 'oraculo_analytics_config',
  );
  assert.equal(productionEvent.oraculo_test_mode, false);
  assert.equal(productionEvent.ga4_measurement_id, 'G-3C0CS42VSM');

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
  assert.deepEqual(withPixel.gtagCalls[1], ['consent', 'update', allDeniedWithMarketing()]);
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
    gtmId: 'GTM-5D328WQS',
    ga4MeasurementId: 'G-3C0CS42VSM',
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
  const expected = '?utm_source=google&utm_campaign=navidad&utm_id=12345678901&gclid=Cj0abc_123-x';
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

function allDeniedWithMarketing() {
  return {
    ...allDenied,
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'granted',
  };
}

function allGrantedByCategory() {
  return {
    analytics_storage: 'granted',
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'granted',
  };
}
