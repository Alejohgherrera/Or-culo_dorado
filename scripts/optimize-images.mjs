import { mkdir, stat } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import sharp from 'sharp';

const images = [
  { input: 'src/logos/Portada.jpeg', output: 'public/cover.webp', max: 1600, quality: 80 },
  { input: 'src/logos/logo.jpeg', output: 'src/assets/webp/brand-mark.webp', max: 900, quality: 80 },
  { input: 'src/cartas/la extrella.jpeg', output: 'src/assets/webp/tarot-star.webp', max: 960, quality: 82 },
  { input: 'src/cartas/La Sacerdotisa Dorada.png', output: 'src/assets/webp/tarot-high-priestess.webp', max: 960, quality: 82 },
  { input: 'src/cartas/el sol.jpeg', output: 'src/assets/webp/tarot-sun.webp', max: 960, quality: 82 },
  { input: 'src/cartas/El Hermitan\u0303o.jpeg', output: 'src/assets/webp/tarot-hermit.webp', max: 960, quality: 82 },
  { input: 'src/cartas/la templanza.jpeg', output: 'src/assets/webp/tarot-temperance.webp', max: 960, quality: 72 },
  { input: 'src/cartas/La Emperatriz_ Reina de la Naturaleza.png', output: 'src/assets/webp/tarot-empress.webp', max: 960, quality: 82 },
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
    `${image.output}: ${(source.size / 1024).toFixed(0)} KB -> ${(output.size / 1024).toFixed(0)} KB`,
  );
}
