import { ArrowRight, ArrowUpRight, Facebook, Instagram, Mail, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import FaqAccordion from '../components/FaqAccordion';
import PageMetadata from '../components/PageMetadata';
import ProcessSteps from '../components/ProcessSteps';
import SectionHeading from '../components/SectionHeading';
import ServiceCard, { serviceImages } from '../components/ServiceCard';
import { getWhatsAppService, trackWhatsAppClick } from '../config/analytics';
import { contactConfig, whatsappUrlWithMessage } from '../config/contact';
import { useLocale } from '../i18n/LocaleContext';
import type { ServiceKey } from '../i18n/types';

const portada = '/cover.webp';
// Keep the native attribute lowercase so React 18 forwards it without a warning.
const heroImagePriority = { fetchpriority: 'high' as const };

const featuredServiceKeys: ServiceKey[] = ['love', 'sweetening'];
const complementaryServiceKeys: ServiceKey[] = ['tarot', 'cleansing', 'spiritual', 'prosperity'];

export default function HomePage() {
  const { t, pathFor, pathForService } = useLocale();
  const whatsappUrl = whatsappUrlWithMessage(t.shared.whatsappMessage);

  return (
    <>
      <PageMetadata page="home" />
      <section className="hero hero-redesign">
        <picture>
          <source
            media="(max-width: 430px)"
            srcSet="/cover-mobile.avif"
            type="image/avif"
          />
          <source
            media="(min-width: 431px)"
            srcSet="/cover.avif"
            type="image/avif"
          />
          <img
            {...heroImagePriority}
            alt=""
            className="hero-image"
            decoding="async"
            height={900}
            loading="eager"
            src={portada}
            width={1600}
          />
        </picture>
        <div className="hero-overlay" />
        <div className="hero-content container">
          <span className="eyebrow hero-eyebrow">{t.home.eyebrow}</span>
          <h1 className="hero-commercial-h1">{t.home.h1}</h1>
          <div className="hero-intro-copy">
            {t.home.introParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="hero-actions">
            {whatsappUrl ? (
              <a
                className="button button-primary"
                href={whatsappUrl}
                onClick={() =>
                  trackWhatsAppClick({ service: 'general', placement: 'hero' })}
                rel="noreferrer"
                target="_blank"
              >
                <MessageCircle aria-hidden="true" size={16} />
                {t.shared.whatsapp}
                <ArrowUpRight aria-hidden="true" size={15} />
              </a>
            ) : (
              <Link className="button button-primary" to={pathFor('contact')}>
                {t.shared.contactUs} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}
            <Link className="button button-ghost" to={pathFor('services')}>
              {t.shared.exploreServices} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section home-services" id="services">
        <div className="container">
          <SectionHeading
            centered
            description={t.home.featuredDescription}
            eyebrow={t.home.featuredEyebrow}
            title={t.home.featuredTitle}
          />
          <div className="featured-services-grid">
            {featuredServiceKeys.map((key, index) => {
              const item = t.services.items[key];
              const serviceWhatsapp = whatsappUrlWithMessage(item.whatsappMessage);
              return (
                <article className="featured-service-card" key={key}>
                  <div className="featured-service-media">
                    <img
                      alt={item.imageAlt}
                      decoding="async"
                      height={serviceImages[key].height}
                      loading="lazy"
                      src={serviceImages[key].src}
                      style={{ objectPosition: serviceImages[key].objectPosition }}
                      width={serviceImages[key].width}
                    />
                    <span aria-hidden="true" className="service-card-art-shade" />
                    <span className="featured-service-badge">
                      0{index + 1} · {t.services.featuredBadge}
                    </span>
                  </div>
                  <div className="featured-service-body">
                    <span className="service-price-tag">{item.priceLabel}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <div className="featured-service-actions">
                      {serviceWhatsapp && (
                        <a
                          className="button button-primary"
                          href={serviceWhatsapp}
                          onClick={() =>
                            trackWhatsAppClick({
                              service: getWhatsAppService(key),
                              placement: 'service_card',
                            })}
                          rel="noreferrer"
                          target="_blank"
                        >
                          <MessageCircle aria-hidden="true" size={16} />
                          {t.services.whatsappButton}
                        </a>
                      )}
                      {/* Stretched over the whole card via .featured-service-link::after. */}
                      <Link
                        aria-label={`${t.services.discoverButton}: ${item.title}`}
                        className="button button-ghost featured-service-link"
                        to={pathForService(key)}
                      >
                        {t.services.discoverButton}
                        <ArrowRight aria-hidden="true" size={15} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="complementary-services-block">
            <SectionHeading
              centered
              description={t.home.complementaryDescription}
              eyebrow={t.home.complementaryEyebrow}
              title={t.home.complementaryTitle}
            />
            <div className="service-grid">
              {complementaryServiceKeys.map((key, index) => (
                <ServiceCard index={index + 2} key={key} serviceKey={key} />
              ))}
            </div>
          </div>

          <div className="section-link-row">
            <Link className="text-link" to={pathFor('services')}>
              {t.shared.viewAll} <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="container">
          <SectionHeading
            centered
            description={t.process.description}
            eyebrow={t.process.eyebrow}
            title={t.process.title}
          />
          <ProcessSteps />
        </div>
      </section>

      <section className="brand-story-section">
        <div className="brand-story-art brand-story-art--photo">
          <img
            alt={t.brand.name}
            decoding="async"
            height={720}
            loading="lazy"
            src="/philosophy-oracle.webp"
            width={1280}
          />
          <span className="brand-story-seal">{t.home.aboutEyebrow}</span>
        </div>
        <div className="brand-story-copy">
          <span className="eyebrow">{t.home.aboutEyebrow}</span>
          <h2>{t.home.aboutTitle}</h2>
          <p>{t.home.aboutDescription}</p>
          <Link className="text-link" to={pathFor('about')}>
            {t.home.aboutLink} <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="free-content-section">
        <div className="container free-content-layout">
          <div className="free-content-mark" aria-hidden="true">
            <span className="free-content-orbit free-content-orbit-one" />
            <span className="free-content-orbit free-content-orbit-two" />
            <span className="free-content-star">✦</span>
            <span className="free-content-card">XVII</span>
          </div>
          <div className="free-content-copy">
            <span className="eyebrow">{t.freeContent.eyebrow}</span>
            <h2>{t.freeContent.title}</h2>
            <p>{t.freeContent.description}</p>
            <ul>
              {t.freeContent.points.map((point) => (
                <li key={point.title}>
                  <strong>{point.title}</strong>
                  <span>{point.description}</span>
                </li>
              ))}
            </ul>
            <Link className="text-link" to={pathFor('faq')}>
              {t.freeContent.link} <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section faq-preview">
        <div className="container faq-preview-layout">
          <div>
            <SectionHeading eyebrow={t.home.faqEyebrow} title={t.home.faqTitle} />
            <Link className="text-link" to={pathFor('faq')}>
              {t.shared.readMore} <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <FaqAccordion limit={4} />
        </div>
      </section>

      <section className="closing-cta closing-cta-redesign">
        <span className="eyebrow">{t.brand.name}</span>
        <h2>{t.home.closingTitle}</h2>
        <p>{t.home.closingDescription}</p>
        <div className="closing-cta-actions">
          <a
            aria-disabled={!whatsappUrl}
            className={`button button-primary${whatsappUrl ? '' : ' button-disabled'}`}
            href={whatsappUrl}
            onClick={(event) => {
              if (!whatsappUrl) {
                event.preventDefault();
                return;
              }
              trackWhatsAppClick({ service: 'general', placement: 'home_closing' });
            }}
            rel="noreferrer"
            target="_blank"
          >
            {whatsappUrl ? t.shared.whatsapp : t.contact.whatsappUnavailable}
          </a>
          <Link className="button button-ghost" to={pathFor('contact')}>
            {t.shared.contactUs}
          </Link>
        </div>
        <div className="closing-social-links">
          <a href={contactConfig.facebookUrl} rel="noreferrer" target="_blank">
            <Facebook size={16} aria-hidden="true" /> {t.footer.socialFacebook}
          </a>
          <a href={contactConfig.instagramUrl} rel="noreferrer" target="_blank">
            <Instagram size={16} aria-hidden="true" /> {t.footer.socialInstagram}
          </a>
          {contactConfig.email && (
            <a href={`mailto:${contactConfig.email}`}>
              <Mail size={16} aria-hidden="true" /> {contactConfig.email}
            </a>
          )}
        </div>
      </section>
    </>
  );
}
