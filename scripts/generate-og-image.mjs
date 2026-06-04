/**
 * Convert og-image.svg to og-image.png (1200x630) using Puppeteer.
 * Run after vite build (before prerender).
 */
import { launch } from 'puppeteer';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join } from 'path';

const DIST = join(import.meta.dirname, '..', 'dist');
const svgPath = join(DIST, 'og-image.svg');
const pngPath = join(DIST, 'og-image.png');

async function generate() {
  console.log('Generating og-image.png...');
  console.log('  SVG path:', svgPath);
  console.log('  SVG exists:', existsSync(svgPath));

  if (!existsSync(svgPath)) {
    console.log('  Skipping — og-image.svg not found in dist/');
    return;
  }

  const svgContent = readFileSync(svgPath, 'utf-8');
  const dataUri = `data:image/svg+xml;base64,${Buffer.from(svgContent).toString('base64')}`;

  const browser = await launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630 });
  await page.setContent(`
    <html>
      <body style="margin:0;padding:0;overflow:hidden;">
        <img src="${dataUri}" width="1200" height="630" style="display:block;" />
      </body>
    </html>
  `);
  await page.waitForSelector('img');
  await new Promise(r => setTimeout(r, 1000));

  const screenshot = await page.screenshot({
    type: 'png',
    clip: { x: 0, y: 0, width: 1200, height: 630 },
  });

  writeFileSync(pngPath, screenshot);
  await browser.close();

  console.log('✓ Generated og-image.png (' + screenshot.length + ' bytes)');
}

generate().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
