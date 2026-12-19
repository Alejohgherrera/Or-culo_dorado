import { Link } from 'react-router-dom';
import { useLocale } from '../i18n/LocaleContext';

export default function BrandMark() {
  const { t, pathFor } = useLocale();

  return (
    <Link className="brand" to={pathFor('home')} aria-label={t.brand.name}>
      <img alt="" className="brand-image" decoding="async" height="48" src="/brand-mark-small.webp" width="48" />
      <span className="brand-copy">
        <span className="brand-name">{t.brand.name}</span>
        <span className="brand-tagline">{t.brand.tagline}</span>
      </span>
    </Link>
  );
}
