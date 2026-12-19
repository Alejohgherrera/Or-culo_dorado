// Keeps personal data that arrives in a URL away from analytics. GA4's
// automatic events read the address bar on their own, so filtering only the
// events sent by the application is not enough.

const MAX_ATTRIBUTION_VALUE_LENGTH = 300;
const EMAIL_PATTERN = /[^\s@/]+@[^\s@/]+/;
// "+" or its decoded form (a leading space) followed by a phone number.
const INTERNATIONAL_PHONE_PATTERN = /^\s*[+\s][\d\s().-]{8,}$/;
// A phone number inside a longer text, with or without separators.
const EMBEDDED_PHONE_PATTERN = /(?:\+|\b)\d(?:[\s().-]*\d){8,14}\b/;

// Names that identify a person regardless of how the value looks.
const PERSONAL_PARAMETERS = new Set([
  'email', 'e-mail', 'mail', 'correo', 'user_email',
  'phone', 'telephone', 'tel', 'telefono', 'teléfono', 'mobile', 'movil', 'móvil',
  'celular', 'whatsapp', 'wa', 'phone_number',
  'name', 'first_name', 'last_name', 'firstname', 'lastname', 'fullname', 'full_name',
  'nombre', 'nombres', 'apellido', 'apellidos', 'username',
  'address', 'direccion', 'dirección', 'birthdate', 'dob', 'fecha_nacimiento',
  'message', 'mensaje', 'text', 'body', 'subject', 'password', 'token',
]);

// GA4 turns these into view_search_results events. The site has no search, so
// they can only carry free text typed elsewhere.
const SEARCH_PARAMETERS = new Set(['q', 's', 'search', 'query', 'keyword']);

// Google Tag Manager preview parameters. Their values are machine-made and can
// look like a phone number (gtm_debug is a timestamp in milliseconds), so each
// one is kept only when it has the exact shape Google gives it. Any other value
// goes through the same checks as the rest of the query string.
const GTM_PREVIEW_VALUES: Readonly<Record<string, RegExp>> = {
  gtm_debug: /^1\d{12}$/,
  gtm_auth: /^(?=.*[A-Za-z])[\w-]{16,40}$/,
  gtm_preview: /^env-\d+$/,
};

const isGtmPreviewValue = (name: string, value: string) =>
  Object.hasOwn(GTM_PREVIEW_VALUES, name) && GTM_PREVIEW_VALUES[name].test(value);

// Google Ads campaign number. It has as many digits as a phone number, so it is
// kept in the address bar for Google Ads but is never part of what GA4 receives.
const GOOGLE_ADS_CAMPAIGN_ID = /^\d{1,20}$/;

const isTechnicalValue = (name: string, value: string) =>
  isGtmPreviewValue(name, value) ||
  (name === 'gad_campaignid' && GOOGLE_ADS_CAMPAIGN_ID.test(value));

const decode = (value: string) => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

// Campaign values: plain digit strings are kept because IDs are often numeric.
export const isPersonalAttributionValue = (value: string) => {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > MAX_ATTRIBUTION_VALUE_LENGTH) return true;
  if (EMAIL_PATTERN.test(decode(trimmed))) return true;
  if (INTERNATIONAL_PHONE_PATTERN.test(value)) {
    const digits = value.replace(/\D/g, '');
    return digits.length >= 8 && digits.length <= 15;
  }
  return false;
};

// Stricter check for what GA4 receives. Bare digits that could be a phone number
// are dropped too, even though a numeric campaign ID may look the same. Click
// IDs are opaque and may contain digit groups, so only a whole value counts.
export const looksLikePhoneNumber = (name: string, value: string) => {
  const decoded = decode(value).trim();
  if (name.startsWith('utm_')) return EMBEDDED_PHONE_PATTERN.test(decoded);
  const digits = decoded.replace(/\D/g, '');
  return /^[+\d\s().-]+$/.test(decoded) && digits.length >= 9 && digits.length <= 15;
};

const containsPersonalData = (value: string) => {
  const decoded = decode(value);
  return EMAIL_PATTERN.test(decoded) || EMBEDDED_PHONE_PATTERN.test(decoded);
};

export const redactPersonalPath = (path: string) =>
  path
    .split('/')
    .map((segment) => (containsPersonalData(segment) ? 'redacted' : segment))
    .join('/');

// Query strings and fragments of the referrer are never needed for attribution.
export const sanitizeReferrer = (referrer: string | undefined) => {
  if (!referrer) return undefined;
  try {
    const url = new URL(referrer);
    // GA4 attributes visits from Android apps by package name.
    if (url.protocol === 'android-app:') return `android-app://${url.host}/`;
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return undefined;
    return `${url.origin}${redactPersonalPath(url.pathname)}`;
  } catch {
    return undefined;
  }
};

// Removes only personal parameters and keeps everything else untouched.
export const stripPersonalSearch = (
  search: string,
  attributionParameters: readonly string[],
) => {
  const parameters = new URLSearchParams(search);
  const removed = [...new Set(parameters.keys())].filter((key) => {
    const name = key.toLowerCase();
    if (PERSONAL_PARAMETERS.has(name) || SEARCH_PARAMETERS.has(name)) return true;
    const isPersonal = attributionParameters.includes(name)
      ? isPersonalAttributionValue
      : containsPersonalData;
    return containsPersonalData(key) || parameters.getAll(key).some((value) => !isTechnicalValue(name, value) && isPersonal(value));
  });
  if (removed.length === 0) return search;
  removed.forEach((key) => parameters.delete(key));
  const query = parameters.toString();
  return query ? `?${query}` : '';
};

export const stripPersonalHash = (hash: string) => (containsPersonalData(hash) ? '' : hash);
