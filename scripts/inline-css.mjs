import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join } from 'path';

const DIST = join(import.meta.dirname, '..', 'dist');
const indexPath = join(DIST, 'index.html');

if (!existsSync(indexPath)) {
  console.error('  ✗ dist/index.html not found. Run vite build first.');
  process.exit(1);
}

let html = readFileSync(indexPath, 'utf-8');

const cssMatch = html.match(/<link rel="stylesheet"[^>]*href="([^"]*\.css)"[^>]*\/?>/);
if (!cssMatch) {
  console.log('  No external CSS link found, skipping inline.');
  process.exit(0);
}

const cssRelPath = cssMatch[1];
const cssFilePath = join(DIST, cssRelPath.replace(/^\//, ''));

if (!existsSync(cssFilePath)) {
  console.error(`  ✗ CSS file not found: ${cssFilePath}`);
  process.exit(1);
}

const css = readFileSync(cssFilePath, 'utf-8');

html = html.replace(cssMatch[0], `<style>\n${css}\n</style>`);

writeFileSync(indexPath, html);

console.log(`  ✓ Inlined ${cssRelPath} (${(css.length / 1024).toFixed(0)} KB, ${(css.split('\n').length)} lines)`);
