import { launch } from 'puppeteer';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { createServer } from 'http';
import { readFile } from 'fs/promises';
import { extname } from 'path';

const DIST = join(import.meta.dirname, '..', 'dist');
const SITEMAP = join(DIST, '..', 'public', 'sitemap.xml');
const BASE = 'http://localhost:4173';

const MIME = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
};

let server;

function startServer() {
  return new Promise((resolve) => {
    server = createServer(async (req, res) => {
      const safePath = req.url ? new URL(req.url, 'http://localhost').pathname : '/';
      let filePath = join(DIST, safePath === '/' ? 'index.html' : safePath);
      if (!existsSync(filePath)) {
        filePath = join(DIST, 'index.html');
      }
      try {
        const data = await readFile(filePath);
        const ext = extname(filePath);
        res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
        res.end(data);
      } catch {
        res.writeHead(404);
        res.end('Not found');
      }
    });
    server.listen(4173, resolve);
  });
}

function stopServer() {
  return new Promise((resolve) => {
    if (server) server.close(resolve);
    else resolve();
  });
}

function parseSitemap() {
  const xml = readFileSync(SITEMAP, 'utf-8');
  const urls = [...xml.matchAll(/<loc>https:\/\/[^<]+<\/loc>/g)]
    .map(m => m[0].replace(/<\/?loc>/g, ''))
    .map(url => new URL(url).pathname);
  return urls;
}

function savePrerendered(pathname, html) {
  if (pathname === '/') {
    const filePath = join(DIST, 'index.html');
    writeFileSync(filePath, html);
  } else {
    const dir = join(DIST, pathname);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), html);
  }
  console.log(`  ✓ ${pathname}`);
}

async function prerender() {
  console.log('Starting prerender...\n');

  const urls = parseSitemap();
  console.log(`Found ${urls.length} URLs in sitemap\n`);

  console.log('Starting local server...');
  await startServer();
  console.log('  Server running on', BASE, '\n');

  const browser = await launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(30000);

    for (const pathname of urls) {
      try {
        await page.goto(`${BASE}${pathname}`, { waitUntil: 'networkidle0' });
        await page.waitForSelector('#main-content', { timeout: 15000 }).catch(() => {});
        const html = await page.content();
        savePrerendered(pathname, html);
      } catch (err) {
        console.log(`  ✗ ${pathname} (failed: ${err.message})`);
      }
    }
  } finally {
    await browser.close();
  }

  console.log('\nPrerender complete!');
}

prerender()
  .catch(err => { console.error('Warning: prerender skipped —', err.message); process.exit(0); })
  .finally(() => stopServer());
