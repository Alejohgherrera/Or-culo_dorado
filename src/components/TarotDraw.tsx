import { ArrowDown, ArrowRight, MessageCircle, RotateCcw, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { trackWhatsAppClick } from '../config/analytics';
import { whatsappUrlWithMessage } from '../config/contact';
import { tarotCardContent } from '../i18n/tarotCards';
import { useLocale } from '../i18n/LocaleContext';
import type {
  TarotCardKey,
  TarotReadingCategory,
  TarotSpreadPosition,
} from '../i18n/types';

type ExperiencePhase =
  | 'intro'
  | 'shuffling'
  | 'stopping'
  | 'revealing'
  | 'summary'
  | 'leaving';

interface CardImage {
  src: string;
  width: number;
  height: number;
}

const cardKeys: TarotCardKey[] = [
  'fivePentacles',
  'wheelOfFortune',
  'lovers',
  'star',
  'hermit',
  'highPriestess',
  'empress',
  'temperance',
  'sun',
];

const positions: TarotSpreadPosition[] = ['current', 'unnoticed', 'guidance'];
const readingCategories: TarotReadingCategory[] = ['relationships', 'workMoney', 'personal'];

const tarotImages = import.meta.glob<string>('../assets/webp/tarot-*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
});

const imageFor = (filename: string) => {
  const image = Object.entries(tarotImages).find(([assetPath]) =>
    assetPath.slice(assetPath.lastIndexOf('/') + 1) === filename,
  )?.[1];

  if (!image) {
    throw new Error(`Missing optimized Tarot image in src/assets/webp: ${filename}`);
  }

  return image;
};

const cardImages: Record<TarotCardKey, CardImage> = {
  fivePentacles: {
    src: imageFor('tarot-five-pentacles.webp'),
    width: 678,
    height: 960,
  },
  wheelOfFortune: {
    src: imageFor('tarot-wheel-of-fortune.webp'),
    width: 564,
    height: 960,
  },
  lovers: {
    src: imageFor('tarot-lovers.webp'),
    width: 571,
    height: 960,
  },
  star: {
    src: imageFor('tarot-star.webp'),
    width: 640,
    height: 960,
  },
  hermit: {
    src: imageFor('tarot-hermit.webp'),
    width: 672,
    height: 960,
  },
  highPriestess: {
    src: imageFor('tarot-high-priestess.webp'),
    width: 640,
    height: 960,
  },
  empress: {
    src: imageFor('tarot-empress.webp'),
    width: 640,
    height: 960,
  },
  temperance: {
    src: imageFor('tarot-temperance.webp'),
    width: 347,
    height: 517,
  },
  sun: {
    src: imageFor('tarot-sun.webp'),
    width: 597,
    height: 960,
  },
};

const particles = Array.from({ length: 22 }, (_, index) => ({
  left: `${(index * 37 + 8) % 100}%`,
  top: `${(index * 61 + 9) % 100}%`,
  delay: `-${(index % 7) * 1.7}s`,
  drift: `${(index % 2 ? 1 : -1) * (12 + (index % 5) * 7)}px`,
}));

const drawThreeUniqueCards = () => {
  const shuffled = [...cardKeys];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled.slice(0, 3);
};

const tarotReservationMessage = (focus: string) =>
  `Hola, El Oráculo Dorado. Acabo de realizar una tirada de tres cartas y quisiera profundizar en mi lectura personalizada de tarot. Mi enfoque es: ${focus}.`;

