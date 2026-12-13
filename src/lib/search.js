/**
 * Pure search helper (no React), so it is easy to test and reuse.
 * Every word the user types must appear in the site's name, town, category or summary.
 * Matching ignores letter case and accents ("ñ" matches "n").
 */
function normalise(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function filterSites(sites, query) {
  const words = normalise(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return sites;

  return sites.filter((site) => {
    const haystack = normalise(`${site.name} ${site.town} ${site.category} ${site.summary}`);
    return words.every((word) => haystack.includes(word));
  });
}
