import './globals.css';
import HeaderNavigation from '@/components/organisms/HeaderNavigation';
import { SiteFooter } from '@/components/organisms';
import { NAV_ITEMS, SITE } from '@/lib/site-config';

export const metadata = {
  title: { default: SITE.title, template: `%s | ${SITE.name}` },
  description: SITE.description,
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0b3a4a',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <HeaderNavigation items={NAV_ITEMS} siteName={SITE.name} />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter links={NAV_ITEMS} />
      </body>
    </html>
  );
}
