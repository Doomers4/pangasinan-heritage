/**
 * Documentation data for the colour tokens defined in src/styles/tokens.css.
 * tokens.css is the source of truth for the browser; this list describes each token
 * (purpose + verified WCAG contrast) for the design-system page and the manual.
 * When you add or change a colour in tokens.css, update its entry here too.
 */
export const COLOR_TOKENS = [
  { name: '--color-sea-900', value: '#0b3a4a', group: 'Brand', usage: 'Headings, footer background', contrast: '11.53:1 on sand-50' },
  { name: '--color-sea-700', value: '#0d6372', group: 'Brand', usage: 'Primary buttons, links', contrast: '6.90:1 with white text' },
  { name: '--color-sea-500', value: '#1f8a99', group: 'Brand', usage: 'Decorative accents only', contrast: 'Not for text' },
  { name: '--color-sea-100', value: '#e2f2f3', group: 'Brand', usage: 'Tinted surfaces, hover states', contrast: '10.61:1 with sea-900 text' },
  { name: '--color-coral-700', value: '#a63d1b', group: 'Accent', usage: 'Eyebrow text, category badges', contrast: '5.33:1 on coral-100' },
  { name: '--color-coral-100', value: '#fbe7df', group: 'Accent', usage: 'Badge background', contrast: 'Background only' },
  { name: '--color-sun-400', value: '#f2b84b', group: 'Accent', usage: 'Highlights, focus ring on dark', contrast: '6.83:1 on sea-900' },
  { name: '--color-sand-50', value: '#fbf8f2', group: 'Neutral', usage: 'Page background', contrast: 'Background only' },
  { name: '--color-sand-200', value: '#eee3cb', group: 'Neutral', usage: 'Borders, dividers', contrast: 'Decorative' },
  { name: '--color-ink-900', value: '#1c2329', group: 'Neutral', usage: 'Body text', contrast: '14.99:1 on sand-50' },
  { name: '--color-ink-600', value: '#4b5662', group: 'Neutral', usage: 'Secondary text', contrast: '7.06:1 on sand-50' },
  { name: '--color-focus', value: '#0b57d0', group: 'Semantic', usage: 'Keyboard focus outline', contrast: '6.02:1 on sand-50' },
];
