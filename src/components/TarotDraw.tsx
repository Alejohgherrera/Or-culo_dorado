import { ArrowDown, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import brandMark from '../assets/webp/brand-mark.webp';
import empressImage from '../assets/webp/tarot-empress.webp';
import hermitImage from '../assets/webp/tarot-hermit.webp';
import highPriestessImage from '../assets/webp/tarot-high-priestess.webp';
import starImage from '../assets/webp/tarot-star.webp';
import sunImage from '../assets/webp/tarot-sun.webp';
import temperanceImage from '../assets/webp/tarot-temperance.webp';
import { whatsappUrlWithMessage } from '../config/contact';
import { useLocale } from '../i18n/LocaleContext';
import type { Language, TarotCardKey } from '../i18n/types';

type ExperiencePhase =
  | 'intro'
  | 'shuffling'
  | 'stopping'
  | 'revealing'
  | 'revealed'
  | 'leaving';

const cardKeys: TarotCardKey[] = [
  'highPriestess',
  'empress',
  'hermit',
  'temperance',
  'star',
  'sun',
];

const cardImages: Record<TarotCardKey, { src: string; width: number; height: number }> = {
  highPriestess: { src: highPriestessImage, width: 640, height: 960 },
  empress: { src: empressImage, width: 640, height: 960 },
  hermit: { src: hermitImage, width: 672, height: 960 },
  temperance: { src: temperanceImage, width: 347, height: 517 },
  star: { src: starImage, width: 640, height: 960 },
  sun: { src: sunImage, width: 597, height: 960 },
};

const particles = Array.from({ length: 22 }, (_, index) => ({
  left: `${(index * 37 + 8) % 100}%`,
  top: `${(index * 61 + 9) % 100}%`,
  delay: `-${(index % 7) * 1.7}s`,
  drift: `${(index % 2 ? 1 : -1) * (12 + (index % 5) * 7)}px`,
}));

const tarotReservationMessage = (language: Language, cardName: string) => (
  language === 'es'
    ? `Hola, quiero reservar una lectura de tarot con El Oráculo Dorado. Acabo de realizar la selección de mi carta: ${cardName}. Me gustaría recibir información sobre cómo reservar una consulta.`
    : `Hello, I would like to book a tarot reading with El Oráculo Dorado. I just selected my card: ${cardName}. I would like more information about booking a reading.`
);

export default function TarotDraw() {
  const { t, language, switchLanguage } = useLocale();
  const [phase, setPhase] = useState<ExperiencePhase>('intro');
  const [selectedCardKey, setSelectedCardKey] = useState<TarotCardKey | null>(null);
  const [loadedCardKey, setLoadedCardKey] = useState<TarotCardKey | null>(null);
  const [cardFlipped, setCardFlipped] = useState(false);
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
      revealing: { next: 'revealed', delay: 950 },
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
    if (phase !== 'revealing') {
      if (phase !== 'revealed') setCardFlipped(false);
      return undefined;
    }

    const frame = window.requestAnimationFrame(() => setCardFlipped(true));
    return () => window.cancelAnimationFrame(frame);
  }, [phase]);

  useEffect(() => () => {
    stopAnimationsRef.current.forEach((animation) => animation.cancel());
    stopAnimationsRef.current = [];
    if (exploreTimeoutRef.current !== null) {
      window.clearTimeout(exploreTimeoutRef.current);
    }
  }, []);

  const stopDeck = () => {
    if (phase !== 'shuffling') return;

    const selectedIndex = Math.floor(Math.random() * cardKeys.length);
    const selectedCard = cardKeys[selectedIndex];
    const deckIndex = selectedIndex % 5;
    setLoadedCardKey(null);
    if (!preloadedImagesRef.current.has(selectedCard)) {
      const image = new Image();
      image.decoding = 'async';
      image.fetchPriority = 'high';
      image.src = cardImages[selectedCard].src;
      preloadedImagesRef.current.set(selectedCard, image);
    }
    stopAnimationsRef.current.forEach((animation) => animation.cancel());
    stopAnimationsRef.current = [];

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion) {
      deckRef.current?.querySelectorAll<HTMLElement>('.tarot-cinema-deck-card').forEach(
        (card, index) => {
          const isSelected = index === deckIndex;
          const currentStyle = window.getComputedStyle(card);
          const animation = card.animate(
            [
              { transform: currentStyle.transform, opacity: currentStyle.opacity },
              {
                transform: isSelected
                  ? 'translate3d(0, 0, 105px) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(1.05)'
                  : 'translate3d(0, 0, -135px) rotateX(8deg) rotateY(-5deg) rotateZ(3deg) scale(0.78)',
                opacity: isSelected ? 1 : 0,
              },
            ],
            {
              duration: isSelected ? 1120 : 840,
              delay: isSelected ? 0 : index * 35,
              easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
              fill: 'forwards',
            },
          );
          stopAnimationsRef.current.push(animation);
        },
      );
    }

    setSelectedCardKey(selectedCard);
    setPhase('stopping');
  };

  const chooseAgain = () => {
    stopAnimationsRef.current.forEach((animation) => animation.cancel());
    stopAnimationsRef.current = [];
    setSelectedCardKey(null);
    setLoadedCardKey(null);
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

  const selectedCard = selectedCardKey ? t.tarotDraw.cards[selectedCardKey] : null;
  const selectedImage = selectedCardKey ? cardImages[selectedCardKey] : null;
  const reservationUrl = selectedCard
    ? whatsappUrlWithMessage(tarotReservationMessage(language, selectedCard.name))
    : undefined;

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

        <div
          aria-hidden="true"
          ref={deckRef}
          className={[
            'tarot-cinema-deck',
            phase === 'revealed' ? 'is-hidden' : '',
            phase === 'revealing' ? 'is-leaving' : '',
          ].filter(Boolean).join(' ')}
        >
          {[0, 1, 2, 3, 4].map((card) => (
            <span className="tarot-cinema-deck-card" key={card}>
                <span className="tarot-cinema-card-sigil">✦</span>
            </span>
          ))}
        </div>

        {selectedCard && selectedCardKey && phase !== 'stopping' && (
          <div
            aria-atomic="true"
            aria-live="polite"
            className={`tarot-cinema-revelation${cardFlipped ? ' is-visible' : ''}`}
            key={selectedCardKey}
          >
            <div className="tarot-cinema-flip-card">
              <div className={`tarot-cinema-flip-inner${cardFlipped ? ' is-flipped' : ''}`}>
                <div aria-hidden="true" className="tarot-cinema-card-back">
                  <span>✦</span>
                </div>
                <div className="tarot-cinema-card-front">
                  {selectedImage && (
                    <img
                      alt={selectedCard.imageAlt}
                      className={`tarot-cinema-card-art${loadedCardKey === selectedCardKey ? ' is-loaded' : ''}`}
                      decoding="async"
                      height={selectedImage.height}
                      loading="eager"
                      onLoad={() => setLoadedCardKey(selectedCardKey)}
                      src={selectedImage.src}
                      width={selectedImage.width}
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
              {reservationUrl ? (
                <a
                  className="button button-primary tarot-cinema-action"
                  href={reservationUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {t.tarotDraw.reserveButton}
                  <ArrowRight aria-hidden="true" size={16} />
                </a>
              ) : (
                <button
                  className="button button-primary button-disabled tarot-cinema-action"
                  disabled
                  title={t.contact.whatsappUnavailable}
                  type="button"
                >
                  {t.tarotDraw.reserveButton}
                </button>
              )}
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
