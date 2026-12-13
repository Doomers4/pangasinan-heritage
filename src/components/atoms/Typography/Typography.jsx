/**
 * Atom: Typography
 * One component for every text style, so headings and body copy stay consistent.
 *
 * `variant` controls how text LOOKS; `as` controls which HTML element is used.
 * They are separate on purpose: a card title may look like an h3 but must be an h2
 * or h3 depending on where the card sits in the page outline (WCAG 1.3.1).
 *
 * @example <Typography variant="h1">Hundred Islands</Typography>
 * @example <Typography variant="h3" as="h2">Card title</Typography>
 * @example <Typography variant="eyebrow">Alaminos City</Typography>
 */
import styles from './Typography.module.css';

// Default HTML element for each visual variant.
const DEFAULT_ELEMENT = {
  display: 'h1',
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  lead: 'p',
  body: 'p',
  small: 'p',
  eyebrow: 'p',
};

export const TYPOGRAPHY_VARIANTS = Object.keys(DEFAULT_ELEMENT);

export default function Typography({
  variant = 'body',
  as,
  tone = 'default', // 'default' | 'muted' | 'inverse'
  className = '',
  children,
  ...rest
}) {
  const Tag = as || DEFAULT_ELEMENT[variant] || 'p';
  const classes = [styles.text, styles[variant], styles[`tone-${tone}`], className].filter(Boolean).join(' ');

  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  );
}
