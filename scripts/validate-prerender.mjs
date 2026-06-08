/**
 * validate-prerender.mjs
 * Post-prerender validation: checks that key pages were prerendered
 * with real content (not blank SPA shells). Fails the build if any
 * critical page is missing an <h1> or is suspiciously small (<2KB).
 *
 * Run automatically after prerender.mjs via the postbuild chain.
 */
import { readFileSync, existsSync, statSync } from 'fs';
import { join } from 'path';

const DIST = join(import.meta.dirname, '..', 'dist');

// Critical pages that MUST be prerendered with real content
const CHECKS = [
  { path: '/', file: 'index.html', minBytes: 5000, mustContain: '<h1' },
  { path: '/shapes/circle', file: 'shapes/circle/index.html', minBytes: 2000, mustContain: '<h1' },
  { path: '/shapes/heart', file: 'shapes/heart/index.html', minBytes: 2000, mustContain: '<h1' },
  { path: '/tools/compress', file: 'tools/compress/index.html', minBytes: 2000, mustContain: '<h1' },
  { path: '/tools/resize', file: 'tools/resize/index.html', minBytes: 2000, mustContain: '<h1' },
  { path: '/faq', file: 'faq/index.html', minBytes: 3000, mustContain: '<h1' },
  { path: '/blog/crop-image-to-circle', file: 'blog/crop-image-to-circle/index.html', minBytes: 2000, mustContain: '<h1' },
  { path: '/learn/getting-started', file: 'learn/getting-started/index.html', minBytes: 1000, mustContain: '<h1' },
  { path: '/shapes', file: 'shapes/index.html', minBytes: 2000, mustContain: '<h1' },
  { path: '/tools', file: 'tools/index.html', minBytes: 1000, mustContain: '<h1' },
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
  if (!content.includes(check.mustContain)) {
    console.error(`✗ MISSING CONTENT  ${check.path}  →  "${check.mustContain}" not found`);
    failed++;
    continue;
  }

  console.log(`✓  ${check.path}  (${(size / 1024).toFixed(1)} KB)`);
}

if (failed > 0) {
  console.error(`\n✗ Prerender validation FAILED — ${failed} page(s) did not render correctly.`);
  console.error('  Check that the prerender script ran successfully before deploying.');
  process.exit(1);
} else {
  console.log(`\n✓ Prerender validation passed — all ${CHECKS.length} critical pages verified.`);
}
