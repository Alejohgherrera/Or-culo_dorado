import { Link } from 'react-router-dom';
import PageMetadata from '../components/PageMetadata';
import { useLocale } from '../i18n/LocaleContext';

// Informative note about the internal reporting tool. It is not linked from the
// menu or the footer, it is not in the sitemap and its metadata asks search
// engines not to index it.
export default function AnalyticsToolPage() {
  const { t, pathFor } = useLocale();
  const page = t.analyticsTool;

  return (
    <>
      <PageMetadata page="analyticsTool" />
      <section className="page-hero">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container page-hero-content">
          <span className="eyebrow">{page.eyebrow}</span>
          <h1>{page.title}</h1>
          <p>{page.intro}</p>
        </div>
      </section>
      <section className="section">
        <div className="container privacy-content">
          {page.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.description}</p>
            </section>
          ))}
          <section className="analytics-tool-note">
            <p>
              {page.privacyNote} <Link to={pathFor('privacy')}>{page.privacyLink}</Link>.
            </p>
            <p>
              {page.contactNote} <Link to={pathFor('contact')}>{page.contactLink}</Link>.
            </p>
          </section>
        </div>
      </section>
    </>
  );
}
