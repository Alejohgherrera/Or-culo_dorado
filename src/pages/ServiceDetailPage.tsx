import { ArrowUpRight, Check, Mail, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageMetadata from '../components/PageMetadata';
import ServiceCard from '../components/ServiceCard';
import TarotDraw from '../components/TarotDraw';
import { getWhatsAppService, parseUsdAmount, trackWhatsAppClick } from '../config/analytics';
import { contactConfig, whatsappUrlWithMessage } from '../config/contact';
import { useLocale } from '../i18n/LocaleContext';
import type { ServiceKey } from '../i18n/types';

const relatedServices: Record<ServiceKey, ServiceKey[]> = {
  love: ['sweetening', 'tarot', 'cleansing'],
  sweetening: ['love', 'tarot', 'cleansing'],
  tarot: ['love', 'sweetening', 'spiritual'],
  cleansing: ['love', 'sweetening', 'tarot'],
  spiritual: ['tarot', 'cleansing', 'love'],
  prosperity: ['cleansing', 'tarot', 'spiritual'],
};

export default function ServiceDetailPage({ serviceKey }: { serviceKey: ServiceKey }) {
  const { t, pathFor } = useLocale();
  const service = t.services.items[serviceKey];
  const detail = t.serviceDetails[serviceKey];
  const whatsappUrl = whatsappUrlWithMessage(service.whatsappMessage);

  return (
    <>
      <PageMetadata page={serviceKey} />
      <section className="page-hero">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container page-hero-content">
          <span className="eyebrow">{service.title}</span>
          <h1>{detail.h1}</h1>
          <div className="service-hero-intro">
            {detail.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {serviceKey === 'tarot' && (
        <section aria-labelledby="tarot-packages-title" className="section tarot-packages-section">
          <div className="container">
            <div className="section-heading section-heading-centered">
              <span className="eyebrow">{t.tarotPackages.eyebrow}</span>
              <h2 id="tarot-packages-title">{t.tarotPackages.title}</h2>
              <p>{t.tarotPackages.description}</p>
            </div>
            <div className="tarot-packages-grid">
              {t.tarotPackages.items.map((pkg) => {
                const packageWhatsappUrl = whatsappUrlWithMessage(pkg.whatsappMessage);
                return (
                  <article
                    className={`tarot-package-card${pkg.id === 'complete' ? ' is-featured' : ''}`}
                    key={pkg.id}
                  >
                    <div className="tarot-package-header">
                      <span className="tarot-package-duration">{pkg.duration}</span>
                      <h3>{pkg.name}</h3>
                      <p className="tarot-package-price">{pkg.price}</p>
                    </div>
                    <p className="tarot-package-description">{pkg.description}</p>
                    <ul className="tarot-package-features">
                      {pkg.features.map((feature) => (
                        <li key={feature}>
                          <Check aria-hidden="true" size={15} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    {packageWhatsappUrl ? (
                      <a
                        className="button button-primary tarot-package-cta"
                        href={packageWhatsappUrl}
                        onClick={() =>
                          trackWhatsAppClick({
                            service: 'tarot',
                            placement: 'tarot_package',
                            packageName: pkg.name,
                            priceUsd: parseUsdAmount(pkg.price),
                          })}
                        rel="noreferrer"
                        target="_blank"
                      >
                        <MessageCircle aria-hidden="true" size={16} />
                        {pkg.buttonLabel}
                        <ArrowUpRight aria-hidden="true" size={15} />
                      </a>
                    ) : (
                      <Link className="button button-primary tarot-package-cta" to={pathFor('contact')}>
                        {pkg.buttonLabel}
                      </Link>
                    )}
                  </article>
                );
              })}
            </div>
            <p className="tarot-packages-note">{t.tarotPackages.note}</p>
          </div>
        </section>
      )}

      <section aria-label={service.title} className="section service-detail-section">
        <div className="container service-detail-layout">
          <div className="service-detail-content">
            {detail.sections.map((section) => {
              const ListTag = section.ordered ? 'ol' : 'ul';
              return (
                <section key={section.title}>
                  <h2>{section.title}</h2>
                  <p>{section.body}</p>
                  {section.points.length > 0 && (
                    <ListTag>
                      {section.points.map((point) => <li key={point}>{point}</li>)}
                    </ListTag>
                  )}
                </section>
              );
            })}
            <section className="service-pricing-box">
              <h2>{detail.pricingTitle}</h2>
              <p>{detail.pricingNote}</p>
            </section>
          </div>

          <aside className="service-detail-aside">
            <span className="service-price-tag">{service.priceLabel}</span>
            <h2>{detail.expectationsTitle}</h2>
            <p>{detail.expectations}</p>
            <p className="service-local-note">{detail.localNote}</p>
            <div className="service-detail-actions">
              {whatsappUrl ? (
                <a
                  className="button button-primary"
                  href={whatsappUrl}
                  onClick={() =>
                    trackWhatsAppClick({
                      service: getWhatsAppService(serviceKey),
                      placement: 'service_detail',
                    })}
                  rel="noreferrer"
                  target="_blank"
                >
                  <MessageCircle aria-hidden="true" size={16} />
                  {service.ctaLabel ?? t.services.whatsappButton}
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
              <h2 id="service-detail-faq-title">{detail.faqTitle ?? t.services.detailFaqTitle}</h2>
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

      {serviceKey === 'tarot' && <TarotDraw />}
    </>
  );
}
