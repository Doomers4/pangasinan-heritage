/**
 * Molecule: Search Form
 * Atoms used: Button, Icon.
 *
 * A labelled search field + submit button inside a role="search" landmark.
 *
 * Works two ways:
 * 1. Controlled (with JS): pass `value` + `onChange` and the parent filters live as the user types.
 * 2. Without JS: it is a normal GET form, so submitting goes to `action?q=...`.
 *
 * @example
 * <SearchForm value={query} onChange={setQuery} />
 * @example
 * <SearchForm action="/sites/" label="Search heritage sites" />
 */
import { Button, Icon } from '../../atoms';
import { withBase } from '@/lib/base-path';
import styles from './SearchForm.module.css';

export default function SearchForm({
  id = 'site-search',
  label = 'Search heritage sites',
  placeholder = 'Try “Bolinao” or “falls”',
  value,
  onChange,
  onSubmit,
  action = '/sites/',
}) {
  const controlled = typeof onChange === 'function';

  function handleSubmit(event) {
    if (onSubmit) {
      event.preventDefault();
      onSubmit(value);
    }
  }

  return (
    <form role="search" action={withBase(action)} method="get" className={styles.form} onSubmit={onSubmit ? handleSubmit : undefined}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <div className={styles.row}>
        <div className={styles.field}>
          <Icon name="search" size={20} className={styles.icon} />
          <input
            id={id}
            name="q"
            type="search"
            className={styles.input}
            placeholder={placeholder}
            autoComplete="off"
            {...(controlled
              ? { value, onChange: (e) => onChange(e.target.value) }
              : { defaultValue: value })}
          />
        </div>
        <Button type="submit" className={styles.submit}>
          Search
        </Button>
      </div>
    </form>
  );
}
