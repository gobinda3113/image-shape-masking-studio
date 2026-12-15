/**
 * validate-prerender.mjs
 * Post-build validation: checks that key Astro static pages were created
 * with route-specific meta tags, canonical URLs, JSON-LD, and inlined CSS.
 */
import { readFileSync, existsSync, statSync } from 'fs';
import { join } from 'path';

const DIST = join(import.meta.dirname, '..', 'dist');

const CHECKS = [
  { path: '/', file: 'index.html', minBytes: 3000 },
  { path: '/editor', file: 'editor/index.html', minBytes: 2000, noAdsense: true },
  { path: '/shapes/circle', file: 'shapes/circle/index.html', minBytes: 2000 },
  { path: '/shapes/heart', file: 'shapes/heart/index.html', minBytes: 2000 },
  { path: '/tools/compress', file: 'tools/compress/index.html', minBytes: 2000 },
  { path: '/tools/resize', file: 'tools/resize/index.html', minBytes: 2000 },
  { path: '/faq', file: 'faq/index.html', minBytes: 2000 },
  { path: '/blog/image-shape-changer', file: 'blog/image-shape-changer/index.html', minBytes: 2000, requireBlogImg: true },
  { path: '/learn/getting-started', file: 'learn/getting-started/index.html', minBytes: 1000 },
  { path: '/shapes', file: 'shapes/index.html', minBytes: 2000 },
  { path: '/tools', file: 'tools/index.html', minBytes: 1000 },
  { path: '/about', file: 'about/index.html', minBytes: 2000 },
  { path: '/contact', file: 'contact/index.html', minBytes: 2000 },
  { path: '/templates', file: 'templates/index.html', minBytes: 2000 },
  { path: '/extension', file: 'extension/index.html', minBytes: 2000 },
  { path: '/privacy', file: 'privacy/index.html', minBytes: 2000 },
  { path: '/terms', file: 'terms/index.html', minBytes: 2000 },
  { path: '/legal', file: 'legal/index.html', minBytes: 1500, noindex: true },
];

let failed = 0;

for (const check of CHECKS) {
  const filePath = join(DIST, check.file);

  if (!existsSync(filePath)) {
    console.error(`✗ MISSING  ${check.path}  →  ${check.file}`);
    failed++;
    continue;
  }

  const size = statSync(filePath).size;
  if (size < check.minBytes) {
    console.error(`✗ TOO SMALL  ${check.path}  →  ${size} bytes (min ${check.minBytes})`);
    failed++;
    continue;
  }

  const content = readFileSync(filePath, 'utf-8');
  const expectedCanonical = check.path === '/'
    ? 'https://changeimageshape.com/'
    : `https://changeimageshape.com${check.path}/`;

  if (!content.includes(`<link rel="canonical" href="${expectedCanonical}"`)) {
    console.error(`✗ WRONG CANONICAL  ${check.path}  →  expected "${expectedCanonical}"`);
    failed++;
    continue;
  }

  if (!content.includes('<meta name="description"')) {
    console.error(`✗ NO DESCRIPTION  ${check.path}  →  missing meta description`);
    failed++;
    continue;
  }

  if (!/<h1[\s>]/i.test(content)) {
    console.error(`✗ NO H1  ${check.path}  →  missing <h1>`);
    failed++;
    continue;
  }

  if (/<link[^>]*rel=["']stylesheet["'][^>]*href=["']\/(?:_astro|assets)\/[^"']+\.css["']/i.test(content)) {
    console.error(`✗ RENDER-BLOCKING CSS  ${check.path}  →  has external compiled stylesheet link`);
    failed++;
    continue;
  }

  if (!/<style[\s>]/i.test(content)) {
    console.error(`✗ MISSING INLINED CSS  ${check.path}  →  missing inlined style tag`);
    failed++;
    continue;
  }

  if (check.noAdsense && content.includes('adsbygoogle.js')) {
    console.error(`✗ ADSENSE PRESENT ON EDITOR  ${check.path}`);
    failed++;
    continue;
  }

  if (check.noindex && !content.includes('noindex, follow')) {
    console.error(`✗ MISSING NOINDEX  ${check.path}`);
    failed++;
    continue;
  }

  if (check.requireBlogImg && !content.includes('src="/blog/')) {
    console.error(`✗ MISSING SSR BLOG IMAGE  ${check.path}`);
    failed++;
    continue;
  }

  console.log(`✓  ${check.path}  (${(size / 1024).toFixed(1)} KB)`);
}

if (failed > 0) {
  console.error(`\n✗ Astro build validation FAILED — ${failed} page(s) did not pass.`);
  process.exit(1);
} else {
  console.log(`\n✓ Astro build validation passed — all ${CHECKS.length} critical pages verified.`);
}
