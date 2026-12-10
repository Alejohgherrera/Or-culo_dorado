import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageMetadata from '../components/PageMetadata';
import ServiceCard from '../components/ServiceCard';
import { contactConfig, whatsappUrlWithMessage } from '../config/contact';
import { useLocale } from '../i18n/LocaleContext';
import type { ServiceKey } from '../i18n/types';

const relatedServices: Record<ServiceKey, ServiceKey[]> = {
  spiritual: ['tarot', 'harmony', 'cleansing'],
  tarot: ['spiritual', 'cleansing', 'harmony'],
  sweetening: ['love', 'spiritual', 'harmony'],
  love: ['sweetening', 'tarot', 'spiritual'],
  cleansing: ['harmony', 'spiritual', 'tarot'],
  harmony: ['cleansing', 'spiritual', 'tarot'],
  despojos: ['cleansing', 'spiritual', 'harmony'],
};

export default function ServiceDetailPage({ serviceKey }: { serviceKey: ServiceKey }) {
  const { t, pathFor } = useLocale();
  const whatsappUrl = whatsappUrlWithMessage(t.shared.whatsappMessage);
  const service = t.services.items[serviceKey];
  const detail = t.serviceDetails[serviceKey];

  return (
    <>
      <PageMetadata page={serviceKey} />
      <section className="page-hero">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container page-hero-content">
          <span className="eyebrow">{t.services.eyebrow}</span>
          <h1>{service.title}</h1>
          <p>{detail.intro}</p>
        </div>
      </section>

      <section aria-label={service.title} className="section service-detail-section">
        <div className="container service-detail-layout">
          <div className="service-detail-content">
            {detail.sections.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                <p>{section.body}</p>
                <ul>
                  {section.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </section>
            ))}
          </div>

          <aside className="service-detail-aside">
            <h2>{detail.expectationsTitle}</h2>
            <p>{detail.expectations}</p>
            <p className="service-local-note">{detail.localNote}</p>
            <div className="service-detail-actions">
              {whatsappUrl ? (
                <a
                  className="button button-primary"
                  href={whatsappUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  <MessageCircle aria-hidden="true" size={16} />
                  {t.services.whatsappButton}
                  <ArrowUpRight aria-hidden="true" size={15} />
                </a>
              ) : (
                <>
                  <Link className="button button-primary" to={pathFor('contact')}>
                    {t.shared.contactUs}
                  </Link>
                  <p className="service-whatsapp-note">{t.contact.whatsappUnavailable}</p>
                </>
              )}
              {contactConfig.email && (
                <a
                  className="button button-ghost"
                  href={`mailto:${contactConfig.email}`}
                >
                  <Mail aria-hidden="true" size={16} />
                  {t.services.emailButton}
                  <ArrowUpRight aria-hidden="true" size={15} />
                </a>
              )}
            </div>
            <Link className="text-link" to={pathFor('faq')}>
              {t.shared.readMore} · {t.nav.faq}
            </Link>
          </aside>
        </div>
      </section>

      {detail.faqs && (
        <section aria-labelledby="service-detail-faq-title" className="section service-detail-faq-section">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">{service.title}</span>
              <h2 id="service-detail-faq-title">{t.services.detailFaqTitle}</h2>
            </div>
            <div className="service-detail-faq-list">
              {detail.faqs.map(({ question, answer }) => (
                <details className="service-detail-faq" key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="related-services-title" className="section service-related-section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">{t.services.eyebrow}</span>
            <h2 id="related-services-title">{t.services.relatedTitle}</h2>
            <p>{t.services.relatedDescription}</p>
          </div>
          <div className="service-grid">
            {relatedServices[serviceKey].map((relatedKey) => (
              <ServiceCard key={relatedKey} serviceKey={relatedKey} />
            ))}
          </div>
          <div className="section-link-row">
            <Link className="text-link" to={pathFor('services')}>
              {t.shared.viewAll}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
