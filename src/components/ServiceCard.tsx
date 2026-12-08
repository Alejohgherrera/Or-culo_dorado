import {
  ArrowUpRight,
  Heart,
  MoonStar,
  Sparkles,
  Sun,
  WandSparkles,
  Waves,
  type LucideIcon,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLocale } from '../i18n/LocaleContext';
import type { ServiceKey } from '../i18n/types';

const serviceIcons: Record<ServiceKey, LucideIcon> = {
  spiritual: Sparkles,
  tarot: MoonStar,
  sweetening: Heart,
  love: WandSparkles,
  cleansing: Waves,
  harmony: Sun,
};

interface ServiceCardProps {
  serviceKey: ServiceKey;
  index?: number;
}

export default function ServiceCard({ serviceKey, index }: ServiceCardProps) {
  const { t, pathForService } = useLocale();
  const service = t.services.items[serviceKey];
  const Icon = serviceIcons[serviceKey];

  return (
    <article className="service-card">
      <div className="service-card-top">
        <span className="service-icon"><Icon aria-hidden="true" size={22} strokeWidth={1.35} /></span>
        {index !== undefined && <span className="service-index">0{index + 1}</span>}
      </div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <Link className="text-link" to={pathForService(serviceKey)}>
        {t.shared.readMore}
        <ArrowUpRight size={15} aria-hidden="true" />
      </Link>
    </article>
  );
}
