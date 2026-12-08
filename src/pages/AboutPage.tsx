import { HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageMetadata from '../components/PageMetadata';
import SectionHeading from '../components/SectionHeading';
import { useLocale } from '../i18n/LocaleContext';

const valueIcons = [HeartHandshake, Sparkles, ShieldCheck];

export default function AboutPage() {
  const { t, pathFor } = useLocale();

  return (
    <>
      <PageMetadata page="about" />
      <section className="page-hero">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container page-hero-content">
          <span className="eyebrow">{t.about.eyebrow}</span>
          <h1>{t.about.title}</h1>
          <p>{t.about.intro}</p>
        </div>
      </section>
      <section className="section">
        <div className="container about-story">
          <div className="about-story-aside">
            <span className="eyebrow">{t.brand.name}</span>
            <span className="about-story-star">✧</span>
            <p>{t.shared.ethicalNote}</p>
          </div>
          <div className="about-story-copy">
            <h2>{t.about.sectionTitle}</h2>
            {t.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </section>
      <section className="section values-section">
        <div className="container">
          <SectionHeading centered eyebrow={t.about.eyebrow} title={t.about.valuesTitle} />
          <div className="values-grid">
            {t.about.values.map((value, index) => {
              const Icon = valueIcons[index];
              return (
                <article className="value-card" key={value.title}>
                  <Icon size={24} strokeWidth={1.4} aria-hidden="true" />
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </article>
              );
            })}
          </div>
          <div className="centered-cta">
            <Link className="button button-primary" to={pathFor('services')}>
              {t.shared.exploreServices}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