export default function TarotDraw() {
  const { t } = useLocale();
  const [phase, setPhase] = useState<ExperiencePhase>('intro');
  const [focus, setFocus] = useState<TarotReadingCategory>('personal');
  const [selectedCardKeys, setSelectedCardKeys] = useState<TarotCardKey[]>([]);
  const [revealedCount, setRevealedCount] = useState(0);
  const [loadedCardKeys, setLoadedCardKeys] = useState<TarotCardKey[]>([]);
  const deckRef = useRef<HTMLDivElement>(null);
  const stopAnimationsRef = useRef<Animation[]>([]);
  const preloadedImagesRef = useRef(new Map<TarotCardKey, HTMLImageElement>());
  const exploreTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const phaseTransitions: Partial<Record<ExperiencePhase, {
      next: ExperiencePhase;
      delay: number;
    }>> = {
      intro: { next: 'shuffling', delay: 750 },
      stopping: { next: 'revealing', delay: 1150 },
    };
    const transition = phaseTransitions[phase];
    if (!transition) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timeout = window.setTimeout(
      () => setPhase(transition.next),
      reducedMotion ? 0 : transition.delay,
    );

    return () => window.clearTimeout(timeout);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'revealing') return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timeout = window.setTimeout(() => {
      if (revealedCount < selectedCardKeys.length) {
        setRevealedCount((count) => count + 1);
      } else {
        setPhase('summary');
      }
    }, reducedMotion ? 0 : 1150);

    return () => window.clearTimeout(timeout);
  }, [phase, revealedCount, selectedCardKeys.length]);

  useEffect(() => () => {
    stopAnimationsRef.current.forEach((animation) => animation.cancel());
    stopAnimationsRef.current = [];
    if (exploreTimeoutRef.current !== null) {
      window.clearTimeout(exploreTimeoutRef.current);
    }
  }, []);

  const stopDeck = () => {
    if (phase !== 'shuffling') return;

    const selectedCards = drawThreeUniqueCards();
    setSelectedCardKeys(selectedCards);
    setRevealedCount(0);
    setLoadedCardKeys([]);
    selectedCards.forEach((cardKey) => {
      if (preloadedImagesRef.current.has(cardKey)) return;
      const image = new Image();
      image.decoding = 'async';
      image.fetchPriority = 'high';
      image.src = cardImages[cardKey].src;
      preloadedImagesRef.current.set(cardKey, image);
    });

    stopAnimationsRef.current.forEach((animation) => animation.cancel());
    stopAnimationsRef.current = [];

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const selectedDeckIndices = [0, 2, 4];
    if (!reducedMotion) {
      deckRef.current?.querySelectorAll<HTMLElement>('.tarot-cinema-deck-card').forEach(
        (card, index) => {
          const selectionOrder = selectedDeckIndices.indexOf(index);
          const isSelected = selectionOrder >= 0;
          const currentStyle = window.getComputedStyle(card);
          const horizontalOffset = (selectionOrder - 1) * 58;
          const animation = card.animate(
            [
              { transform: currentStyle.transform, opacity: currentStyle.opacity },
              {
                transform: isSelected
                  ? `translate3d(${horizontalOffset}px, 0, 105px) rotateX(0deg) rotateY(0deg) rotateZ(${selectionOrder - 1}deg) scale(0.94)`
                  : 'translate3d(0, 0, -135px) rotateX(8deg) rotateY(-5deg) rotateZ(3deg) scale(0.78)',
                opacity: isSelected ? 1 : 0,
              },
            ],
            {
              duration: isSelected ? 1120 : 840,
              delay: isSelected ? selectionOrder * 100 : index * 35,
              easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
              fill: 'forwards',
            },
          );
          stopAnimationsRef.current.push(animation);
        },
      );
    }

    setPhase('stopping');
  };

  const chooseAgain = () => {
    stopAnimationsRef.current.forEach((animation) => animation.cancel());
    stopAnimationsRef.current = [];
    setSelectedCardKeys([]);
    setRevealedCount(0);
    setLoadedCardKeys([]);
    setPhase('shuffling');
  };

  const exploreSite = () => {
    setPhase('leaving');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (exploreTimeoutRef.current !== null) {
      window.clearTimeout(exploreTimeoutRef.current);
    }
    exploreTimeoutRef.current = window.setTimeout(() => {
      exploreTimeoutRef.current = null;
      document.getElementById('main-content')?.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }, reducedMotion ? 0 : 650);
  };

  const spreadCards = selectedCardKeys.map((key, index) => {
    const position = positions[index];
    if (!position) throw new Error('Tarot spread card has no matching position.');

    return {
      key,
      card: tarotCardContent[key],
      image: cardImages[key],
      position,
      revealed: index < revealedCount,
    };
  });
  const reservationUrl = whatsappUrlWithMessage(
    tarotReservationMessage(t.tarotDraw.categories[focus]),
  );
  const summaryInterpretation = spreadCards.length === 3
    ? t.tarotDraw.summaryInterpretation
      .replace('{current}', spreadCards[0].card.name)
      .replace('{unnoticed}', spreadCards[1].card.name)
      .replace('{guidance}', spreadCards[2].card.name)
    : '';
  const lastCard = spreadCards[2]?.card;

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

      <div className="tarot-cinema-content">
        <div className="tarot-cinema-brand">
          <img alt="" decoding="async" height="76" src="/brand-mark.webp" width="76" />
          <span>{t.brand.name}</span>
          <span className="tarot-cinema-brand-tagline">{t.brand.tagline}</span>
        </div>

        <span className="eyebrow tarot-cinema-eyebrow">
          <Sparkles aria-hidden="true" size={14} />
          {t.tarotDraw.eyebrow}
        </span>
        <h2 className="tarot-cinema-title" id="tarot-experience-title">{t.tarotDraw.title}</h2>

        <div
          aria-hidden="true"
          ref={deckRef}
          className={[
            'tarot-cinema-deck',
            phase === 'revealing' || phase === 'summary' ? 'is-hidden' : '',
            phase === 'stopping' ? 'is-leaving' : '',
          ].filter(Boolean).join(' ')}
        >
          {[0, 1, 2, 3, 4].map((card) => (
            <span className="tarot-cinema-deck-card" key={card}>
              <span className="tarot-cinema-card-sigil">✦</span>
            </span>
          ))}
        </div>

        {(phase === 'intro' || phase === 'shuffling') && (
          <>
            <p className="tarot-cinema-prompt" aria-live="polite">
              {phase === 'intro' ? t.tarotDraw.introDescription : t.tarotDraw.instruction}
            </p>
            <fieldset className="tarot-focus-picker">
              <legend>{t.tarotDraw.focusLabel}</legend>
              <div className="tarot-focus-options">
                {readingCategories.map((category) => (
                  <button
                    aria-pressed={focus === category}
                    className="tarot-focus-option"
                    key={category}
                    onClick={() => setFocus(category)}
                    type="button"
                  >
                    {t.tarotDraw.categories[category]}
                  </button>
                ))}
              </div>
            </fieldset>
          </>
        )}

        {(phase === 'revealing' || phase === 'summary') && (
          <>
            {phase === 'revealing' && (
              <p aria-live="polite" className="tarot-reveal-progress">
                {t.tarotDraw.revealProgress}: {revealedCount}/3
              </p>
            )}
            <div className="tarot-spread">
              {spreadCards.map(({ key, card, image, position, revealed }) => (
                <article
                  aria-label={`${t.tarotDraw.positions[position]} — ${revealed ? card.name : t.tarotDraw.unrevealedCardLabel}`}
                  className={`tarot-spread-card${revealed ? ' is-revealed' : ' is-pending'}`}
                  data-card-key={key}
                  data-position={position}
                  key={key}
                >
                  <span className="tarot-spread-position">{t.tarotDraw.positions[position]}</span>
                  <div className="tarot-cinema-flip-card">
                    <div className={`tarot-cinema-flip-inner${revealed ? ' is-flipped' : ''}`}>
                      <div aria-hidden="true" className="tarot-cinema-card-back">
                        <span>✦</span>
                      </div>
                      <div className="tarot-cinema-card-front">
                        <img
                          alt={revealed ? card.imageAlt : ''}
                          aria-hidden={!revealed}
                          className={`tarot-cinema-card-art${loadedCardKeys.includes(key) ? ' is-loaded' : ''}`}
                          decoding="async"
                          height={image.height}
                          loading="eager"
                          onLoad={() => setLoadedCardKeys((loaded) =>
                            loaded.includes(key) ? loaded : [...loaded, key])}
                          src={image.src}
                          width={image.width}
                        />
                      </div>
                    </div>
                  </div>

                  {revealed && (
                    <div className="tarot-spread-reading">
                      <h3>
                        <span>{card.romanNumeral}</span>
                        {card.name}
                      </h3>
                      <span className="tarot-reading-category">
                        {t.tarotDraw.cardCategoryLabel}: {t.tarotDraw.categories[card.category]}
                      </span>
                      <p className="tarot-reading-keywords">
                        <strong>{t.tarotDraw.keywordsLabel}:</strong> {card.keywords.join(' · ')}
                      </p>
                      <p className="tarot-reading-position-message">
                        <strong>{t.tarotDraw.positionMessageLabel}:</strong>{' '}
                        {card.positionInterpretations[position]}
                      </p>
                      <p className="tarot-reading-focus-message">
                        <strong>{t.tarotDraw.focusInterpretationLabel}:</strong>{' '}
                        {card.categoryInterpretations[focus]}
                      </p>
                      <details className="tarot-reading-details">
                        <summary>{t.tarotDraw.moreMeaningsLabel}</summary>
                        <p>
                          <strong>{t.tarotDraw.generalInterpretationLabel}:</strong>{' '}
                          {card.generalInterpretation}
                        </p>
                        {readingCategories.map((category) => (
                          <p key={category}>
                            <strong>{t.tarotDraw.categories[category]}:</strong>{' '}
                            {card.categoryInterpretations[category]}
                          </p>
                        ))}
                        <p>
                          <strong>{t.tarotDraw.reflectionLabel}:</strong> {card.reflection}
                        </p>
                        <p>
                          <strong>{t.tarotDraw.questionLabel}:</strong> {card.question}
                        </p>
                      </details>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </>
        )}

        {phase === 'summary' && lastCard && (
          <div className="tarot-reading-summary">
            <span className="eyebrow">{t.tarotDraw.eyebrow}</span>
            <h3>{t.tarotDraw.summaryTitle}</h3>
            <p>{t.tarotDraw.summaryIntro}</p>
            <p className="tarot-reading-summary-interpretation">{summaryInterpretation}</p>
            <div className="tarot-reading-summary-question">
              <strong>{t.tarotDraw.summaryQuestionLabel}</strong>
              <p>{lastCard.question}</p>
            </div>
            <p className="tarot-reading-invitation">{t.tarotDraw.invitation}</p>
            <div className="tarot-cinema-actions">
              <a
                className="button button-primary tarot-cinema-action"
                href={reservationUrl}
                onClick={(event) =>
                  trackWhatsAppClick(
                    { service: 'tarot', placement: 'tarot_draw' },
                    event.currentTarget,
                  )}
                rel="noopener noreferrer"
                target="_blank"
              >
                <MessageCircle aria-hidden="true" size={16} />
                {t.tarotDraw.reserveButton}
                <ArrowRight aria-hidden="true" size={16} />
              </a>
              <button
                className="button button-outline tarot-cinema-action"
                onClick={chooseAgain}
                type="button"
              >
                <RotateCcw aria-hidden="true" size={15} />
                {t.tarotDraw.reselectButton}
              </button>
              <button className="tarot-cinema-explore" onClick={exploreSite} type="button">
                {t.tarotDraw.exploreButton}
                <ArrowDown aria-hidden="true" size={15} />
              </button>
            </div>
          </div>
        )}

        {phase === 'shuffling' && (
          <div className="tarot-cinema-actions">
            <button
              className="button button-primary tarot-cinema-action"
              onClick={stopDeck}
              type="button"
            >
              {t.tarotDraw.stopButton}
            </button>
          </div>
        )}
      </div>

      <p className="tarot-cinema-disclaimer">{t.tarotDraw.disclaimer}</p>
    </section>
  );
}
