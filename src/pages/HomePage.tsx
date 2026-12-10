import { ArrowRight, Instagram, Facebook, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import FaqAccordion from '../components/FaqAccordion';
import PageMetadata from '../components/PageMetadata';
import ProcessSteps from '../components/ProcessSteps';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import { contactConfig, whatsappUrlWithMessage } from '../config/contact';
import { useLocale } from '../i18n/LocaleContext';
import type { ServiceKey } from '../i18n/types';
import logo from '../assets/webp/brand-mark.webp';

const portada = '/cover.webp';

const serviceKeys: ServiceKey[] = [
  'tarot',
  'spiritual',
  'sweetening',
  'love',
  'cleansing',
  'harmony',
];

export default function HomePage() {
  const { t, pathFor } = useLocale();
  const whatsappUrl = whatsappUrlWithMessage(t.shared.whatsappMessage);

  return (
    <>
      <PageMetadata page="home" />
      <section className="hero hero-redesign">
        <img
          alt=""
          className="hero-image"
          decoding="async"
          loading="eager"
          src={portada}
        />
        <div className="hero-overlay" />
        <div className="hero-content container">
          <span className="eyebrow hero-eyebrow">{t.home.eyebrow}</span>
          <h2 className="hero-brand-title">El Oráculo <span>Dorado</span></h2>
          <p className="hero-hook">{t.home.titleLineOne} {t.home.titleLineTwo}</p>
          <p>{t.home.description}</p>
          <div className="hero-actions">
            <Link className="button button-primary" to={pathFor('services')}>
              {t.shared.exploreServices} <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link className="button button-ghost" to={pathFor('contact')}>
              {t.shared.contactUs}
            </Link>
          </div>
        </div>
      </section>

      <section className="section home-services" id="services">
        <div className="container">
          <SectionHeading
            centered
            description={t.home.servicesDescription}
            eyebrow={t.home.servicesEyebrow}
            title={t.home.servicesTitle}
          />
          <div className="service-grid">
            {serviceKeys.map((key, index) => (
              <ServiceCard index={index} key={key} serviceKey={key} />
            ))}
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
        <div className="brand-story-art">
          <img alt={t.brand.name} decoding="async" loading="lazy" src={logo} />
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
            onClick={(event) => !whatsappUrl && event.preventDefault()}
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
