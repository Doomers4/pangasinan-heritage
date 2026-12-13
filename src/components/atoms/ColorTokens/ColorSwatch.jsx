/**
 * Atom: Color Tokens (ColorSwatch)
 * Displays one design token so designers and developers can see the palette
 * and copy the exact variable name. The swatch colour is read from the live CSS
 * variable, so it always shows what the site really uses.
 *
 * @example <ColorSwatch token={COLOR_TOKENS[0]} />
 */
import styles from './ColorSwatch.module.css';

export default function ColorSwatch({ token }) {
  const { name, value, usage, contrast } = token;
  return (
    <figure className={styles.swatch}>
      <div className={styles.chip} style={{ background: `var(${name})` }} aria-hidden="true" />
      <figcaption className={styles.caption}>
        <code className={styles.name}>{name}</code>
        <span className={styles.value}>{value}</span>
        <span className={styles.usage}>{usage}</span>
        <span className={styles.contrast}>{contrast}</span>
      </figcaption>
    </figure>
  );
}
