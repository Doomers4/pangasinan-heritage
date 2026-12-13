import { Button, Typography } from '@/components/atoms';
import styles from './page.module.css';

export const metadata = {
  title: 'About',
  description: 'How the Pangasinan Heritage Digital Showcase was built for speed, accessibility and easy maintenance.',
};

const PRINCIPLES = [
  { title: 'Lightning fast', text: 'Every page is pre-built as static HTML. Most components are React Server Components that send no JavaScript, fonts are system fonts, and images are small WebP files sized to each screen.' },
  { title: 'Mobile-first', text: 'Styles are written for a 360px phone first and enhanced for tablets and desktops with fluid type, intrinsic grids and container queries.' },
  { title: 'Maintainable', text: 'Components follow Atomic Design (atoms, molecules, organisms) and the content lives in one data file, separate from the layout.' },
  { title: 'Accessible', text: 'Built to WCAG 2.1 AA: skip link, landmarks, keyboard support, visible focus, labelled form fields, live search results and checked colour contrast.' },
  { title: 'Deployable', text: '`next build` outputs a plain /out folder that can be hosted on any static or JAMstack host such as Netlify, Vercel or GitHub Pages.' },
];

export default function AboutPage() {
  return (
    <section className="section" aria-labelledby="about-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.head}>
          <Typography variant="eyebrow">About the project</Typography>
          <Typography variant="h1" id="about-title">
            Built for every visitor, even on slow mobile data
          </Typography>
          <Typography variant="lead" tone="muted">
            The Pangasinan Heritage Digital Showcase is a prototype for the Provincial Tourism Office scenario.
            It promotes the province’s heritage sites with a site that is fast, accessible and easy to update.
          </Typography>
        </div>

        <ul className={styles.principles}>
          {PRINCIPLES.map((p) => (
            <li key={p.title} className={styles.principle}>
              <Typography variant="h3" as="h2">{p.title}</Typography>
              <Typography tone="muted">{p.text}</Typography>
            </li>
          ))}
        </ul>

        <div className={styles.head}>
          <Typography variant="h2">Image credits</Typography>
          <Typography tone="muted">
            Photographs of the heritage sites are used for educational, non-commercial purposes in this student
            prototype and remain the property of their photographers. They are resized and converted to WebP
            by the project’s image script: put a file in <code>assets/originals/</code> and run
            <code> npm run images</code>.
          </Typography>
        </div>

        <div>
          <Button href="/design-system/" variant="secondary" iconEnd="arrow-right">
            View the design system
          </Button>
        </div>
      </div>
    </section>
  );
}
