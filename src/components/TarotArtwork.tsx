import type { TarotCardKey } from '../i18n/types';

interface TarotArtworkProps {
  tarotCard: TarotCardKey;
  label: string;
  className?: string;
}

export default function TarotArtwork({ tarotCard, label, className }: TarotArtworkProps) {
  return (
    <svg
      aria-label={label}
      className={className}
      fill="none"
      role="img"
      viewBox="0 0 220 310"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="7" y="7" width="206" height="296" rx="3" stroke="#D4AF37" strokeOpacity=".62" />
      <rect x="14" y="14" width="192" height="282" rx="2" stroke="#D4AF37" strokeOpacity=".2" />
      {tarotCard === 'star' && (
        <g stroke="#EAD38B" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="110" cy="106" r="64" strokeOpacity=".28" />
          <circle cx="110" cy="106" r="47" strokeOpacity=".42" />
          <path
            d="m110 48 10 39 30-27-17 36 42-7-37 21 37 19-42-5 17 38-30-28-10 42-10-42-30 28 17-38-42 5 37-19-37-21 42 7-17-36 30 27 10-39Z"
            fill="#D4AF37"
            fillOpacity=".13"
            strokeWidth="1.3"
          />
          <circle cx="110" cy="106" r="8" fill="#EAD38B" fillOpacity=".72" />
          <path d="M37 213c19-11 38-11 57 0s38 11 57 0 22-10 32-6M37 231c19-11 38-11 57 0s38 11 57 0 22-10 32-6" strokeOpacity=".72" />
          <path d="m51 73 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Zm116-16 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Zm-4 96 2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" fill="#EAD38B" stroke="none" />
        </g>
      )}
      {tarotCard === 'temperance' && (
        <g stroke="#EAD38B" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="110" cy="75" r="35" strokeOpacity=".28" />
          <path d="M110 33v18m0 48v18m-42-42h18m48 0h18M80 45l13 13m34 34 13 13m0-60-13 13m-34 34-13 13" strokeOpacity=".55" />
          <path d="M61 154h40l-5 48H66l-5-48Zm58 0h40l-5 48h-30l-5-48Z" fill="#54216F" fillOpacity=".3" strokeWidth="1.4" />
          <path d="M66 166h30m28 0h30M101 163c5 0 7 3 9 8 2-5 4-8 9-8m-18 17c4-3 6-6 9-9 3 3 5 6 9 9m-18 8c4-3 6-6 9-9 3 3 5 6 9 9" strokeWidth="1.4" />
          <path d="M56 228c18-12 37-12 54 0 17 12 36 12 54 0" strokeOpacity=".7" />
          <circle cx="110" cy="135" r="5" fill="#EAD38B" fillOpacity=".75" />
        </g>
      )}
      {tarotCard === 'hermit' && (
        <g stroke="#EAD38B" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="110" cy="86" r="55" strokeOpacity=".25" />
          <path d="m31 239 42-70 27 39 30-57 60 88H31Z" fill="#54216F" fillOpacity=".38" strokeWidth="1.4" />
          <path d="m72 169 16 24m42-42 16 29" strokeOpacity=".8" />
          <path d="M96 151c0-25 13-43 31-43s31 18 31 43v59H96v-59Z" fill="#17101E" strokeWidth="1.5" />
          <path d="m91 151 36-52 36 52H91Z" fill="#54216F" fillOpacity=".7" strokeWidth="1.4" />
          <path d="M126 136v26m-8-7 8-7 8 7m-8 7-8 7 8 7 8-7" />
          <path d="M169 144h18v30h-18z" fill="#D4AF37" fillOpacity=".16" />
          <circle cx="178" cy="159" r="9" fill="#EAD38B" fillOpacity=".48" />
          <path d="M166 144v-8a12 12 0 0 1 24 0v8M42 250h136" strokeOpacity=".72" />
          <path d="m50 83 2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" fill="#EAD38B" stroke="none" />
        </g>
      )}
    </svg>
  );
}
