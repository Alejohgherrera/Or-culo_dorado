import {
  ArrowUpRight,
  BadgeCheck,
  Check,
  Clock,
  Globe,
  HeartHandshake,
  Mail,
  MessageCircle,
  MessagesSquare,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import FloatingWhatsApp from './FloatingWhatsApp';
import PageMetadata from './PageMetadata';
import RelatedServices from './RelatedServices';
import { getWhatsAppService, trackWhatsAppClick } from '../config/analytics';
import { contactConfig, whatsappUrlWithMessage } from '../config/contact';
import { useLocale } from '../i18n/LocaleContext';
import type { LoveCta } from '../i18n/types';

// Every WhatsApp button on this page records the same event as the button the
// page had before: service "amarres", placement "service_detail".
const trackLoveWhatsAppClick = () =>
  trackWhatsAppClick({ service: getWhatsAppService('love'), placement: 'service_detail' });

const commitmentIcons: LucideIcon[] = [Sparkles, HeartHandshake, MessagesSquare, Globe, Clock, BadgeCheck];

// The floating button hides while the hero or the final call to action is on
// screen: the hero has its own button, and on small phones the floating button
// would cover the hero text.
const HERO_ID = 'love-hero';
const FINAL_CTA_ID = 'love-final-cta';

function LoveWhatsAppButton({ cta }: { cta: LoveCta }) {
  const { t, pathFor } = useLocale();
  const href = whatsappUrlWithMessage(cta.message);

  if (!href) {
    return (
      <Link className="button button-primary" to={pathFor('contact')}>
        {t.shared.contactUs}
      </Link>
    );
  }

  return (
    <a
      className="button button-primary love-cta-button"
      href={href}
      onClick={trackLoveWhatsAppClick}
      rel="noreferrer"
      target="_blank"
    >
      <MessageCircle aria-hidden="true" size={16} />
      {cta.label}
      <ArrowUpRight aria-hidden="true" size={15} />
    </a>
  );
}

export default function LoveLanding() {
  const { t, pathForService } = useLocale();
  const page = t.loveLanding;
  const service = t.services.items.love;
  const floatingHref = whatsappUrlWithMessage(page.hero.cta.message);

  return (
    <>
      <PageMetadata page="love" />

      {/* 1. Hero */}
      <section className="page-hero love-hero" id={HERO_ID}>
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container page-hero-content">
          <span className="eyebrow">{page.eyebrow}</span>
          <h1>{page.hero.title}</h1>
          <div className="service-hero-intro">
            {page.hero.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul className="love-highlights">
            {page.hero.highlights.map((highlight) => (
              <li key={highlight}>
                <Check aria-hidden="true" size={15} />
                {highlight}
              </li>
            ))}
          </ul>
          <div className="love-hero-actions">
            <LoveWhatsAppButton cta={page.hero.cta} />
          </div>
        </div>
      </section>

      {/* 2. Situations */}
      <section aria-labelledby="love-situations-title" className="section love-section">
        <div className="container">
          <div className="section-heading section-heading-centered love-heading">
            <span className="eyebrow">{service.title}</span>
            <h2 id="love-situations-title">{page.situations.title}</h2>
            <p>{page.situations.intro}</p>
          </div>
          <div className="love-card-grid love-situations-grid">
            {page.situations.items.map((item) => (
              <article className="love-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <div className="love-closing">
            {page.situations.closing.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <LoveWhatsAppButton cta={page.situations.cta} />
          </div>
        </div>
      </section>

      {/* 3. Spiritual work, with the definition of amarres de amor */}
      <section aria-labelledby="love-works-title" className="section love-section love-section-alt">
        <div className="container">
          <div className="section-heading section-heading-centered love-heading">
            <span className="eyebrow">{service.title}</span>
            <h2 id="love-works-title">{page.works.title}</h2>
            <p>{page.works.intro}</p>
          </div>
          <div className="love-definition">
            <h3>{page.works.definition.title}</h3>
            <p>{page.works.definition.body}</p>
            <ul>
              {page.works.definition.points.map((point) => (
                <li key={point}>
                  <Check aria-hidden="true" size={15} />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="love-card-grid love-works-grid">
            {page.works.items.map((item) => (
              <article className="love-card love-work-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                {item.service && (
                  <Link className="text-link" to={pathForService(item.service)}>
                    {t.services.viewServicePrefix} {t.services.items[item.service].title.toLocaleLowerCase('es')}
                    <ArrowUpRight aria-hidden="true" size={15} />
                  </Link>
                )}
              </article>
            ))}
          </div>
          <div className="love-closing">
            <p>{page.works.closing}</p>
            <LoveWhatsAppButton cta={page.works.cta} />
          </div>
        </div>
      </section>

      {/* 4. Process */}
      <section aria-labelledby="love-process-title" className="section love-section">
        <div className="container">
          <div className="section-heading section-heading-centered love-heading">
            <span className="eyebrow">{service.title}</span>
            <h2 id="love-process-title">{page.process.title}</h2>
            <p>{page.process.intro}</p>
          </div>
          <ol className="love-steps">
            {page.process.steps.map((step, index) => (
              <li className="love-step" key={step.title}>
                <span className="love-step-number" aria-hidden="true">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
          <div className="love-closing">
            <p className="love-closing-strong">{page.process.closing}</p>
            <LoveWhatsAppButton cta={page.process.cta} />
          </div>
        </div>
      </section>

      {/* 5. Price and payment */}
      <section aria-labelledby="love-pricing-title" className="section love-section love-section-alt">
        <div className="container love-pricing">
          <div className="love-pricing-copy">
            <span className="eyebrow">{service.priceLabel}</span>
            <h2 id="love-pricing-title">{page.pricing.title}</h2>
            {page.pricing.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="love-pricing-panel">
            <h3>{page.pricing.methodsTitle}</h3>
            <ul>
              {page.pricing.methods.map((method) => (
                <li key={method}>
                  <Check aria-hidden="true" size={15} />
                  {method}
                </li>
              ))}
            </ul>
            <h3>{page.pricing.paymentTitle}</h3>
            <p>{page.pricing.payment}</p>
            <p className="love-closing-strong">{page.pricing.closing}</p>
            <LoveWhatsAppButton cta={page.pricing.cta} />
          </div>
        </div>
      </section>

      {/* 6. Commitment */}
      <section aria-labelledby="love-commitment-title" className="section love-section">
        <div className="container">
          <div className="section-heading section-heading-centered love-heading">
            <span className="eyebrow">{t.brand.name}</span>
            <h2 id="love-commitment-title">{page.commitment.title}</h2>
            <p>{page.commitment.intro}</p>
          </div>
          <div className="love-card-grid love-commitment-grid">
            {page.commitment.items.map((item, index) => {
              const Icon = commitmentIcons[index % commitmentIcons.length];
              return (
                <article className="love-card love-commitment-card" key={item.title}>
                  <span className="love-card-icon"><Icon aria-hidden="true" size={20} /></span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              );
            })}
          </div>
          <div className="love-closing">
            <p>{page.commitment.closing}</p>
            <LoveWhatsAppButton cta={page.commitment.cta} />
          </div>
        </div>
      </section>

      {/* 7. Testimonials */}
      <section aria-labelledby="love-testimonials-title" className="section love-section love-section-alt">
        <div className="container">
          <div className="section-heading section-heading-centered love-heading">
            <span className="eyebrow">{t.brand.name}</span>
            <h2 id="love-testimonials-title">{page.testimonials.title}</h2>
            <p>{page.testimonials.intro}</p>
          </div>
          <div className="love-testimonials">
            {page.testimonials.items.map((item) => (
              <figure className="love-testimonial" key={item.name}>
                <blockquote>
                  <p>“{item.quote}”</p>
                </blockquote>
                <figcaption>
                  <strong>{item.name}</strong>
                  <span>{item.location}</span>
                  <span className="love-testimonial-service">{item.service}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="love-testimonials-disclaimer">{page.testimonials.disclaimer}</p>
          <div className="love-closing">
            <LoveWhatsAppButton cta={page.testimonials.cta} />
          </div>
        </div>
      </section>

      {/* 8. FAQ: native <details>, so every answer is in the prerendered HTML */}
      <section aria-labelledby="love-faq-title" className="section service-detail-faq-section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">{service.title}</span>
            <h2 id="love-faq-title">{page.faq.title}</h2>
          </div>
          <div className="service-detail-faq-list">
            {page.faq.items.map(({ question, answer }) => (
              <details className="service-detail-faq" key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Final call to action */}
      <section aria-labelledby="love-final-title" className="love-final-cta" id={FINAL_CTA_ID}>
        <div className="container love-final-inner">
          <h2 id="love-final-title">{page.finalCta.title}</h2>
          {page.finalCta.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <h3>{page.finalCta.subtitle}</h3>
          <div className="love-final-actions">
            <LoveWhatsAppButton cta={page.finalCta.cta} />
            {contactConfig.email && (
              <a className="button button-ghost" href={`mailto:${contactConfig.email}`}>
                <Mail aria-hidden="true" size={16} />
                {t.services.emailButton}
                <ArrowUpRight aria-hidden="true" size={15} />
              </a>
            )}
          </div>
          <p className="love-final-support">{page.finalCta.support}</p>
        </div>
      </section>

      <RelatedServices serviceKey="love" />

      {floatingHref && (
        <FloatingWhatsApp
          hideWhileVisibleIds={[HERO_ID, FINAL_CTA_ID]}
          href={floatingHref}
          label={page.floatingLabel}
          onClick={trackLoveWhatsAppClick}
        />
      )}
    </>
  );
}
