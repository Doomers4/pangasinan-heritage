/**
 * Molecule: Navigation Item
 * Atom used: Icon (optional).
 *
 * One link in the site navigation. When `active` is true it gets
 * aria-current="page", which screen readers announce as "current page",
 * and a visible underline (state is not shown by colour alone, WCAG 1.4.1).
 *
 * @example <NavItem href="/about/" label="About" active={pathname === '/about/'} />
 */
import Link from 'next/link';
import { Icon } from '../../atoms';
import styles from './NavItem.module.css';

export default function NavItem({ href, label, icon, active = false, onNavigate }) {
  return (
    <li className={styles.item}>
      <Link
        href={href}
        className={`${styles.link} ${active ? styles.active : ''}`}
        aria-current={active ? 'page' : undefined}
        onClick={onNavigate}
      >
        {icon && <Icon name={icon} size={20} />}
        <span>{label}</span>
      </Link>
    </li>
  );
}
