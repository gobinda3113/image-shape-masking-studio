/**
 * Generate og-image.png (1200x630) + apple-touch-icon.png (180x180).
 * Uses Puppeteer if available; falls back to copying pre-built PNGs from public/.
 */
import { readFileSync, writeFileSync, copyFileSync, existsSync } from 'fs';
import { join } from 'path';

const ROOT = join(import.meta.dirname, '..');
const DIST = join(ROOT, 'dist');
const PUBLIC = join(ROOT, 'public');

try {
  const { launch } = await import('puppeteer');

  async function generateFromSVG(svgPath, pngPath, width, height, label) {
    console.log(`Generating ${label} (${width}x${height})...`);
    if (!existsSync(svgPath)) {
      console.log(`  Skipping — SVG not found`);
      return copyPublicFallback(pngPath, label);
    }
    const svgContent = readFileSync(svgPath, 'utf-8');
    const dataUri = `data:image/svg+xml;base64,${Buffer.from(svgContent).toString('base64')}`;
    const browser = await launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
    const page = await browser.newPage();
    await page.setViewport({ width, height });
    await page.setContent(`<html><body style="margin:0;padding:0;overflow:hidden;"><img src="${dataUri}" width="${width}" height="${height}" style="display:block;" /></body></html>`);
    await page.waitForSelector('img');
    await new Promise(r => setTimeout(r, 1000));
    const screenshot = await page.screenshot({ type: 'png', clip: { x: 0, y: 0, width, height } });
    writeFileSync(pngPath, screenshot);
    await browser.close();
    console.log(`  ✓ Generated (${screenshot.length} bytes)`);
  }

  function copyPublicFallback(pngPath, label) {
    const name = label.replace(' (1200x630)', '').replace(' (180x180)', '');
    const src = join(PUBLIC, name);
    if (existsSync(src)) {
      copyFileSync(src, pngPath);
      console.log(`  ✓ Copied from public/` + name + ' (' + readFileSync(src).length + ' bytes)');
    } else {
      console.log(`  ✗ No fallback found in public/`);
    }
  }

  const svgPath = join(DIST, 'og-image.svg');
  const pngPath = join(DIST, 'og-image.png');
  const appleTouchPath = join(DIST, 'apple-touch-icon.png');
  const publicAppleTouch = join(PUBLIC, 'apple-touch-icon.png');

  await generateFromSVG(svgPath, pngPath, 1200, 630, 'og-image.png');
  await generateFromSVG(svgPath, appleTouchPath, 180, 180, 'apple-touch-icon.png');

  try { writeFileSync(publicAppleTouch, readFileSync(appleTouchPath)); } catch {}
} catch {
  // Puppeteer unavailable — copy pre-built PNGs from public/
  console.log('Puppeteer unavailable — copying pre-built PNGs from public/...');
  for (const name of ['og-image.png', 'apple-touch-icon.png']) {
    const src = join(PUBLIC, name);
    const dest = join(DIST, name);
    if (existsSync(src)) {
      copyFileSync(src, dest);
      console.log(`  ✓ Copied public/${name} → dist/${name}`);
    } else {
      console.log(`  ✗ public/${name} not found`);
    }
  }
}
