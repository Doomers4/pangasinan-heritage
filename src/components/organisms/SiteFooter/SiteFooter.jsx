/**
 * Organism: Site Footer
 * A simple contentinfo landmark with secondary links and credits.
 * Server Component: ships no JavaScript.
 */
import Link from 'next/link';
import styles from './SiteFooter.module.css';

export default function SiteFooter({ links = [] }) {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div>
          <p className={styles.title}>Pangasinan Heritage Digital Showcase</p>
          <p className={styles.note}>
            A student prototype for the Pangasinan Provincial Tourism Office scenario
            (Activity 1.1). Photos are used for educational purposes; see the About page for credits.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className={styles.links}>
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
