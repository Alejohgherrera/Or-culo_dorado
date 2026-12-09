import { ArrowDown, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { useEffect, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import brandMark from '../assets/webp/brand-mark.webp';
import empressImage from '../assets/webp/tarot-empress.webp';
import hermitImage from '../assets/webp/tarot-hermit.webp';
import highPriestessImage from '../assets/webp/tarot-high-priestess.webp';
import starImage from '../assets/webp/tarot-star.webp';
import sunImage from '../assets/webp/tarot-sun.webp';
import temperanceImage from '../assets/webp/tarot-temperance.webp';
import { useLocale } from '../i18n/LocaleContext';
import type { Language, TarotCardKey } from '../i18n/types';

type ExperiencePhase = 'intro' | 'shuffling' | 'revealing' | 'revealed' | 'leaving';

const cardKeys: TarotCardKey[] = [
  'highPriestess',
  'empress',
  'hermit',
  'temperance',
  'star',
  'sun',
];

const cardImages: Record<TarotCardKey, string> = {
  highPriestess: highPriestessImage,
  empress: empressImage,
  hermit: hermitImage,
  temperance: temperanceImage,
  star: starImage,
  sun: sunImage,
};

const particles = Array.from({ length: 22 }, (_, index) => ({
  left: `${(index * 37 + 8) % 100}%`,
  top: `${(index * 61 + 9) % 100}%`,
  delay: `-${(index % 7) * 1.7}s`,
  drift: `${(index % 2 ? 1 : -1) * (12 + (index % 5) * 7)}px`,
}));

export default function TarotDraw() {
  const { t, pathFor, language, switchLanguage } = useLocale();
  const [phase, setPhase] = useState<ExperiencePhase>('intro');
  const [selectedCardKey, setSelectedCardKey] = useState<TarotCardKey | null>(null);

  useEffect(() => {
    if (phase !== 'intro' && phase !== 'revealing') return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = reducedMotion ? 0 : phase === 'intro' ? 1900 : 950;
    const nextPhase = phase === 'intro' ? 'shuffling' : 'revealed';
    const timeout = window.setTimeout(() => setPhase(nextPhase), delay);

    return () => window.clearTimeout(timeout);
  }, [phase]);

  const stopDeck = () => {
    const selectedCard = cardKeys[Math.floor(Math.random() * cardKeys.length)];
    setSelectedCardKey(selectedCard);
    setPhase('revealing');
  };

  const chooseAgain = () => {
    setSelectedCardKey(null);
    setPhase('shuffling');
  };

  const exploreSite = () => {
    setPhase('leaving');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => {
      document.getElementById('main-content')?.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }, reducedMotion ? 0 : 650);
  };

  const selectedCard = selectedCardKey ? t.tarotDraw.cards[selectedCardKey] : null;
  const selectedImage = selectedCardKey ? cardImages[selectedCardKey] : null;
  const hasRevealedCard = phase === 'revealing' || phase === 'revealed';

  return (
    <section
      aria-labelledby="tarot-experience-title"
      className={`tarot-cinema${phase === 'leaving' ? ' is-leaving' : ''}`}
      data-phase={phase}
    >
      <div aria-hidden="true" className="tarot-cinema-glow" />
      <div aria-hidden="true" className="tarot-cinema-particles">
        {particles.map((particle, index) => (
          <span
            className="tarot-cinema-particle"
            key={index}
            style={{
              left: particle.left,
              top: particle.top,
              animationDelay: particle.delay,
              '--particle-drift': particle.drift,
            } as CSSProperties & { '--particle-drift': string }}
          />
        ))}
      </div>

      <div className="tarot-cinema-topbar">
        <div aria-label={t.shared.language} className="tarot-cinema-language">
          {(['es', 'en'] as Language[]).map((locale) => (
            <button
              aria-pressed={language === locale}
              key={locale}
              onClick={() => switchLanguage(locale)}
              type="button"
            >
              {locale.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="tarot-cinema-content">
        <div className="tarot-cinema-brand">
          <img alt="" decoding="async" height="76" src={brandMark} width="76" />
          <span>{t.brand.name}</span>
          <span className="tarot-cinema-brand-tagline">{t.brand.tagline}</span>
        </div>

        <span className="eyebrow tarot-cinema-eyebrow">
          <Sparkles aria-hidden="true" size={14} />
          {t.tarotDraw.eyebrow}
        </span>
        <h1 id="tarot-experience-title">{t.tarotDraw.title}</h1>

        <div aria-hidden="true" className={`tarot-cinema-deck${hasRevealedCard ? ' is-hidden' : ''}`}>
          {[0, 1, 2, 3, 4].map((card) => (
            <span className="tarot-cinema-deck-card" key={card}>
              <span className="tarot-cinema-card-sigil">✦</span>
            </span>
          ))}
        </div>

        {selectedCard && selectedCardKey && (
          <div
            aria-atomic="true"
            aria-live="polite"
            className={`tarot-cinema-revelation${hasRevealedCard ? ' is-visible' : ''}`}
            key={selectedCardKey}
          >
            <div className="tarot-cinema-flip-card">
              <div className={`tarot-cinema-flip-inner${hasRevealedCard ? ' is-flipped' : ''}`}>
                <div aria-hidden="true" className="tarot-cinema-card-back">
                  <span>✦</span>
                </div>
                <div className="tarot-cinema-card-front">
                  {selectedImage && (
                    <img
                      alt={selectedCard.imageAlt}
                      className="tarot-cinema-card-art"
                      decoding="async"
                      src={selectedImage}
                    />
                  )}
                </div>
              </div>
            </div>
            <div className="tarot-cinema-reading">
              <span className="eyebrow">{t.tarotDraw.discoverInterpretation}</span>
              <h2>
                <span>{selectedCard.romanNumeral}</span>
                {selectedCard.name}
              </h2>
              <p>{selectedCard.interpretation}</p>
              <strong>{t.tarotDraw.reflectionLabel}</strong>
              <p className="tarot-cinema-reflection">{selectedCard.reflection}</p>
            </div>
          </div>
        )}

        {(phase === 'intro' || phase === 'shuffling') && (
          <p className="tarot-cinema-prompt" aria-live="polite">
            {phase === 'intro' ? t.tarotDraw.introDescription : t.tarotDraw.instruction}
          </p>
        )}

        <div className="tarot-cinema-actions">
          {phase === 'shuffling' && (
            <button
              className="button button-primary tarot-cinema-action"
              onClick={stopDeck}
              type="button"
            >
              {t.tarotDraw.stopButton}
            </button>
          )}
          {phase === 'revealed' && (
            <>
              <Link className="button button-primary tarot-cinema-action" to={pathFor('contact')}>
                {t.tarotDraw.reserveButton}
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
              <button
                className="button button-outline tarot-cinema-action"
                onClick={chooseAgain}
                type="button"
              >
                <RotateCcw aria-hidden="true" size={15} />
                {t.tarotDraw.reselectButton}
              </button>
              <button
                className="tarot-cinema-explore"
                onClick={exploreSite}
                type="button"
              >
                {t.tarotDraw.exploreButton}
                <ArrowDown aria-hidden="true" size={15} />
              </button>
            </>
          )}
        </div>
      </div>

      <p className="tarot-cinema-disclaimer">{t.tarotDraw.disclaimer}</p>
    </section>
  );
}
