import { launch } from 'puppeteer';
import { writeFileSync, existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';

const DIST = join(import.meta.dirname, '..', 'dist');
const OUT = join(DIST, 'og-image.png');

const HTML = `<!DOCTYPE html>
<html>
<head>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    width: 1200px; height: 630px;
    background: linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 50%, #16213e 100%);
    display: flex; align-items: center; justify-content: center;
    font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
    color: #fff;
    overflow: hidden;
  }
  .container {
    display: flex; flex-direction: column; align-items: center; gap: 20px;
    text-align: center;
  }
  .icon {
    width: 100px; height: 100px;
    background: #fa5d29;
    clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
    display: flex; align-items: center; justify-content: center;
    margin-bottom: 8px;
  }
  .icon-inner {
    width: 50px; height: 50px;
    background: #fff;
    clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
  }
  h1 {
    font-size: 52px; font-weight: 800; letter-spacing: -0.03em;
    background: linear-gradient(90deg, #fff 60%, #fa5d29);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  p {
    font-size: 20px; color: rgba(255,255,255,0.6);
    max-width: 700px; line-height: 1.5;
  }
  .badge {
    display: inline-block;
    padding: 6px 16px;
    border-radius: 20px;
    background: rgba(250, 93, 41, 0.2);
    color: #fa5d29;
    font-size: 14px; font-weight: 600;
    border: 1px solid rgba(250, 93, 41, 0.3);
  }
  .decor {
    position: absolute;
    border-radius: 50%;
    opacity: 0.08;
  }
  .d1 { width: 400px; height: 400px; background: #fa5d29; top: -100px; right: -100px; }
  .d2 { width: 300px; height: 300px; background: #fa5d29; bottom: -80px; left: -80px; }
  .d3 { width: 200px; height: 200px; background: #fff; top: 50%; left: 50%; transform: translate(-50%,-50%); }
</style>
</head>
<body>
  <div class="decor d1"></div>
  <div class="decor d2"></div>
  <div class="container">
    <div class="icon"><div class="icon-inner"></div></div>
    <h1>Image Shape Changer</h1>
    <p>Crop photos into beautiful shapes — circles, hearts, stars, polygons, and custom SVGs. 100% free, private, client-side.</p>
    <div class="badge">No signup &bull; No uploads &bull; No watermarks</div>
  </div>
</body>
</html>`;

async function generate() {
  const browser = await launch({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 2 });
    await page.setContent(HTML, { waitUntil: 'networkidle0' });
    const buffer = await page.screenshot({ type: 'png', fullPage: false });

    if (!existsSync(dirname(OUT))) mkdirSync(dirname(OUT), { recursive: true });
    writeFileSync(OUT, buffer);
    console.log('  ✓ Generated og-image.png (1200×630 @2x)');
  } finally {
    await browser.close();
  }
}

generate().catch(err => { console.error('OG image generation failed:', err); process.exit(1); });
