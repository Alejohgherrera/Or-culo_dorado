// Pictures of the love page (/es/amarres-de-amor/): AVIF and WebP copies of the
// originals in src/assets/images/amarres/, written to public/images/amarres/.
// Run with: node scripts/optimize-love-images.mjs
//
// - `trim` removes the white strip some originals keep along an edge, from
//   being cut out of a larger picture (pixels from the left and from the top).
// - `widths` lists the widths to write, largest first: the largest is saved
//   as <name>.<format>, the others as <name>-<width>.<format>, for phones.
//   Without `widths`, the picture keeps its own width.
// Pictures are never enlarged.
import { mkdir, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import sharp from 'sharp';

const SOURCE = 'src/assets/images/amarres';
const OUTPUT = 'public/images/amarres';

const images = [
  { input: '01-hero-velas-rosas.jpg', name: 'hero-velas', widths: [1672, 828] },
  { input: '02-amarres-rosas-rojas.jpg', name: 'amarres-rosas', trim: { left: 9 } },
  { input: '03-endulzamientos-miel.jpg', name: 'endulzamientos-miel', trim: { left: 18 } },
  { input: '04-reconciliacion-farol-corazon.jpg', name: 'reconciliacion-farol', trim: { top: 7 } },
  // Shown at most about 470 px wide: 960 px is sharp on 2x screens.
  { input: '05-orientacion-tarot-sin-texto.jpg', name: 'orientacion-tarot', widths: [960] },
  { input: '06-cta-vela-rosa.png', name: 'cta-vela', widths: [1672, 828] },
];

await mkdir(resolve(OUTPUT), { recursive: true });

for (const image of images) {
  const inputPath = resolve(SOURCE, image.input);
  const { width, height } = await sharp(inputPath).metadata();
  const left = image.trim?.left ?? 0;
  const top = image.trim?.top ?? 0;
  const region = { left, top, width: width - left, height: height - top };
  const widths = image.widths ?? [region.width];
  const source = await stat(inputPath);

  for (const [index, targetWidth] of widths.entries()) {
    const suffix = index === 0 ? '' : `-${targetWidth}`;
    for (const [format, options] of [
      ['avif', { quality: 55, effort: 6 }],
      ['webp', { quality: 84, effort: 6 }],
    ]) {
      const file = `${image.name}${suffix}.${format}`;
      const output = await sharp(inputPath)
        .rotate()
        .extract(region)
        .resize({ width: targetWidth, withoutEnlargement: true })
        [format](options)
        .toFile(resolve(OUTPUT, file));
      console.log(
        `${OUTPUT}/${file}: ${(source.size / 1024).toFixed(0)} KB -> ${(output.size / 1024).toFixed(0)} KB (${output.width}x${output.height})`,
      );
    }
  }
}
