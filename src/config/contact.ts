const cleanPhoneNumber = (value: string | undefined) => (value ?? '').replace(/\D/g, '');

const providedSocialLinks = {
  facebookUrl: 'https://www.facebook.com/share/1FbJR8VuSg/?mibextid=wwXIfr',
  instagramUrl: 'https://www.instagram.com/oraculodorado_oficial?avpt=dTd1NzVqbHoyYzF1&utm_source=qr',
};

const OFFICIAL_CONTACT_EMAIL = 'el.oraculo.dorado.1@gmail.com';

export const contactConfig = {
  whatsappNumber: cleanPhoneNumber(import.meta.env.VITE_WHATSAPP_NUMBER),
  email: import.meta.env.VITE_CONTACT_EMAIL?.trim() || OFFICIAL_CONTACT_EMAIL,
  facebookUrl: import.meta.env.VITE_FACEBOOK_URL?.trim() || providedSocialLinks.facebookUrl,
  instagramUrl: import.meta.env.VITE_INSTAGRAM_URL?.trim() || providedSocialLinks.instagramUrl,
};

export const whatsappUrlWithMessage = (message: string) => contactConfig.whatsappNumber
  ? `https://wa.me/${contactConfig.whatsappNumber}?text=${encodeURIComponent(message)}`
  : undefined;
