/**
 * Auto-generate sitemap.xml with current date and image entries.
 * Runs as part of postbuild before prerendering.
 */
import { writeFileSync } from 'fs';
import { join } from 'path';

const DIST = join(import.meta.dirname, '..', 'dist');
const PUBLIC = join(import.meta.dirname, '..', 'public');
const BASE = 'https://changeimageshape.com';
const today = new Date().toISOString().slice(0, 10);
const ogImage = `${BASE}/og-image.png`;

// Dynamically read use-case slugs from source
import { USE_CASE_PAGES } from '../src/pages/usecases/data.ts';
const USE_CASE_SLUGS = USE_CASE_PAGES.map(p => p.slug);

function withSlash(path) {
  return path === '/' ? path : path + '/';
}

const ROUTES = [
  { path: withSlash('/'), priority: '1.0', freq: 'weekly' },
  { path: withSlash('/editor'), priority: '0.9', freq: 'weekly' },
  { path: withSlash('/tools/compress'), priority: '0.8', freq: 'monthly' },
  { path: withSlash('/tools/resize'), priority: '0.8', freq: 'monthly' },
  { path: withSlash('/tools'), priority: '0.8', freq: 'monthly' },
  // Long-tail use-case pages
  ...USE_CASE_SLUGS.map(slug => ({ path: withSlash(`/tools/${slug}`), priority: '0.8', freq: 'monthly' })),
  { path: withSlash('/templates'), priority: '0.8', freq: 'weekly' },
  { path: withSlash('/learn'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/faq'), priority: '0.6', freq: 'monthly' },
  { path: withSlash('/about'), priority: '0.5', freq: 'monthly' },
  { path: withSlash('/contact'), priority: '0.5', freq: 'monthly' },
  { path: withSlash('/privacy'), priority: '0.4', freq: 'monthly' },
  { path: withSlash('/terms'), priority: '0.4', freq: 'monthly' },

  { path: withSlash('/shapes'), priority: '0.8', freq: 'monthly' },
  { path: withSlash('/shapes/circle'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/shapes/heart'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/shapes/star'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/shapes/hexagon'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/shapes/triangle'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/shapes/diamond'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/shapes/square'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/shapes/rounded-square'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/shapes/roundedSquare'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/shapes/squircle'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/shapes/ellipse'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/shapes/rectangle'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/shapes/vertical-ellipse'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/shapes/vertical-rectangle'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/blog'), priority: '0.8', freq: 'weekly' },
  { path: withSlash('/blog/resize-image-online-free'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/blog/compress-image-to-50kb'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/blog/image-shape-changer'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/blog/crop-image-to-circle'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/blog/crop-image-to-heart'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/blog/crop-image-to-star'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/blog/crop-image-to-hexagon'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/blog/crop-image-to-triangle'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/blog/crop-image-to-diamond'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/blog/geometric-shapes'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/blog/free-image-shape-editor'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/blog/squircle-vs-rounded-square'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/learn/getting-started'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/learn/mastering-shapes'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/learn/adjustments-fine-tuning'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/learn/effects-borders-glows-shadows'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/learn/backgrounds-solid-gradient-transparent'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/learn/creative-filters'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/learn/multi-image-workflow'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/learn/export-quality'), priority: '0.7', freq: 'monthly' },
  { path: withSlash('/learn/batch-export-zip'), priority: '0.7', freq: 'monthly' },
];

function urlEntry({ path, priority, freq }) {
  return `  <url>
    <loc>${BASE}${path === '/' ? '/' : path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${freq}</changefreq>
    <priority>${priority}</priority>
    <image:image>
      <image:loc>${ogImage}</image:loc>
      <image:title>Change Image Shape</image:title>
    </image:image>
  </url>`;
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${ROUTES.map(urlEntry).join('\n')}
</urlset>
`;

// Write to public/ (source) and dist/ if it exists
writeFileSync(join(PUBLIC, 'sitemap.xml'), xml);
try {
  writeFileSync(join(DIST, 'sitemap.xml'), xml);
} catch {
  // dist/ doesn't exist yet — sitemap will be copied during next vite build
}

console.log(`✓ Generated sitemap.xml (${ROUTES.length} URLs, lastmod: ${today})`);
