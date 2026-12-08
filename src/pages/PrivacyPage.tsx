import PageMetadata from '../components/PageMetadata';
import { useLocale } from '../i18n/LocaleContext';

export default function PrivacyPage() {
  const { t } = useLocale();

  return (
    <>
      <PageMetadata page="privacy" />
      <section className="page-hero">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container page-hero-content">
          <span className="eyebrow">{t.privacy.eyebrow}</span>
          <h1>{t.privacy.title}</h1>
          <p>{t.privacy.intro}</p>
        </div>
      </section>
      <section className="section">
        <div className="container privacy-content">
          {t.privacy.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.description}</p>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
