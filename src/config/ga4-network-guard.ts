// GA4 batches events for a few seconds before sending them, and flushes the
// batch when the page closes. Its opt-out flag only stops new events, so hits
// queued just before a revocation would still leave afterwards. This guard
// drops them. Every other request goes through untouched.

const GOOGLE_HOST_PATTERN = /(^|\.)(google-analytics\.com|analytics\.google\.com|google\.com|doubleclick\.net)$/;

export const isGa4MeasurementUrl = (input: unknown) => {
  try {
    const value = typeof Request !== 'undefined' && input instanceof Request ? input.url : String(input);
    const { hostname, pathname } = new URL(value, 'https://localhost');
    return pathname.endsWith('/collect') && GOOGLE_HOST_PATTERN.test(hostname);
  } catch {
    return false;
  }
};

let installed = false;

// Installed right before GTM is inserted, so Google's scripts can only ever
// reach the guarded functions. Visitors who never accept keep native ones.
export const installGa4NetworkGuard = (isBlocked: () => boolean) => {
  if (installed || typeof window === 'undefined') return;
  installed = true;
  const shouldDrop = (input: unknown) => isBlocked() && isGa4MeasurementUrl(input);

  if (typeof window.fetch === 'function') {
    const nativeFetch = window.fetch.bind(window);
    window.fetch = (input, init) =>
      shouldDrop(input)
        ? Promise.resolve(new Response(null, { status: 204 }))
        : nativeFetch(input, init);
  }

  const { navigator } = window;
  if (typeof navigator?.sendBeacon === 'function') {
    const nativeSendBeacon = navigator.sendBeacon.bind(navigator);
    navigator.sendBeacon = (url, data) => shouldDrop(url) || nativeSendBeacon(url, data);
  }
};
