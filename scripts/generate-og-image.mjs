/**
 * Convert og-image.svg to og-image.png (1200x630) + apple-touch-icon.png (180x180) using Puppeteer.
 * Run after vite build (before prerender).
 */
import { launch } from 'puppeteer';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join } from 'path';

const DIST = join(import.meta.dirname, '..', 'dist');
const svgPath = join(DIST, 'og-image.svg');
const pngPath = join(DIST, 'og-image.png');
const appleTouchPath = join(DIST, 'apple-touch-icon.png');

async function generatePNG(svgPath, pngPath, width, height, label) {
  console.log(`Generating ${label} (${width}x${height})...`);
  if (!existsSync(svgPath)) {
    console.log(`  Skipping — SVG not found in dist/`);
    return;
  }
  const svgContent = readFileSync(svgPath, 'utf-8');
  const dataUri = `data:image/svg+xml;base64,${Buffer.from(svgContent).toString('base64')}`;
  const browser = await launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width, height });
  await page.setContent(`
    <html>
      <body style="margin:0;padding:0;overflow:hidden;">
        <img src="${dataUri}" width="${width}" height="${height}" style="display:block;" />
      </body>
    </html>
  `);
  await page.waitForSelector('img');
  await new Promise(r => setTimeout(r, 1000));
  const screenshot = await page.screenshot({
    type: 'png',
    clip: { x: 0, y: 0, width, height },
  });
  writeFileSync(pngPath, screenshot);
  await browser.close();
  console.log(`✓ Generated ${label} (` + screenshot.length + ' bytes)');
}

async function generate() {
  await generatePNG(svgPath, pngPath, 1200, 630, 'og-image.png');
  // Also copy to public/ so apple-touch-icon is available during dev
  const publicDir = join(import.meta.dirname, '..', 'public');
  const publicAppleTouch = join(publicDir, 'apple-touch-icon.png');
  await generatePNG(svgPath, appleTouchPath, 180, 180, 'apple-touch-icon.png');
  // Copy to public/ for dev mode
  try { writeFileSync(publicAppleTouch, readFileSync(appleTouchPath)); } catch {}
}

generate().catch(err => {
  console.error('Warning: og-image generation skipped —', err.message);
  process.exit(0);
});
