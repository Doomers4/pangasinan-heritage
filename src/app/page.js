import { Button, Image, Typography } from '@/components/atoms';
import { HeritageGrid } from '@/components/organisms';
import { getAllSites } from '@/data/heritage-sites';
import styles from './page.module.css';

export default function HomePage() {
  const sites = getAllSites();
  const featured = sites.slice(0, 3);

  return (
    <>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroText}>
            <Typography variant="eyebrow">Province of Pangasinan</Typography>
            <Typography variant="display" id="hero-title">
              Islands, lighthouses and hot springs, all in one province.
            </Typography>
            <Typography variant="lead" tone="muted">
              Plan a trip to Pangasinan’s best-loved heritage sites, from the Hundred Islands of
              Alaminos to the century-old lighthouse of Bolinao.
            </Typography>
            <div className={styles.actions}>
              <Button href="/sites/" size="lg" iconEnd="arrow-right" fullWidth>
                Explore heritage sites
              </Button>
              <Button href="/about/" size="lg" variant="secondary" fullWidth>
                About this project
              </Button>
            </div>
          </div>
          <div className={styles.heroMedia}>
            <Image
              name="hundred-islands"
              alt="Forested islands scattered across a turquoise sea"
              priority
              rounded
              ratio="4 / 3"
              sizes="(min-width: 64rem) 34rem, 92vw"
            />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="featured-title">
        <div className="container">
          <div className={styles.sectionHead}>
            <Typography variant="h2" id="featured-title">
              Featured destinations
            </Typography>
            <Button href="/sites/" variant="ghost" iconEnd="arrow-right">
              See all {sites.length} sites
            </Button>
          </div>
          <HeritageGrid sites={featured} />
        </div>
      </section>
    </>
  );
}
