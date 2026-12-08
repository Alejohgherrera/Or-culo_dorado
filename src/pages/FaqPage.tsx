import PageMetadata from '../components/PageMetadata';
import FaqAccordion from '../components/FaqAccordion';
import { useLocale } from '../i18n/LocaleContext';

export default function FaqPage() {
  const { t } = useLocale();

  return (
    <>
      <PageMetadata page="faq" />
      <section className="page-hero">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container page-hero-content">
          <span className="eyebrow">{t.faq.eyebrow}</span>
          <h1>{t.faq.title}</h1>
          <p>{t.faq.intro}</p>
        </div>
      </section>
      <section className="section">
        <div className="container faq-page-content">
          <FaqAccordion />
        </div>
      </section>
    </>
  );
}
