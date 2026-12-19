import {
  ArrowUpRight,
  BadgeCheck,
  Check,
  Clock,
  CloudRain,
  CreditCard,
  Flame,
  Globe,
  HeartCrack,
  HeartHandshake,
  Landmark,
  Mail,
  MessageCircle,
  MessagesSquare,
  RefreshCcw,
  Search,
  Sparkles,
  Star,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import PageMetadata from './PageMetadata';
import RelatedServices from './RelatedServices';
import WhatsAppChat from './WhatsAppChat';
import { loveImages, srcSetOf, type LoveImage } from './loveImages';
import { getWhatsAppService, trackWhatsAppClick } from '../config/analytics';
import { contactConfig, whatsappUrlWithMessage } from '../config/contact';
import { useLocale } from '../i18n/LocaleContext';
import type { LoveCta } from '../i18n/types';

// Every WhatsApp button on this page, the chat included, records the same
// event as the button the page had before: service "amarres", placement
// "service_detail". The message a visitor writes is never passed on.
const trackLoveWhatsAppClick = () =>
  trackWhatsAppClick({ service: getWhatsAppService('love'), placement: 'service_detail' });

// Decorative icons, in the order of the items they illustrate.
const situationIcons: LucideIcon[] = [HeartCrack, RefreshCcw, Flame, CloudRain, HeartHandshake];
const trustIcons: LucideIcon[] = [Sparkles, Globe, MessagesSquare];
const stepIcons: LucideIcon[] = [MessageCircle, Search, Wallet, Sparkles];
const methodIcons: LucideIcon[] = [CreditCard, Landmark];
const commitmentIcons: LucideIcon[] = [Sparkles, HeartHandshake, MessagesSquare, Globe, Clock, BadgeCheck];

const iconAt = (icons: LucideIcon[], index: number) => icons[index % icons.length];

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

// A photo that fills its frame; the frame keeps its size before the file loads.
function LovePicture({ image, className, priority = false }: { image: LoveImage; className: string; priority?: boolean }) {
  return (
    <picture className={className}>
      <source
        sizes={image.smallerWidths ? image.sizes : undefined}
        srcSet={image.smallerWidths ? srcSetOf(image, 'avif') : image.avif}
        type="image/avif"
      />
      <img
        alt=""
        decoding="async"
        // React 18 passes unknown lowercase attributes through to the HTML.
        {...{ fetchpriority: priority ? 'high' : 'auto' }}
        height={image.height}
        loading={priority ? 'eager' : 'lazy'}
        sizes={image.smallerWidths ? image.sizes : undefined}
        src={image.webp}
        srcSet={image.smallerWidths ? srcSetOf(image, 'webp') : undefined}
        style={image.objectPosition ? { objectPosition: image.objectPosition } : undefined}
        width={image.width}
      />
    </picture>
  );
}

export default function LoveLanding() {
  const { t, pathForService } = useLocale();
  const page = t.loveLanding;
  const service = t.services.items.love;
  const [heroLead, ...heroMore] = page.hero.paragraphs;

  return (
    <>
      <PageMetadata page="love" />

      {/* 1. Hero: the first paragraph next to the title, the rest in the band below */}
      <section aria-labelledby="love-hero-title" className="love-hero">
        <LovePicture className="love-hero-media" image={loveImages.hero} priority />
        <div aria-hidden="true" className="love-hero-shade" />
        <div className="container love-hero-content">
          <span className="eyebrow">{page.eyebrow}</span>
          <h1 id="love-hero-title">{page.hero.title}</h1>
          <p className="love-hero-lead">{heroLead}</p>
          <ul className="love-highlights">
            {page.hero.highlights.map((highlight, index) => (
              <li className={index === 0 ? 'is-featured' : undefined} key={highlight}>
                {index === 0 && <Check aria-hidden="true" size={15} />}
                {highlight.replace(/\.$/, '')}
              </li>
            ))}
          </ul>
          <div className="love-hero-actions">
            <LoveWhatsAppButton cta={page.hero.cta} />
          </div>
        </div>
      </section>
      <div className="love-trust">
        <ul className="container love-trust-list">
          {heroMore.map((paragraph, index) => {
            const Icon = iconAt(trustIcons, index);
            return (
              <li key={paragraph}>
                <Icon aria-hidden="true" size={22} />
                <p>{paragraph}</p>
              </li>
            );
          })}
        </ul>
      </div>

      {/* 2. Situations */}
      <section aria-labelledby="love-situations-title" className="section love-section">
        <div className="container">
          <div className="love-heading">
            <span className="eyebrow">{service.title}</span>
            <h2 id="love-situations-title">{page.situations.title}</h2>
            <p>{page.situations.intro}</p>
          </div>
          <div className="love-situations-grid">
            {page.situations.items.map((item, index) => {
              const Icon = iconAt(situationIcons, index);
              return (
                <article className="love-situation" key={item.title}>
                  <span aria-hidden="true" className="love-icon-badge"><Icon size={22} /></span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              );
            })}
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
          <div className="love-heading">
            <span className="eyebrow">{service.title}</span>
            <h2 id="love-works-title">{page.works.title}</h2>
            <p>{page.works.intro}</p>
          </div>
          <div className="love-definition">
            <div>
              <h3>{page.works.definition.title}</h3>
              <p>{page.works.definition.body}</p>
            </div>
            <ul>
              {page.works.definition.points.map((point) => (
                <li key={point}>
                  <Check aria-hidden="true" size={15} />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="love-works-grid">
            {page.works.items.map((item, index) => {
              const image = loveImages.works[index];
              return (
                <article className="love-work" key={item.title}>
                  {image && <LovePicture className="love-work-media" image={image} />}
                  <div className="love-work-body">
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                    {item.service && (
                      <Link className="text-link" to={pathForService(item.service)}>
                        {t.services.viewServicePrefix} {t.services.items[item.service].title.toLocaleLowerCase('es')}
                        <ArrowUpRight aria-hidden="true" size={15} />
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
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
          <div className="love-heading">
            <span className="eyebrow">{service.title}</span>
            <h2 id="love-process-title">{page.process.title}</h2>
            <p>{page.process.intro}</p>
          </div>
          <ol className="love-steps">
            {page.process.steps.map((step, index) => {
              const Icon = iconAt(stepIcons, index);
              return (
                <li className="love-step" key={step.title}>
                  <div aria-hidden="true" className="love-step-marker">
                    <span className="love-icon-badge"><Icon size={22} /></span>
                    <span className="love-step-number">0{index + 1}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              );
            })}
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
            <ul className="love-methods">
              {page.pricing.methods.map((method, index) => {
                const Icon = iconAt(methodIcons, index);
                return (
                  <li key={method}>
                    <Icon aria-hidden="true" size={20} />
                    {method.replace(/\.$/, '')}
                  </li>
                );
              })}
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
          <div className="love-heading">
            <span className="eyebrow">{t.brand.name}</span>
            <h2 id="love-commitment-title">{page.commitment.title}</h2>
            <p>{page.commitment.intro}</p>
          </div>
          <div className="love-commitment-grid">
            {page.commitment.items.map((item, index) => {
              const Icon = iconAt(commitmentIcons, index);
              return (
                <article className="love-commitment" key={item.title}>
                  <span aria-hidden="true" className="love-icon-badge"><Icon size={22} /></span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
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

      {/* 7. Testimonials: the two approved ones, with the rating each client gave */}
      <section aria-labelledby="love-testimonials-title" className="section love-section love-section-alt">
        <div className="container">
          <div className="love-heading">
            <span className="eyebrow">{t.brand.name}</span>
            <h2 id="love-testimonials-title">{page.testimonials.title}</h2>
            <p>{page.testimonials.intro}</p>
          </div>
          <div className="love-testimonials">
            {page.testimonials.items.map((item) => (
              <figure className="love-testimonial" key={item.name}>
                <span aria-hidden="true" className="love-testimonial-mark">“</span>
                <div
                  aria-label={page.testimonials.ratingLabel.replace('{rating}', String(item.rating))}
                  className="love-testimonial-rating"
                  role="img"
                >
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star
                      aria-hidden="true"
                      className={index < item.rating ? 'is-filled' : undefined}
                      key={index}
                      size={17}
                      strokeWidth={1.4}
                    />
                  ))}
                </div>
                <blockquote>
                  <p>{item.quote}</p>
                </blockquote>
                <figcaption>
                  <span aria-hidden="true" className="love-testimonial-initial">{item.name.charAt(0)}</span>
                  <span className="love-testimonial-who">
                    <strong>{item.name}</strong>
                    <span>{item.location}</span>
                    <span className="love-testimonial-service">{item.service}</span>
                  </span>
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
      <section aria-labelledby="love-faq-title" className="section service-detail-faq-section love-faq">
        <div className="container">
          <div className="love-heading">
            <span className="eyebrow">{service.title}</span>
            <h2 id="love-faq-title">{page.faq.title}</h2>
          </div>
          <div className="service-detail-faq-list love-faq-list">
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
      <section aria-labelledby="love-final-title" className="love-final-cta">
        <LovePicture className="love-final-media" image={loveImages.finalCta} />
        <div aria-hidden="true" className="love-final-shade" />
        <div className="container love-final-inner">
          <h2 id="love-final-title">{page.finalCta.title}</h2>
          <div className="love-final-copy">
            {page.finalCta.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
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

      {/* 10. Related services */}
      <RelatedServices serviceKey="love" />

      <WhatsAppChat
        brandName={t.brand.name}
        logoSrc="/brand-mark-small.webp"
        onSend={trackLoveWhatsAppClick}
        texts={page.chat}
      />
    </>
  );
}
