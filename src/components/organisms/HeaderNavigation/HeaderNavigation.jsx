'use client';
/**
 * Organism: Header Navigation
 * Molecules/atoms used: Navigation Item, Icon.
 *
 * The site header: logo/home link + primary navigation.
 * - Phone/tablet (< 48rem): links are hidden behind a "Menu" button that toggles a panel.
 * - Desktop (>= 48rem): links are always visible in one row; the button is hidden.
 *
 * This is a Client Component ('use client') because it needs state (open/closed)
 * and the current URL (usePathname) for the active link. It is the only
 * interactive part of the header, so the JS cost is small.
 *
 * Accessibility: aria-expanded + aria-controls on the toggle, Escape closes the menu
 * and returns focus to the toggle, and the menu closes after navigation.
 *
 * @example <HeaderNavigation items={[{ href: '/', label: 'Home' }]} />
 */
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from '../../atoms';
import { NavItem } from '../../molecules';
import styles from './HeaderNavigation.module.css';

export default function HeaderNavigation({ items, siteName = 'Pangasinan Heritage', navId = 'primary-navigation' }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef(null);

  // Close the menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Escape closes the menu and puts focus back on the toggle button.
  useEffect(() => {
    if (!open) return undefined;
    function onKey(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const isActive = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <Link href="/" className={styles.brand}>
          <Icon name="waves" size={28} className={styles.logo} />
          <span>{siteName}</span>
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls={navId}
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? 'close' : 'menu'} size={24} />
          <span>{open ? 'Close' : 'Menu'}</span>
        </button>

        <nav
          id={navId}
          aria-label="Primary"
          className={`${styles.nav} ${open ? styles.open : ''}`}
        >
          <ul className={styles.list}>
            {items.map((item) => (
              <NavItem key={item.href} {...item} active={isActive(item.href)} onNavigate={() => setOpen(false)} />
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
