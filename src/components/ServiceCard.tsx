import {
  ArrowUpRight,
  Coins,
  Heart,
  MoonStar,
  Sparkles,
  WandSparkles,
  Waves,
  type LucideIcon,
} from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useLocale } from '../i18n/LocaleContext';
import type { ServiceKey } from '../i18n/types';

const serviceIcons: Record<ServiceKey, LucideIcon> = {
  love: WandSparkles,
  sweetening: Heart,
  tarot: MoonStar,
  cleansing: Waves,
  spiritual: Sparkles,
  prosperity: Coins,
};

export const serviceImages: Record<
  ServiceKey,
  { src: string; objectPosition: string; width: number; height: number }
> = {
  love: { src: '/service-love.webp', objectPosition: 'center 48%', width: 960, height: 640 },
  sweetening: { src: '/service-sweetening.webp', objectPosition: 'center 50%', width: 960, height: 504 },
  tarot: { src: '/service-tarot.webp', objectPosition: 'center 50%', width: 960, height: 640 },
  cleansing: { src: '/service-cleansing.webp', objectPosition: 'center 50%', width: 960, height: 540 },
  spiritual: { src: '/tarot-hermit.webp', objectPosition: 'center 27%', width: 672, height: 960 },
  prosperity: { src: '/service-prosperity.webp', objectPosition: 'center 45%', width: 960, height: 640 },
};

interface ServiceCardProps {
  serviceKey: ServiceKey;
  index?: number;
  variant?: 'compact' | 'visual';
}

export default function ServiceCard({
  serviceKey,
  index,
  variant = 'compact',
}: ServiceCardProps) {
  const { t, pathForService } = useLocale();
  const service = t.services.items[serviceKey];
  const Icon = serviceIcons[serviceKey];
  const cardRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (
      variant !== 'visual'
      || !card
      || !('IntersectionObserver' in window)
      || !('matchMedia' in window)
    ) {
      return undefined;
    }

    let observer: IntersectionObserver | undefined;
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return undefined;
      }

      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            observer?.disconnect();
            const { top, bottom } = card.getBoundingClientRect();
            if (top >= window.innerHeight || bottom <= 0) {
              card.classList.add('is-entering');
            }
          }
        },
        { rootMargin: '120px 0px' },
      );
      observer.observe(card);
    } catch (error) {
      observer?.disconnect();
      console.error('Failed to initialize service card animation', error);
      return undefined;
    }

    return () => observer?.disconnect();
  }, [variant]);

  const image = serviceImages[serviceKey];
  // The link covers the whole card (see .service-card > .text-link::after).
  // Its visible text names the service, so it is also its accessible name and
  // a descriptive anchor for search engines.
  const linkLabel = `${t.services.viewServicePrefix} ${service.title.toLocaleLowerCase('es')}`;

  return (
    <article
      className={`service-card${variant === 'visual' ? ' service-card-visual' : ''}`}
      ref={cardRef}
      style={variant === 'visual' && index !== undefined
        ? {
          transitionDelay: `${Math.min(index, 4) * 90}ms`,
          animationDelay: `${Math.min(index, 4) * 90}ms`,
        }
        : undefined}
    >
      {variant === 'visual' ? (
        <div className="service-card-art">
          <img
            alt={service.imageAlt}
            decoding="async"
            height={image.height}
            loading="lazy"
            src={image.src}
            style={{ objectPosition: image.objectPosition }}
            width={image.width}
          />
          <span aria-hidden="true" className="service-card-art-shade" />
          <span className="service-index">{index !== undefined ? `0${index + 1}` : '✦'}</span>
          <span className="service-card-art-icon">
            <Icon aria-hidden="true" size={20} strokeWidth={1.35} />
          </span>
        </div>
      ) : (
        <div className="service-card-top">
          <span className="service-icon"><Icon aria-hidden="true" size={22} strokeWidth={1.35} /></span>
          {index !== undefined && <span className="service-index">0{index + 1}</span>}
        </div>
      )}
      <span className="service-price-tag">{service.priceLabel}</span>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <Link
        className="text-link"
        to={pathForService(serviceKey)}
      >
        {linkLabel}
        <ArrowUpRight size={15} aria-hidden="true" />
      </Link>
    </article>
  );
}
