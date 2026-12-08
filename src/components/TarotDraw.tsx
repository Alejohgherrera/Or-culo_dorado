import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import hermitImage from '../assets/webp/tarot-hermit.webp';
import highPriestessImage from '../assets/webp/tarot-high-priestess.webp';
import starImage from '../assets/webp/tarot-star.webp';
import sunImage from '../assets/webp/tarot-sun.webp';
import temperanceImage from '../assets/webp/tarot-temperance.webp';
import { useLocale } from '../i18n/LocaleContext';
import type { TarotCardKey } from '../i18n/types';

const visibleCardKeys: TarotCardKey[] = ['star', 'highPriestess', 'sun'];
const cardImages: Record<TarotCardKey, string | null> = {
  star: starImage,
  highPriestess: highPriestessImage,
  sun: sunImage,
  hermit: hermitImage,
  temperance: temperanceImage,
  empress: null,
};

export default function TarotDraw() {
  const { t, pathFor } = useLocale();
  const [selectedCardKey, setSelectedCardKey] = useState<TarotCardKey | null>(null);

  return (
    <section className="tarot-experience" aria-labelledby="tarot-experience-title">
      <div className="container tarot-experience-shell">
        <div className="tarot-experience-copy">
          <span className="eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            {t.tarotDraw.eyebrow}
          </span>
          <h1 id="tarot-experience-title">{t.tarotDraw.title}</h1>
          <p>{t.tarotDraw.description}</p>
          <Link className="text-link tarot-services-link" to={pathFor('services')}>
            {t.shared.exploreServices}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="tarot-experience-stage">
          {selectedCardKey === null && (
            <p className="tarot-card-prompt">{t.tarotDraw.instruction}</p>
          )}

          {visibleCardKeys.map((cardKey, index) => {
            const card = t.tarotDraw.cards[cardKey];
            const isSelected = selectedCardKey === cardKey;
            const image = cardImages[cardKey];

            return (
              <button
                aria-disabled={selectedCardKey !== null}
                aria-label={
                  isSelected
                    ? `${t.tarotDraw.selectedCard}: ${card.name}, ${card.romanNumeral}`
                    : `${t.tarotDraw.chooseCard} ${index + 1}`
                }
                aria-pressed={isSelected}
                className={`tarot-card-scene${isSelected ? ' is-selected' : ''}`}
                key={cardKey}
                onClick={() => {
                  if (selectedCardKey === null) {
                    setSelectedCardKey(cardKey);
                  }
                }}
                type="button"
              >
                <span className="tarot-flip-inner">
                  <span className="tarot-face tarot-face-back" aria-hidden={isSelected}>
                    <span className="tarot-card-back-frame">
                      <span className="tarot-card-back-name">{t.brand.name}</span>
                      <span className="tarot-card-back-symbol" aria-hidden="true">✦</span>
                      <span className="tarot-card-back-caption">✧ · ✧ · ✧</span>
                    </span>
                  </span>
                  {isSelected && (
                    <span className="tarot-face tarot-face-front">
                      {image ? (
                        <img
                          alt={card.imageAlt}
                          className="tarot-card-art"
                          decoding="async"
                          loading="lazy"
                          src={image}
                        />
                      ) : (
                        <span className="tarot-image-pending">
                          <span className="tarot-card-number">{card.romanNumeral}</span>
                          <span className="tarot-card-title">{card.name}</span>
                          <span className="tarot-image-pending-note">
                            {t.tarotDraw.imagePending}
                          </span>
                        </span>
                      )}
                      <span className="tarot-card-selected-marker">
                        {t.tarotDraw.selectedMarker}
                      </span>
                    </span>
                  )}
                </span>
              </button>
            );
          })}

          {selectedCardKey !== null && (
            <>
              <div aria-atomic="true" aria-live="polite" className="tarot-card-details">
                <span className="eyebrow">{t.tarotDraw.discoverInterpretation}</span>
                <h2>
                  <span className="tarot-card-number">
                    {t.tarotDraw.cards[selectedCardKey].romanNumeral}
                  </span>{' '}
                  {t.tarotDraw.cards[selectedCardKey].name}
                </h2>
                <p>{t.tarotDraw.cards[selectedCardKey].interpretation}</p>
                <strong>{t.tarotDraw.reflectionLabel}</strong>
                <p className="tarot-reflection">
                  {t.tarotDraw.cards[selectedCardKey].reflection}
                </p>
              </div>

              <div className="tarot-card-actions">
                <button
                  className="button button-outline"
                  onClick={() => setSelectedCardKey(null)}
                  type="button"
                >
                  <RotateCcw size={16} aria-hidden="true" />
                  {t.tarotDraw.reselectButton}
                </button>
              </div>
            </>
          )}
        </div>

        <p className="tarot-disclaimer">{t.tarotDraw.disclaimer}</p>
      </div>
    </section>
  );
}
