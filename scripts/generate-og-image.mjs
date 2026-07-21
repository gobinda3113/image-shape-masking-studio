/**
 * generate-og-image.mjs
 * Copies the OG image from public/ to dist/.
 * No Puppeteer needed — use the pre-made OG image in public/.
 */
import { copyFileSync, existsSync } from 'fs';
import { join } from 'path';

const ROOT = join(import.meta.dirname, '..');
const DIST = join(ROOT, 'dist');
const PUBLIC = join(ROOT, 'public');

const files = ['og-image.webp', 'og-image.png', 'apple-touch-icon.png', 'favicon.ico', 'favicon-48x48.png', 'favicon-96x96.png', 'favicon-192x192.png'];

for (const name of files) {
  const src = join(PUBLIC, name);
  const dest = join(DIST, name);
  if (existsSync(src)) {
    copyFileSync(src, dest);
    console.log(`  ✓ Copied public/${name} → dist/${name}`);
  } else {
    console.log(`  ✗ public/${name} not found, skipping`);
  }
}
