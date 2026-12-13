/**
 * Molecule: Heritage Card
 * Atoms used: Image, Typography, Icon.
 *
 * Shows a short preview of one heritage site. Used only inside the Heritage Grid
 * (and wherever a list of sites is shown) to link to that site's detail page.
 *
 * Accessibility: the whole card is clickable, but only the title is a real link.
 * A CSS ::after "stretched link" makes the full card the hit area without
 * wrapping everything in <a> (screen readers then read just the site name).
 *
 * @example
 * <HeritageCard site={site} headingLevel={3} />
 */
import Link from 'next/link';
import { Image, Typography, Icon } from '../../atoms';
import styles from './HeritageCard.module.css';

export default function HeritageCard({ site, headingLevel = 3, priority = false }) {
  const { slug, name, town, category, summary, image } = site;
  const Heading = `h${headingLevel}`;

  return (
    <article className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.media}>
          <Image
            name={image.name}
            alt={image.alt}
            priority={priority}
            // Card is ~100% of a phone, ~50% of a tablet, ~33% of a desktop row.
            sizes="(min-width: 64rem) 22rem, (min-width: 40rem) 45vw, 92vw"
          />
          <span className={styles.badge}>{category}</span>
        </div>

        <div className={styles.body}>
          <Typography variant="small" tone="muted" className={styles.town}>
            <Icon name="map-pin" size={16} />
            {town}
          </Typography>
          <Typography variant="h3" as={Heading} className={styles.title}>
            <Link href={`/sites/${slug}/`} className={styles.link}>
              {name}
            </Link>
          </Typography>
          <Typography variant="body" className={styles.summary}>
            {summary}
          </Typography>
          <span className={styles.more} aria-hidden="true">
            Explore <Icon name="arrow-right" size={18} />
          </span>
        </div>
      </div>
    </article>
  );
}
