/**
 * Atom: Icon
 * Inline SVG icons (no icon font, no extra HTTP request).
 * Icons inherit `currentColor`, so they automatically match the text colour around them.
 *
 * Accessibility:
 * - Decorative by default (aria-hidden) because most icons sit next to visible text.
 * - Pass `label` when the icon is the only content (e.g. an icon-only button) to expose it as an image.
 *
 * @example <Icon name="search" />
 * @example <Icon name="map-pin" size={20} label="Location" />
 */
import styles from './Icon.module.css';

// 24x24 stroke paths. Add a new icon by adding one entry here.
const PATHS = {
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM20 20l-4-4',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6 6 18',
  'map-pin': 'M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  'arrow-right': 'M5 12h14M13 6l6 6-6 6',
  'arrow-left': 'M19 12H5M11 6l-6 6 6 6',
  waves: 'M3 9c2 0 2-2 4.5-2S10 9 12 9s2.5-2 4.5-2S19 9 21 9M3 15c2 0 2-2 4.5-2s2.5 2 4.5 2 2.5-2 4.5-2 2.5 2 4.5 2',
  sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2',
  info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 11v5M12 8h.01',
};

export const ICON_NAMES = Object.keys(PATHS);

export default function Icon({ name, size = 24, label, className = '' }) {
  const d = PATHS[name];
  if (!d) {
    if (process.env.NODE_ENV !== 'production') console.warn(`Icon: unknown icon "${name}"`);
    return null;
  }
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true, focusable: 'false' };

  return (
    <svg
      className={`${styles.icon} ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...a11y}
    >
      <path d={d} />
    </svg>
  );
}
