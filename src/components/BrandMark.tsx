import { Link } from 'react-router-dom';
import { useLocale } from '../i18n/LocaleContext';
import logo from '../assets/webp/brand-mark.webp';

export default function BrandMark() {
  const { t, pathFor } = useLocale();

  return (
    <Link className="brand" to={pathFor('home')} aria-label={t.brand.name}>
      <img alt="" className="brand-image" decoding="async" height="48" src={logo} width="48" />
      <span className="brand-copy">
        <span className="brand-name">{t.brand.name}</span>
        <span className="brand-tagline">{t.brand.tagline}</span>
      </span>
    </Link>
  );
}
