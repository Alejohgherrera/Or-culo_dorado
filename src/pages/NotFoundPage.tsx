import { ArrowRight } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLocale } from '../i18n/LocaleContext';

export default function NotFoundPage() {
  const { t, pathFor, pathForService } = useLocale();

  useEffect(() => {
    document.title = t.notFound.seoTitle;
    document.documentElement.lang = 'es';

    let robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      document.head.appendChild(robots);
    }
    robots.content = 'noindex,follow';

    document.head.querySelector('link[rel="canonical"]')?.remove();
  }, [t.notFound.seoTitle]);

  return (
    <section className="page-hero not-found-section">
      <div className="page-hero-glow" aria-hidden="true" />
      <div className="container page-hero-content not-found-content">
        <span className="eyebrow">{t.notFound.eyebrow}</span>
        <h1>{t.notFound.title}</h1>
        <p>{t.notFound.description}</p>
        <div className="hero-actions not-found-actions">
          <Link className="button button-primary" to={pathFor('home')}>
            {t.notFound.backHome} <ArrowRight aria-hidden="true" size={16} />
          </Link>
          <Link className="button button-ghost" to={pathFor('services')}>
            {t.notFound.exploreServices}
          </Link>
        </div>
        <div className="not-found-links">
          <Link className="text-link" to={pathForService('love')}>
            {t.services.items.love.title}
          </Link>
          <Link className="text-link" to={pathForService('sweetening')}>
            {t.services.items.sweetening.title}
          </Link>
          <Link className="text-link" to={pathForService('tarot')}>
            {t.services.items.tarot.title}
          </Link>
          <Link className="text-link" to={pathForService('cleansing')}>
            {t.services.items.cleansing.title}
          </Link>
        </div>
      </div>
    </section>
  );
}
