import { Link } from 'react-router-dom';
import ServiceCard from './ServiceCard';
import { useLocale } from '../i18n/LocaleContext';
import type { ServiceKey } from '../i18n/types';

const relatedServices: Record<ServiceKey, ServiceKey[]> = {
  // Endulzamientos already has its own card and link in the love page's
  // "Trabajos espirituales" section, so the block offers another service.
  love: ['tarot', 'cleansing', 'spiritual'],
  sweetening: ['love', 'tarot', 'cleansing'],
  tarot: ['love', 'sweetening', 'spiritual'],
  cleansing: ['love', 'sweetening', 'tarot'],
  spiritual: ['tarot', 'cleansing', 'love'],
  prosperity: ['cleansing', 'tarot', 'spiritual'],
};

// "Otros servicios que pueden interesarte", shown at the end of every service page.
export default function RelatedServices({ serviceKey }: { serviceKey: ServiceKey }) {
  const { t, pathFor } = useLocale();

  return (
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
  );
}
