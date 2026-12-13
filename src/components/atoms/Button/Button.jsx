/**
 * Atom: Button
 * Renders a real <button> for actions, or a Next.js <Link> when `href` is given (navigation).
 * Using the correct element means keyboard and screen-reader behaviour comes for free.
 *
 * Variants: primary (main call to action), secondary (outlined), ghost (low emphasis).
 * Sizes:    sm, md, lg. All sizes are at least 44px tall (WCAG 2.5.5 target size).
 *
 * @example <Button onClick={save}>Save</Button>
 * @example <Button href="/sites/hundred-islands/" variant="secondary" iconEnd="arrow-right">View site</Button>
 */
import Link from 'next/link';
import Icon from '../Icon';
import styles from './Button.module.css';

export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  iconStart,
  iconEnd,
  fullWidth = false,
  type = 'button',
  className = '',
  children,
  ...rest
}) {
  const classes = [
    styles.button,
    styles[variant],
    styles[size],
    fullWidth ? styles.fullWidth : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {iconStart && <Icon name={iconStart} size={20} />}
      <span>{children}</span>
      {iconEnd && <Icon name={iconEnd} size={20} />}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}
