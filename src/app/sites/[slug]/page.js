import { notFound } from 'next/navigation';
import { Button, Icon, Image, Typography } from '@/components/atoms';
import { HeritageGrid } from '@/components/organisms';
import { getAllSites, getSiteBySlug } from '@/data/heritage-sites';
import styles from './page.module.css';

// Static export: one HTML page per site is generated at build time.
export function generateStaticParams() {
  return getAllSites().map((site) => ({ slug: site.slug }));
}

export function generateMetadata({ params }) {
  const site = getSiteBySlug(params.slug);
  return site ? { title: site.name, description: site.summary } : {};
}

export default function SitePage({ params }) {
  const site = getSiteBySlug(params.slug);
  if (!site) notFound();

  const others = getAllSites().filter((s) => s.slug !== site.slug).slice(0, 3);

  return (
    <>
      <article className={`container ${styles.layout}`} aria-labelledby="site-title">
        <div className={styles.back}>
          <Button href="/sites/" variant="ghost" size="sm" iconStart="arrow-left">
            All heritage sites
          </Button>
        </div>

        <header className={styles.header}>
          <Typography variant="eyebrow">
            {site.category} · {site.town}
          </Typography>
          <Typography variant="h1" id="site-title">
            {site.name}
          </Typography>
          <Typography variant="lead" tone="muted">
            {site.summary}
          </Typography>
        </header>

        <div className={styles.media}>
          <Image name={site.image.name} alt={site.image.alt} priority rounded ratio="16 / 9" sizes="(min-width: 48rem) 48rem, 100vw" />
        </div>

        <div className={styles.content}>
          <div className={styles.prose}>
            <Typography variant="h2">About this place</Typography>
            {site.description.map((paragraph) => (
              <Typography key={paragraph.slice(0, 24)}>{paragraph}</Typography>
            ))}
            <Typography variant="h2" as="h2">Highlights</Typography>
            <ul className={styles.highlights}>
              {site.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <aside className={styles.facts} aria-label="Visitor information">
            <Typography variant="h3" as="h2">Plan your visit</Typography>
            <dl className={styles.factList}>
              <div>
                <dt><Icon name="map-pin" size={18} /> Location</dt>
                <dd>{site.town}, Pangasinan</dd>
              </div>
              <div>
                <dt><Icon name="info" size={18} /> Getting there</dt>
                <dd>{site.gettingThere}</dd>
              </div>
              <div>
                <dt><Icon name="sun" size={18} /> Best time to visit</dt>
                <dd>{site.bestTime}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </article>

      <section className="section" aria-labelledby="more-title">
        <div className="container">
          <Typography variant="h2" id="more-title" className={styles.moreTitle}>
            More places to discover
          </Typography>
          <HeritageGrid sites={others} />
        </div>
      </section>
    </>
  );
}
