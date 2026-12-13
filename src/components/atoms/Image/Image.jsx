/**
 * Atom: Image
 * A responsive, lazy-loaded <img> for the pre-optimised WebP files created by
 * `npm run images` (scripts/optimize-images.mjs).
 *
 * Why not next/image? Its optimiser needs a running server, and this site is a
 * static export. We get the same benefits ourselves:
 * - srcset: phones download the 480px file (~20-40 KB) instead of the 1200px one.
 * - width/height + aspect-ratio: the browser reserves space, so nothing jumps (CLS = 0).
 * - loading="lazy": below-the-fold images only load when scrolled near.
 * - priority: the hero image loads eagerly with high fetch priority (better LCP).
 *
 * @example <Image name="hundred-islands" alt="Islets in Alaminos" sizes="(min-width: 64rem) 33vw, 100vw" />
 */
import { withBase } from '@/lib/base-path';
import styles from './Image.module.css';

// Must match WIDTHS in scripts/optimize-images.mjs
export const IMAGE_WIDTHS = [480, 800, 1200];

export default function Image({
  name,
  alt,
  sizes = '100vw',
  ratio = '3 / 2',
  priority = false,
  rounded = false,
  className = '',
}) {
  const srcSet = IMAGE_WIDTHS.map((w) => `${withBase(`/images/${name}-${w}.webp`)} ${w}w`).join(', ');
  const [rw, rh] = ratio.split('/').map((n) => Number(n.trim()));

  return (
    // eslint-disable-next-line @next/next/no-img-element -- static export: see comment above
    <img
      className={`${styles.image} ${rounded ? styles.rounded : ''} ${className}`}
      src={withBase(`/images/${name}-800.webp`)}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={800}
      height={Math.round((800 * rh) / rw)}
      style={{ aspectRatio: ratio }}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      // lowercase: React 18 passes it straight to the HTML attribute
      fetchpriority={priority ? 'high' : 'auto'}
    />
  );
}
