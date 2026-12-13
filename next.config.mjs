/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `next build` writes plain HTML/CSS/JS to /out,
  // which can be hosted on any static/JAMstack host (Netlify, Vercel, GitHub Pages, S3).
  output: 'export',
  // GitHub Pages: the site lives under /<repo>/. Set by the deploy workflow; empty locally.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  // Folder-style URLs (/sites/hundred-islands/index.html) work on every static host.
  trailingSlash: true,
  // Images are pre-optimised at build time by scripts/optimize-images.mjs,
  // so the runtime image optimiser (which needs a server) is not used.
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
