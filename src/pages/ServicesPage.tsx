import { Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageMetadata from '../components/PageMetadata';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import { trackWhatsAppClick } from '../config/analytics';
import { contactConfig, whatsappUrlWithMessage } from '../config/contact';
import { useLocale } from '../i18n/LocaleContext';
import type { ServiceKey } from '../i18n/types';

const serviceKeys: ServiceKey[] = [
  'love',
  'sweetening',
  'tarot',
  'cleansing',
  'spiritual',
];

export default function ServicesPage() {
  const { t, pathFor } = useLocale();
  const whatsappUrl = whatsappUrlWithMessage(t.shared.whatsappMessage);

  return (
    <>
      <PageMetadata page="services" />
      <section className="page-hero">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container page-hero-content">
          <span className="eyebrow">{t.services.eyebrow}</span>
          <h1>{t.services.title}</h1>
          <p>{t.services.intro}</p>
        </div>
      </section>
      <section className="section services-catalog-section">
        <div className="container">
          <SectionHeading
            centered
            description={t.services.catalogDescription}
            eyebrow={t.services.eyebrow}
            title={t.services.catalogTitle}
          />
          <div className="service-grid service-catalog-grid">
            {serviceKeys.map((key, index) => (
              <ServiceCard index={index} key={key} serviceKey={key} variant="visual" />
            ))}
          </div>
          <p className="ethical-disclaimer">{t.services.disclaimer}</p>
        </div>
      </section>
      <section className="closing-cta closing-cta-compact">
        <span className="eyebrow">{t.brand.name}</span>
        <h2>{t.services.closingTitle}</h2>
        <p>{t.services.closingDescription}</p>
        <div className="closing-cta-actions">
          {whatsappUrl ? (
            <a
              className="button button-primary"
              href={whatsappUrl}
              onClick={(event) =>
                trackWhatsAppClick(
                  { service: 'general', placement: 'services_closing' },
                  event.currentTarget,
                )}
              rel="noreferrer"
              target="_blank"
            >
              {t.services.guideButton}
            </a>
          ) : (
            <Link className="button button-primary" to={pathFor('contact')}>
              {t.services.guideButton}
            </Link>
          )}
          {contactConfig.email && (
            <a className="button button-ghost" href={`mailto:${contactConfig.email}`}>
              <Mail aria-hidden="true" size={16} />
              {t.services.emailButton}
            </a>
          )}
        </div>
        {!whatsappUrl && (
          <p className="services-whatsapp-note">{t.contact.whatsappUnavailable}</p>
        )}
      </section>
    </>
  );
}
