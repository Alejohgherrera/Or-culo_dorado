const cleanPhoneNumber = (value: string | undefined) => (value ?? '').replace(/\D/g, '');
// Public business number used when VITE_WHATSAPP_NUMBER is unavailable or invalid.
const OFFICIAL_WHATSAPP_NUMBER = '15205981736';
const configuredWhatsappNumber = cleanPhoneNumber(import.meta.env.VITE_WHATSAPP_NUMBER);
const isValidWhatsappNumber =
  configuredWhatsappNumber.length >= 8 && configuredWhatsappNumber.length <= 15;

const providedSocialLinks = {
  facebookUrl: 'https://www.facebook.com/share/1FbJR8VuSg/?mibextid=wwXIfr',
  instagramUrl: 'https://www.instagram.com/oraculodorado_oficial?avpt=dTd1NzVqbHoyYzF1&utm_source=qr',
};

const OFFICIAL_CONTACT_EMAIL = 'el.oraculo.dorado.1@gmail.com';

export const contactConfig = {
  whatsappNumber: isValidWhatsappNumber ? configuredWhatsappNumber : OFFICIAL_WHATSAPP_NUMBER,
  email: import.meta.env.VITE_CONTACT_EMAIL?.trim() || OFFICIAL_CONTACT_EMAIL,
  facebookUrl: import.meta.env.VITE_FACEBOOK_URL?.trim() || providedSocialLinks.facebookUrl,
  instagramUrl: import.meta.env.VITE_INSTAGRAM_URL?.trim() || providedSocialLinks.instagramUrl,
};

export const whatsappUrlWithMessage = (message: string) =>
  `https://wa.me/${contactConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
