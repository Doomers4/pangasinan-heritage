'use client';
/**
 * Organism: Heritage Explorer
 * Composes: Search Form (molecule) + Heritage Grid (organism).
 *
 * Filters the list of sites as the visitor types. Filtering happens in the browser
 * on data that is already in the page, so it costs no extra network requests
 * (good for limited mobile data).
 *
 * Accessibility: the result count is in an aria-live region, so screen-reader users
 * hear "3 sites found" without moving focus.
 * Without JavaScript the full list is still rendered, and the form submits as ?q=.
 *
 * @example <HeritageExplorer sites={HERITAGE_SITES} />
 */
import { useEffect, useMemo, useState } from 'react';
import { SearchForm } from '../../molecules';
import HeritageGrid from '../HeritageGrid';
import { filterSites } from '@/lib/search';
import styles from './HeritageExplorer.module.css';

export default function HeritageExplorer({ sites, cardHeadingLevel = 3 }) {
  const [query, setQuery] = useState('');

  // Support shareable links like /?q=bolinao (read once after the page loads).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('q');
    if (q) setQuery(q);
  }, []);

  const results = useMemo(() => filterSites(sites, query), [sites, query]);
  const countText =
    results.length === sites.length
      ? `Showing all ${sites.length} heritage sites`
      : `${results.length} of ${sites.length} sites match “${query.trim()}”`;

  return (
    <div className={styles.explorer}>
      <SearchForm value={query} onChange={setQuery} onSubmit={() => {}} />
      <p className={styles.count} role="status" aria-live="polite">
        {countText}
      </p>
      <HeritageGrid
        sites={results}
        cardHeadingLevel={cardHeadingLevel}
        priorityCount={1} // first card is often the largest element on a phone (LCP)
        emptyMessage="No heritage sites match your search. Try a town name such as Alaminos or Bolinao."
      />
    </div>
  );
}
