// Organisms: larger sections built from molecules and atoms. Import from '@/components/organisms'.
//
// RULE: this barrel only re-exports SERVER components (they ship no JavaScript).
// Client Components ('use client') are imported by their own path:
//   import HeaderNavigation from '@/components/organisms/HeaderNavigation';
//   import HeritageExplorer from '@/components/organisms/HeritageExplorer';
// Why: re-exporting a client module from a barrel makes Next.js add its JavaScript to
// every page that imports the barrel. Measured on this project: home page first-load
// JS went from 96.4 KB to 101 KB when the client organisms were in this file.
export { default as HeritageGrid } from './HeritageGrid';
export { default as SiteFooter } from './SiteFooter';
