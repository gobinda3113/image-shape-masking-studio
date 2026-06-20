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

// Long-tail use-case routes (keep in sync with src/pages/usecases/data.ts)
const USE_CASE_SLUGS = [
  'crop-image-circle-profile-picture',
  'make-logo-circle',
  'crop-image-heart-shape',
  'crop-image-hexagon',
  'crop-image-star-shape',
  'crop-image-square-instagram',
  'remove-background-shape-mask',
];

const ROUTES = [
  { path: '/', priority: '1.0', freq: 'weekly' },
  { path: '/editor', priority: '0.9', freq: 'weekly' },
  { path: '/tools/compress', priority: '0.8', freq: 'monthly' },
  { path: '/tools/resize', priority: '0.8', freq: 'monthly' },
  { path: '/tools', priority: '0.8', freq: 'monthly' },
  // Long-tail use-case pages
  ...USE_CASE_SLUGS.map(slug => ({ path: `/tools/${slug}`, priority: '0.8', freq: 'monthly' })),
  { path: '/templates', priority: '0.8', freq: 'weekly' },
  { path: '/learn', priority: '0.7', freq: 'monthly' },
  { path: '/faq', priority: '0.6', freq: 'monthly' },
  { path: '/about', priority: '0.5', freq: 'monthly' },
  { path: '/contact', priority: '0.5', freq: 'monthly' },
  { path: '/privacy', priority: '0.4', freq: 'monthly' },
  { path: '/terms', priority: '0.4', freq: 'monthly' },
  { path: '/legal', priority: '0.4', freq: 'monthly' },
  { path: '/shapes', priority: '0.8', freq: 'monthly' },
  { path: '/shapes/circle', priority: '0.7', freq: 'monthly' },
  { path: '/shapes/heart', priority: '0.7', freq: 'monthly' },
  { path: '/shapes/star', priority: '0.7', freq: 'monthly' },
  { path: '/shapes/hexagon', priority: '0.7', freq: 'monthly' },
  { path: '/shapes/triangle', priority: '0.7', freq: 'monthly' },
  { path: '/shapes/diamond', priority: '0.7', freq: 'monthly' },
  { path: '/shapes/square', priority: '0.7', freq: 'monthly' },
  { path: '/shapes/rounded-square', priority: '0.7', freq: 'monthly' },
  { path: '/shapes/squircle', priority: '0.7', freq: 'monthly' },
  { path: '/blog', priority: '0.8', freq: 'weekly' },
  { path: '/blog/resize-image-online-free', priority: '0.7', freq: 'monthly' },
  { path: '/blog/compress-image-to-50kb', priority: '0.7', freq: 'monthly' },
  { path: '/blog/image-shape-changer', priority: '0.7', freq: 'monthly' },
  { path: '/blog/crop-image-to-circle', priority: '0.7', freq: 'monthly' },
  { path: '/blog/crop-image-to-heart', priority: '0.7', freq: 'monthly' },
  { path: '/blog/crop-image-to-star', priority: '0.7', freq: 'monthly' },
  { path: '/blog/crop-image-to-hexagon', priority: '0.7', freq: 'monthly' },
  { path: '/blog/crop-image-to-triangle', priority: '0.7', freq: 'monthly' },
  { path: '/blog/crop-image-to-diamond', priority: '0.7', freq: 'monthly' },
  { path: '/blog/geometric-shapes', priority: '0.7', freq: 'monthly' },
  { path: '/blog/free-image-shape-editor', priority: '0.7', freq: 'monthly' },
  { path: '/learn/getting-started', priority: '0.7', freq: 'monthly' },
  { path: '/learn/mastering-shapes', priority: '0.7', freq: 'monthly' },
  { path: '/learn/adjustments-fine-tuning', priority: '0.7', freq: 'monthly' },
  { path: '/learn/effects-borders-glows-shadows', priority: '0.7', freq: 'monthly' },
  { path: '/learn/backgrounds-solid-gradient-transparent', priority: '0.7', freq: 'monthly' },
  { path: '/learn/creative-filters', priority: '0.7', freq: 'monthly' },
  { path: '/learn/multi-image-workflow', priority: '0.7', freq: 'monthly' },
  { path: '/learn/export-quality', priority: '0.7', freq: 'monthly' },
  { path: '/learn/batch-export-zip', priority: '0.7', freq: 'monthly' },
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
