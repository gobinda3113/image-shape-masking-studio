import { readFileSync, writeFileSync, copyFileSync, existsSync } from 'fs';
import { join } from 'path';
import { spawn } from 'child_process';
import { createServer } from 'net';


const ROOT = join(import.meta.dirname, '..');
const DIST = join(ROOT, 'dist');
const PUBLIC = join(ROOT, 'public');

function getPort() {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.listen(0, () => {
      const port = server.address().port;
      server.close(() => resolve(port));
    });
    server.on('error', reject);
  });
}

async function waitForServer(url, timeout = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise(r => setTimeout(r, 300));
  }
  throw new Error('Server did not start');
}

function copyPublicFallback(pngPath, label) {
  const name = label.replace(' (1200x630)', '').replace(' (180x180)', '');
  const src = join(PUBLIC, name);
  if (existsSync(src)) {
    copyFileSync(src, pngPath);
    console.log('  \u2713 Copied from public/' + name + ' (' + readFileSync(src).length + ' bytes)');
  } else {
    console.log('  \u2717 No fallback found in public/');
  }
}

async function main() {
  let browser;
  let server;
  try {
    const { launch } = await import('puppeteer');
    const port = await getPort();
    console.log('Starting preview server...');
    server = spawn('npx', ['vite', 'preview', '--port', String(port), '--strictPort'], {
      cwd: ROOT,
      stdio: 'pipe',
      shell: true,
    });
    server.stderr.on('data', d => process.stderr.write(d));

    const baseUrl = `http://localhost:${port}`;
    await waitForServer(baseUrl);

    console.log('Launching browser...');
    browser = await launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    const ogPath = join(DIST, 'og-image.png');
    const appleTouchPath = join(DIST, 'apple-touch-icon.png');

    console.log('Capturing og-image.png (1200x630)...');
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 630 });
    await page.goto(baseUrl, { waitUntil: 'networkidle0' });
    await new Promise(r => setTimeout(r, 1500));
    const ogBuffer = await page.screenshot({ type: 'png', clip: { x: 0, y: 0, width: 1200, height: 630 } });
    writeFileSync(ogPath, ogBuffer);
    console.log('  \u2713 Generated (' + ogBuffer.length + ' bytes)');

    console.log('Generating apple-touch-icon.png (180x180) from favicon.svg...');
    const faviconSvg = join(PUBLIC, 'favicon.svg');
    if (existsSync(faviconSvg)) {
      const svgContent = readFileSync(faviconSvg, 'utf-8');
      const svgDataUri = `data:image/svg+xml;base64,${Buffer.from(svgContent).toString('base64')}`;
      await page.setViewport({ width: 180, height: 180 });
      await page.setContent(`<html><body style="margin:0;padding:0;overflow:hidden;"><img src="${svgDataUri}" width="180" height="180" style="display:block;" /></body></html>`);
      await page.waitForSelector('img');
      await new Promise(r => setTimeout(r, 500));
      const atBuffer = await page.screenshot({ type: 'png', clip: { x: 0, y: 0, width: 180, height: 180 } });
      writeFileSync(appleTouchPath, atBuffer);
      console.log('  \u2713 Generated (' + atBuffer.length + ' bytes)');
    } else {
      console.log('  \u2717 favicon.svg not found, skipping');
    }
    await page.close();

    const publicAppleTouch = join(PUBLIC, 'apple-touch-icon.png');
    const publicOgPng = join(PUBLIC, 'og-image.png');
    try { writeFileSync(publicAppleTouch, readFileSync(appleTouchPath)); } catch {}
    try { writeFileSync(publicOgPng, readFileSync(ogPath)); } catch {}
  } catch (err) {
    console.log('Puppeteer screenshot failed:', err.message);
    console.log('Falling back to public/ PNGs...');
    for (const name of ['og-image.png', 'apple-touch-icon.png']) {
      const src = join(PUBLIC, name);
      const dest = join(DIST, name);
      if (existsSync(src)) {
        copyFileSync(src, dest);
        console.log('  \u2713 Copied public/' + name + ' \u2192 dist/' + name);
      } else {
        console.log('  \u2717 public/' + name + ' not found');
      }
    }
  } finally {
    if (browser) await browser.close();
    if (server) server.kill();
  }
}

main();
