import { Link } from 'react-router-dom';
import { useLocale } from '../i18n/LocaleContext';
import logo from '../logos/logo.jpeg';

export default function BrandMark() {
  const { t, pathFor } = useLocale();

  return (
    <Link className="brand" to={pathFor('home')} aria-label={t.brand.name}>
      <img className="brand-image" src={logo} alt="" width="48" height="48" />
      <span className="brand-copy">
        <span className="brand-name">{t.brand.name}</span>
        <span className="brand-tagline">{t.brand.tagline}</span>
      </span>
    </Link>
  );
}
