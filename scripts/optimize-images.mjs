import { mkdir, stat } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import sharp from 'sharp';

const images = [
  {
    input: 'src/logos/Portada.jpeg',
    output: 'public/cover.webp',
    max: 1600,
    quality: 80,
    avifOutput: 'public/cover.avif',
    avifQuality: 45,
    mobileAvifOutput: 'public/cover-mobile.avif',
    mobileAvifQuality: 35,
    // Preserve the centered crop already shown by object-fit on narrow phones.
    mobileCrop: { left: 539, top: 0, width: 522, height: 900 },
  },
  { input: 'src/logos/logo.jpeg', output: 'src/assets/webp/brand-mark.webp', max: 900, quality: 80 },
  // Light copy for the header (48 px) and the tarot intro (76 px), sharp up to 3x
  // screens. The 900 px original stays as the logo in the structured data.
  { input: 'src/logos/logo.jpeg', output: 'public/brand-mark-small.webp', max: 228, quality: 90 },
  { input: 'src/cartas/la extrella.jpeg', output: 'src/assets/webp/tarot-star.webp', max: 960, quality: 82 },
  { input: 'src/cartas/La Sacerdotisa Dorada.png', output: 'src/assets/webp/tarot-high-priestess.webp', max: 960, quality: 82 },
  { input: 'src/cartas/el sol.jpeg', output: 'src/assets/webp/tarot-sun.webp', max: 960, quality: 82 },
  { input: 'src/cartas/El Hermitan\u0303o.jpeg', output: 'src/assets/webp/tarot-hermit.webp', max: 960, quality: 82 },
  { input: 'src/cartas/la templanza.jpeg', output: 'src/assets/webp/tarot-temperance.webp', max: 960, quality: 72 },
  { input: 'src/cartas/La Emperatriz_ Reina de la Naturaleza.png', output: 'src/assets/webp/tarot-empress.webp', max: 960, quality: 82 },
  {
    input: 'src/cartas/Five of Pentacles _ Vintage, Spiritual _ Framed Prints & Posters_ – Animato.jpg',
    output: 'src/assets/webp/tarot-five-pentacles.webp',
    max: 960,
    quality: 82,
  },
  {
    input: 'src/cartas/Giant Rider-Waite® Tarot Deck _ U. S. Games Systems, Inc._ – Archaic Sanctum.jpg',
    output: 'src/assets/webp/tarot-wheel-of-fortune.webp',
    max: 960,
    quality: 82,
  },
  {
    input: 'src/cartas/The Lovers Tarot card meaning_ Attraction, love, beauty, trials.jpg',
    output: 'src/assets/webp/tarot-lovers.webp',
    max: 960,
    quality: 72,
  },
  {
    input: "src/assets/images/Shop The Perfect Valentine's Day Gifts Collection_ \u2013 IGLU.jpg",
    output: 'src/assets/webp/service-love.webp',
    max: 960,
    quality: 82,
  },
  {
    input: 'src/assets/images/Ritual de Fin de An\u0303o para atraer el Amor_ pareja, reconciliacio\u0301n o fortalecer vi\u0301nculo.jpg',
    output: 'src/assets/webp/service-sweetening.webp',
    max: 960,
    quality: 82,
  },
  {
    input: 'src/assets/images/Free Tarot Readings Online \u2014 Card Spreads _ MysticPull.jpg',
    output: 'src/assets/webp/service-tarot.webp',
    max: 960,
    quality: 82,
  },
  {
    input: 'src/assets/images/Sauge et esprits _ 4 traditions, un me\u0302me rituel_ \u2013 Aura Senteurs.jpg',
    output: 'src/assets/webp/service-cleansing.webp',
    max: 960,
    quality: 82,
  },
  // "Nuestra filosofía" (Home). Copy the output to public/philosophy-oracle.webp.
  {
    input: 'src/assets/images/filosofia-oraculo-dorado.png',
    output: 'src/assets/webp/philosophy-oracle.webp',
    max: 1280,
    quality: 82,
  },
  // "Ritual de Prosperidad y Abundancia". Copy the output to public/service-prosperity.webp.
  {
    input: 'src/assets/images/prosperidad-abundancia.png',
    output: 'src/assets/webp/service-prosperity.webp',
    max: 960,
    quality: 82,
  },
];

for (const image of images) {
  const inputPath = resolve(image.input);
  const outputPath = resolve(image.output);
  await mkdir(dirname(outputPath), { recursive: true });

  const output = await sharp(inputPath)
    .rotate()
    .resize({
      width: image.max,
      height: image.max,
      fit: 'inside',
      withoutEnlargement: true,
    })
    .webp({ quality: image.quality, effort: 5 })
    .toFile(outputPath);

  const source = await stat(inputPath);
  console.log(
    `${image.output}: ${(source.size / 1024).toFixed(0)} KB -> ${(output.size / 1024).toFixed(0)} KB (${output.width}x${output.height})`,
  );

  if (image.avifOutput) {
    const avifOutputPath = resolve(image.avifOutput);
    const avifOutput = await sharp(inputPath)
      .rotate()
      .resize({
        width: image.max,
        height: image.max,
        fit: 'inside',
        withoutEnlargement: true,
      })
      .avif({ quality: image.avifQuality, effort: 5 })
      .toFile(avifOutputPath);
    console.log(
      `${image.avifOutput}: ${(source.size / 1024).toFixed(0)} KB -> ${(avifOutput.size / 1024).toFixed(0)} KB (${avifOutput.width}x${avifOutput.height})`,
    );
  }

  if (image.mobileAvifOutput && image.mobileCrop) {
    const mobileAvifOutputPath = resolve(image.mobileAvifOutput);
    const mobileAvifOutput = await sharp(inputPath)
      .rotate()
      .extract(image.mobileCrop)
      .avif({ quality: image.mobileAvifQuality, effort: 5 })
      .toFile(mobileAvifOutputPath);
    console.log(
      `${image.mobileAvifOutput}: ${(source.size / 1024).toFixed(0)} KB -> ${(mobileAvifOutput.size / 1024).toFixed(0)} KB (${mobileAvifOutput.width}x${mobileAvifOutput.height})`,
    );
  }
}
