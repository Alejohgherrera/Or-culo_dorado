import {
  ArrowUpRight,
  Droplets,
  Heart,
  MoonStar,
  Sparkles,
  Sun,
  WandSparkles,
  Waves,
  type LucideIcon,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLocale } from '../i18n/LocaleContext';
import type { ServiceKey } from '../i18n/types';
import empressImage from '../assets/webp/tarot-empress.webp';
import hermitImage from '../assets/webp/tarot-hermit.webp';
import highPriestessImage from '../assets/webp/tarot-high-priestess.webp';
import starImage from '../assets/webp/tarot-star.webp';
import sunImage from '../assets/webp/tarot-sun.webp';
import temperanceImage from '../assets/webp/tarot-temperance.webp';

const serviceIcons: Record<ServiceKey, LucideIcon> = {
  spiritual: Sparkles,
  tarot: MoonStar,
  sweetening: Heart,
  love: WandSparkles,
  cleansing: Waves,
  harmony: Sun,
  despojos: Droplets,
};

const serviceImages: Record<ServiceKey, string> = {
  spiritual: hermitImage,
  tarot: highPriestessImage,
  sweetening: sunImage,
  love: empressImage,
  cleansing: temperanceImage,
  harmony: starImage,
  despojos: hermitImage,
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
  const [isVisible, setIsVisible] = useState(variant !== 'visual');

  useEffect(() => {
    if (variant !== 'visual') {
      setIsVisible(true);
      return undefined;
    }

    const card = cardRef.current;
    if (!card) return undefined;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
      || !('IntersectionObserver' in window)
    ) {
      setIsVisible(true);
      return undefined;
    }

    setIsVisible(false);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' },
    );
    observer.observe(card);

    return () => observer.disconnect();
  }, [variant]);

  return (
    <article
      className={`service-card${variant === 'visual' ? ` service-card-visual${isVisible ? ' is-visible' : ''}` : ''}`}
      ref={cardRef}
      style={variant === 'visual' && index !== undefined
        ? { transitionDelay: `${Math.min(index, 4) * 90}ms` }
        : undefined}
    >
      {variant === 'visual' ? (
        <div className="service-card-art">
          <img alt="" decoding="async" loading="lazy" src={serviceImages[serviceKey]} />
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
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <Link className="text-link" to={pathForService(serviceKey)}>
        {variant === 'visual' ? t.services.discoverButton : t.shared.readMore}
        <ArrowUpRight size={15} aria-hidden="true" />
      </Link>
    </article>
  );
}
