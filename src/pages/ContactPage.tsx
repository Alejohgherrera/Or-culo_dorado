import { ArrowUpRight, Facebook, Instagram, Mail, MessageCircle } from 'lucide-react';
import PageMetadata from '../components/PageMetadata';
import ContactForm from '../components/ContactForm';
import { trackWhatsAppClick } from '../config/analytics';
import { contactConfig, whatsappUrlWithMessage } from '../config/contact';
import { useLocale } from '../i18n/LocaleContext';

export default function ContactPage() {
  const { t } = useLocale();
  const whatsappUrl = whatsappUrlWithMessage(t.shared.whatsappMessage);

  return (
    <>
      <PageMetadata page="contact" />
      <section className="page-hero">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container page-hero-content">
          <span className="eyebrow">{t.contact.eyebrow}</span>
          <h1>{t.contact.title}</h1>
          <p>{t.contact.intro}</p>
        </div>
      </section>
      <section className="section contact-section">
        <div className="container contact-layout">
          <div className="contact-form-panel">
            <h2>{t.contact.formTitle}</h2>
            <ContactForm />
          </div>
          <aside className="contact-aside">
            <h2>{t.contact.channelsTitle}</h2>
            <p>{t.contact.channelsDescription}</p>
            <a
              className={`contact-channel${!whatsappUrl ? ' is-disabled' : ''}`}
              href={whatsappUrl}
              onClick={(event) => {
                if (!whatsappUrl) {
                  event.preventDefault();
                  return;
                }
                trackWhatsAppClick(
                  { service: 'general', placement: 'contact' },
                  event.currentTarget,
                );
              }}
              rel="noreferrer"
              target="_blank"
              aria-disabled={!whatsappUrl}
            >
              <span className="channel-icon"><MessageCircle size={19} /></span>
              <span>
                <strong>{t.shared.whatsapp}</strong>
                <small>{whatsappUrl ? t.shared.consultation : t.contact.whatsappUnavailable}</small>
              </span>
              <ArrowUpRight size={16} />
            </a>
            <a
              className={`contact-channel${!contactConfig.email ? ' is-disabled' : ''}`}
              href={contactConfig.email ? `mailto:${contactConfig.email}` : undefined}
              onClick={(event) => !contactConfig.email && event.preventDefault()}
              aria-disabled={!contactConfig.email}
            >
              <span className="channel-icon"><Mail size={19} /></span>
              <span>
                <strong>{contactConfig.email || t.contact.email}</strong>
                <small>{contactConfig.email ? t.shared.contactUs : t.contact.socialUnavailable}</small>
              </span>
              {contactConfig.email && <ArrowUpRight size={16} />}
            </a>
            <a
              className={`contact-channel${!contactConfig.instagramUrl ? ' is-disabled' : ''}`}
              href={contactConfig.instagramUrl || undefined}
              onClick={(event) => !contactConfig.instagramUrl && event.preventDefault()}
              rel="noreferrer"
              target="_blank"
              aria-disabled={!contactConfig.instagramUrl}
            >
              <span className="channel-icon"><Instagram size={19} /></span>
              <span>
                <strong>{t.footer.socialInstagram}</strong>
                <small>{contactConfig.instagramUrl ? t.shared.contactUs : t.contact.socialUnavailable}</small>
              </span>
              {contactConfig.instagramUrl && <ArrowUpRight size={16} />}
            </a>
            <a
              className="contact-channel"
              href={contactConfig.facebookUrl}
              rel="noreferrer"
              target="_blank"
            >
              <span className="channel-icon"><Facebook size={19} /></span>
              <span>
                <strong>{t.footer.socialFacebook}</strong>
                <small>{t.shared.contactUs}</small>
              </span>
              <ArrowUpRight size={16} />
            </a>
            <div className="contact-aside-note">
              <span aria-hidden="true">✦</span>
              {t.shared.ethicalNote}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
