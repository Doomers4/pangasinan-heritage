/**
 * Image pipeline: assets/originals/*  ->  public/images/<name>-<width>.webp
 *
 * Run with `npm run images` after adding or replacing an image.
 * Accepts .jpg, .jpeg, .png, .webp and .svg originals. For every width in WIDTHS
 * the original is cropped to 3:2 and saved as WebP (quality 72).
 *
 * Images are NEVER enlarged: if an original is narrower than a target width, that
 * file is saved at the original's width instead (upscaling only adds bytes and blur).
 * The file name keeps the target width so the Image atom's srcset stays the same.
 */
import { readdir, mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const WIDTHS = [480, 800, 1200]; // keep in sync with IMAGE_WIDTHS in src/components/atoms/Image/Image.jsx
const SRC = path.resolve('assets/originals');
const OUT = path.resolve('public/images');
const EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.svg']);

await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC)).filter((f) => EXT.has(path.extname(f).toLowerCase()));

let total = 0;
for (const file of files) {
  const name = path.parse(file).name;
  const input = path.join(SRC, file);
  const isVector = path.extname(file).toLowerCase() === '.svg';
  const { width: originalWidth } = await sharp(input).metadata();

  for (const target of WIDTHS) {
    const width = isVector ? target : Math.min(target, originalWidth);
    const out = path.join(OUT, `${name}-${target}.webp`);
    await sharp(input, { density: 300 })
      .resize({ width, height: Math.round((width * 2) / 3), fit: 'cover', position: 'attention' })
      .webp({ quality: 72, effort: 6 })
      .toFile(out);
    const { size } = await stat(out);
    total += size;
    const note = width < target ? `  (capped at original ${width}px)` : '';
    console.log(`${path.basename(out).padEnd(34)} ${(size / 1024).toFixed(1).padStart(6)} KB${note}`);
  }
}
console.log(`\n${files.length} originals -> ${files.length * WIDTHS.length} files, ${(total / 1024).toFixed(1)} KB total`);
