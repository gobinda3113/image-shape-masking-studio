/**
 * validate-prerender.mjs
 * Post-prerender validation: checks that key pages were created
 * with route-specific meta tags (canonical URL matches the route).
 */
import { readFileSync, existsSync, statSync } from 'fs';
import { join } from 'path';

const DIST = join(import.meta.dirname, '..', 'dist');

// Critical pages that MUST exist with correct canonical
const CHECKS = [
  { path: '/', file: 'index.html', minBytes: 3000 },
  { path: '/shapes/circle', file: 'shapes/circle/index.html', minBytes: 2000 },
  { path: '/shapes/heart', file: 'shapes/heart/index.html', minBytes: 2000 },
  { path: '/tools/compress', file: 'tools/compress/index.html', minBytes: 2000 },
  { path: '/tools/resize', file: 'tools/resize/index.html', minBytes: 2000 },
  { path: '/faq', file: 'faq/index.html', minBytes: 2000 },
  { path: '/blog/crop-image-to-circle', file: 'blog/crop-image-to-circle/index.html', minBytes: 2000 },
  { path: '/learn/getting-started', file: 'learn/getting-started/index.html', minBytes: 1000 },
  { path: '/shapes', file: 'shapes/index.html', minBytes: 2000 },
  { path: '/tools', file: 'tools/index.html', minBytes: 1000 },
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
  // Verify canonical URL is set correctly for this route
  const expectedCanonical = check.path === '/'
    ? 'https://changeimageshape.com'
    : `https://changeimageshape.com${check.path}`;

  if (!content.includes(expectedCanonical)) {
    console.error(`✗ WRONG CANONICAL  ${check.path}  →  expected "${expectedCanonical}"`);
    failed++;
    continue;
  }

  if (!content.includes('<meta name="description"')) {
    console.error(`✗ NO DESCRIPTION  ${check.path}  →  missing meta description`);
    failed++;
    continue;
  }

  if (!content.includes('class="prerender-h1"')) {
    console.error(`✗ NO H1  ${check.path}  →  missing prerender-h1`);
    failed++;
    continue;
  }

  if (/<link[^>]*rel=["']stylesheet["'][^>]*href=["']\/assets\/index-[^"']+\.css["']/i.test(content)) {
    console.error(`✗ RENDER-BLOCKING CSS  ${check.path}  →  still has render-blocking stylesheet link`);
    failed++;
    continue;
  }

  if (!content.includes('id="main-css"')) {
    console.error(`✗ MISSING INLINED CSS  ${check.path}  →  missing inlined main-css style tag`);
    failed++;
    continue;
  }

  console.log(`✓  ${check.path}  (${(size / 1024).toFixed(1)} KB)`);
}

if (failed > 0) {
  console.error(`\n✗ Prerender validation FAILED — ${failed} page(s) did not render correctly.`);
  process.exit(1);
} else {
  console.log(`\n✓ Prerender validation passed — all ${CHECKS.length} critical pages verified.`);
}
