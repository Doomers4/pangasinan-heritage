/**
 * Living style guide: every atom, molecule and organism rendered with real data.
 * Each demo is wrapped in [data-preview="..."] so the manual's screenshots can be
 * captured automatically from this page.
 */
import { Button, ColorSwatch, COLOR_TOKENS, Icon, ICON_NAMES, Image, Typography } from '@/components/atoms';
import { HeritageCard, NavItem, SearchForm } from '@/components/molecules';
import { HeritageGrid } from '@/components/organisms';
import HeaderNavigation from '@/components/organisms/HeaderNavigation';
import { getAllSites } from '@/data/heritage-sites';
import { NAV_ITEMS } from '@/lib/site-config';
import styles from './page.module.css';

export const metadata = {
  title: 'Design System',
  description: 'Atomic Design component library for the Pangasinan Heritage Digital Showcase.',
};

function Demo({ id, title, level, usage, children, wide = false }) {
  return (
    <section className={styles.demo} aria-labelledby={`ds-${id}`}>
      <div className={styles.demoHead}>
        <Typography variant="eyebrow" as="p">{level}</Typography>
        <Typography variant="h3" as="h3" id={`ds-${id}`}>{title}</Typography>
        <Typography variant="small" tone="muted">{usage}</Typography>
      </div>
      <div className={`${styles.preview} ${wide ? styles.wide : ''}`} data-preview={id}>
        {children}
      </div>
    </section>
  );
}

export default function DesignSystemPage() {
  const sites = getAllSites();

  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.intro}>
        <Typography variant="eyebrow">Atomic Design</Typography>
        <Typography variant="h1">Design System</Typography>
        <Typography variant="lead" tone="muted">
          The building blocks of the showcase, from the smallest atoms to full page sections.
          Every example below is the real component, rendered with real content.
        </Typography>
      </header>

      {/* ---------------- ATOMS ---------------- */}
      <section aria-labelledby="atoms-title" className={styles.level}>
        <Typography variant="h2" id="atoms-title">Atoms</Typography>

        <Demo id="button" level="Atom" title="Button" usage="Actions (button) and calls to action that navigate (link).">
          <div className={styles.row}>
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button disabled>Disabled</Button>
          </div>
          <div className={styles.row}>
            <Button size="sm">Small</Button>
            <Button size="md" iconEnd="arrow-right">Medium + icon</Button>
            <Button size="lg" iconStart="search">Large + icon</Button>
          </div>
        </Demo>

        <Demo id="typography" level="Atom" title="Typography" usage="All headings and text. Variant = look, `as` = HTML element.">
          <div className={styles.stack}>
            <Typography variant="eyebrow">Eyebrow · Alaminos City</Typography>
            <Typography variant="display" as="p">Display</Typography>
            <Typography variant="h1" as="p">Heading 1</Typography>
            <Typography variant="h2" as="p">Heading 2</Typography>
            <Typography variant="h3" as="p">Heading 3</Typography>
            <Typography variant="lead">Lead: an introductory paragraph that sets the scene.</Typography>
            <Typography>Body: the default reading text for descriptions and articles.</Typography>
            <Typography variant="small" tone="muted">Small / muted: captions and meta information.</Typography>
          </div>
        </Demo>

        <Demo id="color-tokens" level="Atom" title="Color Tokens" usage="Never hard-code colours: use these CSS variables." wide>
          <div className={styles.swatches}>
            {COLOR_TOKENS.map((token) => (
              <ColorSwatch key={token.name} token={token} />
            ))}
          </div>
        </Demo>

        <Demo id="icon" level="Atom" title="Icon" usage="Inline SVG icons next to text, or alone with a label.">
          <ul className={styles.icons}>
            {ICON_NAMES.map((name) => (
              <li key={name}>
                <Icon name={name} size={28} />
                <code>{name}</code>
              </li>
            ))}
          </ul>
        </Demo>

        <Demo id="image" level="Atom" title="Image" usage="Responsive WebP images with srcset, lazy loading and no layout shift.">
          <div className={styles.imageRow}>
            <figure>
              <Image name="bolinao-lighthouse" alt="Cape Bolinao Lighthouse from above" rounded sizes="(min-width: 40rem) 20rem, 92vw" />
              <figcaption>ratio 3 / 2 (default)</figcaption>
            </figure>
            <figure>
              <Image name="bolinao-falls" alt="Bolinao Falls" rounded ratio="1 / 1" sizes="(min-width: 40rem) 14rem, 92vw" />
              <figcaption>ratio 1 / 1</figcaption>
            </figure>
          </div>
        </Demo>
      </section>

      {/* ---------------- MOLECULES ---------------- */}
      <section aria-labelledby="molecules-title" className={styles.level}>
        <Typography variant="h2" id="molecules-title">Molecules</Typography>

        <Demo id="heritage-card" level="Molecule" title="Heritage Card" usage="Preview of one heritage site inside a grid or list." wide>
          <div className={styles.cardDemo}>
            <div className={styles.cardNarrow}>
              <HeritageCard site={sites[0]} headingLevel={4} />
            </div>
            <div className={styles.cardWide}>
              <HeritageCard site={sites[1]} headingLevel={4} />
            </div>
          </div>
        </Demo>

        <Demo id="search-form" level="Molecule" title="Search Form" usage="Searching the list of heritage sites.">
          <SearchForm id="ds-search" />
        </Demo>

        <Demo id="nav-item" level="Molecule" title="Navigation Item" usage="One link inside the header or footer navigation.">
          <ul className={styles.row} style={{ padding: 0 }}>
            <NavItem href="/" label="Default" />
            <NavItem href="/design-system/" label="Active (current page)" active />
            <NavItem href="/sites/" label="With icon" icon="map-pin" />
          </ul>
        </Demo>
      </section>

      {/* ---------------- ORGANISMS ---------------- */}
      <section aria-labelledby="organisms-title" className={styles.level}>
        <Typography variant="h2" id="organisms-title">Organisms</Typography>

        <Demo id="heritage-grid" level="Organism" title="Heritage Grid" usage="Any list of heritage sites: home, search results, related sites." wide>
          <HeritageGrid sites={sites.slice(0, 3)} cardHeadingLevel={4} />
        </Demo>

        <Demo id="header-navigation" level="Organism" title="Header Navigation" usage="Top of every page (rendered once in the root layout)." wide>
          <div className={styles.headerDemo}>
            <HeaderNavigation items={NAV_ITEMS} navId="ds-navigation" />
          </div>
        </Demo>
      </section>
    </div>
  );
}
