import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { isMarketingAvailable } from '../config/analytics-config';
import {
  clearConsentPreferences,
  getCurrentConsentPreferences,
  readConsentPreferences,
  subscribeToConsentStorage,
  updateConsentPreferences,
  writeConsentPreferences,
  type ConsentPreferences,
} from '../config/consent';

type ConsentView = 'banner' | 'preferences' | null;

interface CookieConsentContextValue {
  preferences: ConsentPreferences | null;
  openPreferences: () => void;
}

const CookieConsentContext = createContext<CookieConsentContextValue | null>(null);

const deniedOptionalPreferences = (): ConsentPreferences => ({
  necessary: true,
  analytics: false,
  marketing: false,
});

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<ConsentPreferences | null>(
    () => getCurrentConsentPreferences(),
  );
  const [ready, setReady] = useState(false);
  const [view, setView] = useState<ConsentView>(null);
  const [draft, setDraft] = useState<ConsentPreferences>(
    () => getCurrentConsentPreferences() ?? deniedOptionalPreferences(),
  );
  const [storageError, setStorageError] = useState(false);
  const panelRef = useRef<HTMLElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  // Where the keyboard focus goes once the new view is on screen.
  const pendingFocusRef = useRef<'dialog' | 'opener' | null>(null);
  // Marketing stays hidden (and denied) until a Meta Pixel is configured for
  // this environment. The panels only render on the client, after mount.
  const marketingAvailable = isMarketingAvailable();

  useEffect(() => {
    const stored = readConsentPreferences();
    updateConsentPreferences(stored);
    setPreferences(stored);
    setDraft(stored ?? deniedOptionalPreferences());
    setView(stored ? null : 'banner');
    setReady(true);
  }, []);

  useEffect(() => {
    return subscribeToConsentStorage((next) => {
      setPreferences(next);
      setDraft(next ?? deniedOptionalPreferences());
      setView(next ? null : 'banner');
    });
  }, []);

  useEffect(() => {
    const target = pendingFocusRef.current;
    pendingFocusRef.current = null;
    if (target === 'dialog') {
      panelRef.current?.focus({ preventScroll: true });
    } else if (target === 'opener') {
      // "Personalizar" disappears with the notice: use its new instance or, if
      // the notice is closed too, the main content.
      const opener = openerRef.current?.isConnected
        ? openerRef.current
        : panelRef.current?.querySelector<HTMLElement>('[data-open-preferences]') ??
          document.getElementById('main-content');
      openerRef.current = null;
      opener?.focus({ preventScroll: true });
    }
  }, [view]);

  // Escape closes the preferences without changing the saved choice. It does not
  // dismiss the first notice, which needs an answer.
  useEffect(() => {
    if (view !== 'preferences') return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      event.preventDefault();
      cancelPreferences();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  });

  const save = (next: ConsentPreferences) => {
    const previous = getCurrentConsentPreferences() ?? preferences;
    const revoking = Boolean(
      (previous?.analytics && !next.analytics) ||
      (previous?.marketing && !next.marketing),
    );

    // Apply withdrawals synchronously; newly granted categories are not enabled
    // until the updated preference has been persisted successfully.
    if (revoking) {
      updateConsentPreferences({
        necessary: true,
        analytics: Boolean(previous?.analytics && next.analytics),
        marketing: Boolean(previous?.marketing && next.marketing),
      });
    }

    if (!writeConsentPreferences(next)) {
      clearConsentPreferences();
      updateConsentPreferences(null);
      setPreferences(null);
      setDraft(deniedOptionalPreferences());
      setStorageError(true);
      if (view !== 'preferences') pendingFocusRef.current = 'dialog';
      setView('preferences');
      return;
    }

    if (!revoking || next.analytics || next.marketing) {
      updateConsentPreferences(next);
    }
    setStorageError(false);
    pendingFocusRef.current = 'opener';
    setView(null);
    setPreferences(next);
  };

  const openPreferences = () => {
    setDraft(preferences ?? deniedOptionalPreferences());
    setStorageError(false);
    if (view === 'preferences') {
      panelRef.current?.focus({ preventScroll: true });
      return;
    }
    openerRef.current = document.activeElement as HTMLElement | null;
    pendingFocusRef.current = 'dialog';
    setView('preferences');
  };

  const cancelPreferences = () => {
    setStorageError(false);
    pendingFocusRef.current = 'opener';
    setView(preferences ? null : 'banner');
  };

  const rejectOptional = () => save(deniedOptionalPreferences());
  const acceptAll = () =>
    save({ necessary: true, analytics: true, marketing: marketingAvailable });
  const saveDraft = () =>
    save({ ...draft, necessary: true, marketing: marketingAvailable && draft.marketing });

  return (
    <CookieConsentContext.Provider value={{ preferences, openPreferences }}>
      {/* Before the page content, so the keyboard reaches the panels first. */}
      {ready && view === 'banner' && (
        <section className="cookie-consent-panel cookie-consent-banner" ref={panelRef} aria-label="Preferencias de privacidad">
          <div className="cookie-consent-copy">
            <h2>Tu privacidad importa</h2>
            <p>
              {marketingAvailable
                ? 'Las cookies y etiquetas opcionales de analítica (Google Analytics) y de marketing de Meta (Facebook e Instagram) permanecen desactivadas hasta que elijas. Puedes aceptar, rechazar o personalizar las categorías.'
                : 'Usamos analítica opcional (Google Analytics mediante Google Tag Manager) para saber qué páginas se visitan, cómo se usan (por ejemplo, desplazamiento y uso del formulario, sin su contenido) y cuántas personas nos contactan por WhatsApp. Permanece desactivada hasta que elijas. Puedes aceptarla, rechazarla o revisar los detalles.'}
            </p>
          </div>
          {storageError && (
            <p className="cookie-consent-error" role="alert">
              No pudimos guardar tu elección. Las etiquetas opcionales seguirán desactivadas.
            </p>
          )}
          <div className="cookie-consent-actions">
            <button className="cookie-consent-button cookie-consent-primary" onClick={acceptAll} type="button">
              Aceptar opcionales
            </button>
            <button className="cookie-consent-button" onClick={rejectOptional} type="button">
              Rechazar opcionales
            </button>
            <button className="cookie-consent-button cookie-consent-text-button" data-open-preferences onClick={openPreferences} type="button">
              Personalizar
            </button>
          </div>
        </section>
      )}
      {ready && view === 'preferences' && (
        <section className="cookie-consent-panel cookie-consent-preferences" ref={panelRef} role="dialog" aria-labelledby="cookie-consent-title" aria-modal="false" tabIndex={-1}>
          <h2 id="cookie-consent-title">Preferencias de cookies</h2>
          <p>
            La elección se guarda solo en este navegador. Puedes cambiarla o retirarla
            más tarde desde el enlace de preferencias del pie de página.
          </p>
          <div className="cookie-consent-categories">
            <label className="cookie-consent-category">
              <input checked disabled type="checkbox" />
              <span>
                <strong>Necesarias</strong>
                <small>Recuerdan tu elección para aplicar tus preferencias.</small>
              </span>
            </label>
            <label className="cookie-consent-category">
              <input
                checked={draft.analytics}
                onChange={(event) => setDraft((current) => ({ ...current, analytics: event.target.checked }))}
                type="checkbox"
              />
              <span>
                <strong>Analítica</strong>
                <small>Permite medir visitas, clics de WhatsApp e interacciones automáticas (desplazamiento, formularios, búsquedas, descargas y vídeos) mediante GA4.</small>
              </span>
            </label>
            {marketingAvailable && (
              <label className="cookie-consent-category">
                <input
                  checked={draft.marketing}
                  onChange={(event) => setDraft((current) => ({ ...current, marketing: event.target.checked }))}
                  type="checkbox"
                />
                <span>
                  <strong>Marketing de Meta</strong>
                  <small>Permite que Meta (Facebook e Instagram) registre las visitas al sitio. No autoriza servicios publicitarios de Google.</small>
                </span>
              </label>
            )}
          </div>
          {storageError && (
            <p className="cookie-consent-error" role="alert">
              No pudimos guardar tu elección. Las etiquetas opcionales seguirán desactivadas.
            </p>
          )}
          <div className="cookie-consent-actions">
            <button className="cookie-consent-button cookie-consent-primary" onClick={saveDraft} type="button">
              Guardar preferencias
            </button>
            <button className="cookie-consent-button" onClick={rejectOptional} type="button">
              Rechazar opcionales
            </button>
            <button className="cookie-consent-button cookie-consent-text-button" onClick={cancelPreferences} type="button">
              Cancelar
            </button>
          </div>
        </section>
      )}
      {children}
    </CookieConsentContext.Provider>
  );
}

export function useCookieConsent() {
  const context = useContext(CookieConsentContext);
  if (!context) throw new Error('useCookieConsent must be used within CookieConsentProvider');
  return context;
}
