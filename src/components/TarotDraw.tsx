import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLocale } from '../i18n/LocaleContext';
import type { TarotCardKey } from '../i18n/types';
import TarotArtwork from './TarotArtwork';

const cardKeys: TarotCardKey[] = ['star', 'temperance', 'hermit'];

const drawCard = (excluding?: TarotCardKey): TarotCardKey => {
  const availableCards = excluding ? cardKeys.filter((key) => key !== excluding) : cardKeys;
  return availableCards[Math.floor(Math.random() * availableCards.length)];
};

export default function TarotDraw() {
  const { t, pathFor } = useLocale();
  const [selectedCard, setSelectedCard] = useState<TarotCardKey>(() => drawCard());
  const [isRevealed, setIsRevealed] = useState(false);
  const card = t.tarotDraw.cards[selectedCard];

  const selectAgain = () => {
    setSelectedCard((currentCard) => drawCard(currentCard));
    setIsRevealed(false);
  };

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
          <div className={`tarot-card-scene${isRevealed ? ' is-revealed' : ''}`}>
            <div className="tarot-flip-inner">
              <div className="tarot-face tarot-face-back" aria-hidden={isRevealed}>
                <span className="tarot-card-back-frame">
                  <span className="tarot-card-back-name">{t.brand.name}</span>
                  <span className="tarot-card-back-symbol" aria-hidden="true">✦</span>
                  <span className="tarot-card-back-caption">✧ · ✧ · ✧</span>
                </span>
              </div>
              <div className="tarot-face tarot-face-front" aria-hidden={!isRevealed}>
                <TarotArtwork
                  className="tarot-card-art"
                  label={`${card.name} — ${card.theme}`}
                  tarotCard={selectedCard}
                />
                <span className="tarot-card-title">{card.name}</span>
                <span className="tarot-card-theme">{card.theme}</span>
              </div>
            </div>
          </div>

          <div
            aria-atomic="true"
            aria-live="polite"
            className="tarot-card-details"
            id="tarot-card-details"
          >
            {isRevealed ? (
              <>
                <span className="eyebrow">{card.theme}</span>
                <h2>{card.name}</h2>
                <p>{card.reflection}</p>
                <strong>{card.question}</strong>
              </>
            ) : (
              <p className="tarot-card-prompt">{t.tarotDraw.instruction}</p>
            )}
          </div>

          <div className="tarot-card-actions">
            {isRevealed ? (
              <button className="button button-outline" onClick={selectAgain} type="button">
                <RotateCcw size={16} aria-hidden="true" />
                {t.tarotDraw.reselectButton}
              </button>
            ) : (
              <button
                aria-controls="tarot-card-details"
                className="button button-primary"
                onClick={() => setIsRevealed(true)}
                type="button"
              >
                <Sparkles size={16} aria-hidden="true" />
                {t.tarotDraw.revealButton}
              </button>
            )}
          </div>
        </div>

        <p className="tarot-disclaimer">{t.tarotDraw.disclaimer}</p>
      </div>
    </section>
  );
}
