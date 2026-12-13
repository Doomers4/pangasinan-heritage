import { Typography } from '@/components/atoms';
import HeritageExplorer from '@/components/organisms/HeritageExplorer';
import { getAllSites } from '@/data/heritage-sites';
import styles from './page.module.css';

export const metadata = {
  title: 'Heritage Sites',
  description: 'Search and browse heritage and nature sites across Pangasinan.',
};

export default function SitesPage() {
  return (
    <section className="section" aria-labelledby="sites-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.head}>
          <Typography variant="eyebrow">Explore</Typography>
          <Typography variant="h1" id="sites-title">
            Heritage sites of Pangasinan
          </Typography>
          <Typography variant="lead" tone="muted">
            Search by name, town or type of place, then open a site for travel tips.
          </Typography>
        </div>
        <HeritageExplorer sites={getAllSites()} cardHeadingLevel={2} />
      </div>
    </section>
  );
}
