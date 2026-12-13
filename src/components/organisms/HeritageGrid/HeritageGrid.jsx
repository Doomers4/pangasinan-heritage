/**
 * Organism: Heritage Grid
 * Molecule used: Heritage Card.
 *
 * A responsive list of Heritage Cards. It is a semantic <ul>, so screen readers
 * announce "list, 6 items". It has no state of its own and renders on the server,
 * so it ships zero JavaScript to the browser.
 *
 * @example <HeritageGrid sites={sites} />
 * @example <HeritageGrid sites={featured} cardHeadingLevel={3} emptyMessage="No sites match." />
 */
import { HeritageCard } from '../../molecules';
import { Typography } from '../../atoms';
import styles from './HeritageGrid.module.css';

export default function HeritageGrid({
  sites,
  cardHeadingLevel = 3,
  emptyMessage = 'No heritage sites to show.',
  priorityCount = 0, // how many of the first cards load their image eagerly
}) {
  if (!sites.length) {
    return (
      <Typography variant="lead" tone="muted" className={styles.empty}>
        {emptyMessage}
      </Typography>
    );
  }

  return (
    <ul className={styles.grid}>
      {sites.map((site, index) => (
        <li key={site.slug} className={styles.cell}>
          <HeritageCard site={site} headingLevel={cardHeadingLevel} priority={index < priorityCount} />
        </li>
      ))}
    </ul>
  );
}
