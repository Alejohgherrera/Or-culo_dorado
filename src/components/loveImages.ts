// Pictures of the love page (/es/amarres-de-amor/), in one place so they can be
// swapped without touching the layout. Originals: src/assets/images/amarres/;
// the AVIF and WebP copies in public/images/amarres/ are made by
// scripts/optimize-love-images.mjs. Width and height are those of the files:
// the page uses them to reserve the space before the picture loads.

export interface LoveImage {
  avif: string;
  webp: string;
  width: number;
  height: number;
  objectPosition?: string;
  // Smaller copies for phones (see scripts/optimize-love-images.mjs), and the
  // width the picture is drawn at, for the browser to choose among them.
  smallerWidths?: number[];
  sizes?: string;
}

const dir = '/images/amarres';

const picture = (
  name: string,
  width: number,
  height: number,
  objectPosition?: string,
  more?: Pick<LoveImage, 'smallerWidths' | 'sizes'>,
): LoveImage => ({
  avif: `${dir}/${name}.avif`,
  webp: `${dir}/${name}.webp`,
  width,
  height,
  objectPosition,
  ...more,
});

// "a.avif 1672w, a-828.avif 828w": every copy of a picture with its width.
export const srcSetOf = (image: LoveImage, format: 'avif' | 'webp') =>
  [
    `${image[format]} ${image.width}w`,
    ...(image.smallerWidths ?? []).map((w) => `${image[format].replace(`.${format}`, `-${w}.${format}`)} ${w}w`),
  ].join(', ');

export const loveImages = {
  // The hero fills its frame by height, so it is drawn wider than the frame:
  // about 1500 px on wide screens, up to 860 px when stacked on tablets and
  // about 680 px on phones. Phones with 2x screens still need the large copy.
  hero: picture('hero-velas', 1672, 941, '74% 50%', {
    smallerWidths: [828],
    sizes: '(min-width: 1021px) 1500px, (min-width: 701px) 860px, 680px',
  }),
  // Same order as the spiritual work cards: amarres, endulzamientos,
  // reconciliación, orientación.
  works: [
    picture('amarres-rosas', 529, 454, '40% 50%'),
    picture('endulzamientos-miel', 547, 454, '45% 50%'),
    picture('reconciliacion-farol', 541, 466, '42% 45%'),
    picture('orientacion-tarot', 960, 540, '50% 50%'),
  ],
  // Same layout as the hero: candle and rose on the right of the frame.
  finalCta: picture('cta-vela', 1672, 941, '90% 50%', {
    smallerWidths: [828],
    sizes: '(min-width: 1021px) 1500px, (min-width: 701px) 860px, 680px',
  }),
};
