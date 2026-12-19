// Generates the favicons and app icons from the official logo.
// The logo is only resized (no crop, no redrawing), so every icon keeps the
// original design. public/favicon.svg is kept as a file but no longer linked.
import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import sharp from 'sharp';

const source = resolve('src/logos/logo.jpeg');

const pngIcons = [
  // Google Search recommends square favicons larger than 48x48.
  { output: 'public/favicon-48.png', size: 48 },
  { output: 'public/favicon-96.png', size: 96 },
  { output: 'public/apple-touch-icon.png', size: 180 },
  { output: 'public/icon-192.png', size: 192 },
  { output: 'public/icon-512.png', size: 512 },
];

const icoSizes = [16, 32, 48];

const renderPng = (size) =>
  sharp(source)
    .rotate()
    .resize(size, size, { fit: 'cover', kernel: sharp.kernel.lanczos3 })
    // A 256-colour palette keeps the gradients of the logo while cutting the
    // larger icons to a fraction of their truecolour size.
    .png({ compressionLevel: 9, palette: size > 48, quality: 90, effort: 10 })
    .toBuffer();

for (const icon of pngIcons) {
  const png = await renderPng(icon.size);
  await writeFile(resolve(icon.output), png);
  console.log(`${icon.output}: ${icon.size}x${icon.size}, ${(png.length / 1024).toFixed(1)} KB`);
}

// ICO container with PNG-encoded entries (supported by every current browser).
const entries = await Promise.all(icoSizes.map(async (size) => ({ size, png: await renderPng(size) })));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(entries.length, 4);

const directory = Buffer.alloc(16 * entries.length);
let offset = header.length + directory.length;
entries.forEach(({ size, png }, index) => {
  const base = index * 16;
  directory.writeUInt8(size, base); // width
  directory.writeUInt8(size, base + 1); // height
  directory.writeUInt8(0, base + 2); // palette
  directory.writeUInt8(0, base + 3); // reserved
  directory.writeUInt16LE(1, base + 4); // color planes
  directory.writeUInt16LE(32, base + 6); // bits per pixel
  directory.writeUInt32LE(png.length, base + 8);
  directory.writeUInt32LE(offset, base + 12);
  offset += png.length;
});

const ico = Buffer.concat([header, directory, ...entries.map(({ png }) => png)]);
await writeFile(resolve('public/favicon.ico'), ico);
console.log(`public/favicon.ico: ${icoSizes.join(', ')} px, ${(ico.length / 1024).toFixed(1)} KB`);
