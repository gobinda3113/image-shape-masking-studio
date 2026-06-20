/**
 * prerender.mjs
 * Creates route-specific HTML files for SEO by copying the SPA shell
 * with route-specific meta tags into each route directory.
 * No Puppeteer needed — works on any machine, fast and reliable.
 *
 * For Cloudflare Pages: the _redirects file handles SPA fallback,
 * but having real HTML files per route improves SEO crawler support.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';

const DIST = join(import.meta.dirname, '..', 'dist');
const SITEMAP = join(import.meta.dirname, '..', 'public', 'sitemap.xml');
const BASE_URL = 'https://changeimageshape.com';

// Dynamically build ROUTE_META from use-case pages
import { USE_CASE_PAGES } from '../src/pages/usecases/data.ts';

const ROUTE_META = {};

// Base routes
const BASE_ROUTES = [
  { path: '/', title: 'Crop Picture Into Circle & Custom Shapes Free | Change Image Shape', desc: 'Easily cut out shapes from an image for free. Crop a photo into a circle, square, heart, or custom SVG mask online. 100% private, client-side, no uploads required.' },
  { path: '/editor', title: 'Image Shape Editor - Crop & Mask Photos Online Free', desc: 'Open the free image shape editor. Crop photos into circles, hearts, stars, and custom shapes. No uploads, 100% private.' },
  { path: '/shapes', title: 'All Shapes - Circle, Heart, Star, Hexagon & More', desc: 'Browse all available shape masks: circle, heart, star, hexagon, triangle, diamond, square, and more.' },
  { path: '/shapes/circle', title: 'Crop Image to Circle Shape Free Online', desc: 'Crop your image into a perfect circle shape online for free. Great for profile pictures and social media avatars.' },
  { path: '/shapes/heart', title: 'Crop Image to Heart Shape Free Online', desc: 'Cut your photo into a heart shape online. Perfect for valentines, love cards, and romantic designs.' },
  { path: '/shapes/star', title: 'Crop Image to Star Shape Free Online', desc: 'Crop your image into a star shape online for free. Great for badges, awards, and creative designs.' },
  { path: '/shapes/hexagon', title: 'Crop Image to Hexagon Shape Free Online', desc: 'Crop your photo into a hexagon shape. Perfect for modern designs and profile pictures.' },
  { path: '/shapes/triangle', title: 'Crop Image to Triangle Shape Free Online', desc: 'Cut your image into a triangle shape online for free.' },
  { path: '/shapes/diamond', title: 'Crop Image to Diamond Shape Free Online', desc: 'Crop your image into a diamond shape online for free.' },
  { path: '/shapes/square', title: 'Crop Image to Square Shape Free Online', desc: 'Crop your photo into a perfect square shape online.' },
  { path: '/shapes/rounded-square', title: 'Crop Image to Rounded Square Shape Free Online', desc: 'Crop your image into a rounded square shape online.' },
  { path: '/shapes/squircle', title: 'Crop Image to Squircle Shape Free Online', desc: 'Crop your image into a squircle (superellipse) shape online.' },
  { path: '/tools', title: 'Free Image Tools - Compress, Resize & Shape', desc: 'Free online image tools: compress, resize, and crop images into shapes. No uploads required.' },
  { path: '/tools/compress', title: 'Compress Image Online Free - Reduce File Size', desc: 'Compress images online for free. Reduce JPEG, PNG, WebP file sizes while maintaining quality. No uploads.' },
  { path: '/tools/resize', title: 'Resize Image Online Free - Change Dimensions', desc: 'Resize images online for free. Change width, height, and scale. No uploads, 100% private.' },
  { path: '/faq', title: 'FAQ - Frequently Asked Questions | Change Image Shape', desc: 'Find answers to common questions about the Change Image Shape editor.' },
  { path: '/blog', title: 'Blog - Image Editing Tips & Tutorials', desc: 'Learn image editing tips, shape masking tutorials, and creative design techniques.' },
  { path: '/blog/crop-image-to-circle', title: 'How to Crop Image to Circle - Complete Guide', desc: 'Learn how to crop any image into a perfect circle shape for profile pictures and social media.' },
  { path: '/about', title: 'About Change Image Shape', desc: 'Learn about Change Image Shape - a free, privacy-first image shape editor.' },
  { path: '/contact', title: 'Contact Us | Change Image Shape', desc: 'Get in touch with the Change Image Shape team.' },
  { path: '/learn', title: 'Learn Image Editing - Tutorials & Guides', desc: 'Step-by-step tutorials for mastering image shape editing.' },
  { path: '/learn/getting-started', title: 'Getting Started with Change Image Shape', desc: 'Learn how to get started with the free image shape editor.' },
  { path: '/templates', title: 'Shape Templates - Ready-to-Use Designs', desc: 'Browse ready-to-use shape templates for quick image editing.' },
  { path: '/legal', title: 'Legal Information | Change Image Shape', desc: 'Legal information, terms of service, and privacy policy.' },
];

for (const r of BASE_ROUTES) {
  ROUTE_META[r.path] = { title: r.title, description: r.desc };
}

// Dynamically add use-case pages
for (const p of USE_CASE_PAGES) {
  ROUTE_META[`/tools/${p.slug}`] = { title: p.title, description: p.desc };
}

function parseSitemap() {
  if (!existsSync(SITEMAP)) {
    console.log('  ⚠ sitemap.xml not found, skipping prerender');
    return [];
  }
  const xml = readFileSync(SITEMAP, 'utf-8');
  const urls = [...xml.matchAll(/<loc>https:\/\/[^<]+<\/loc>/g)]
    .map(m => m[0].replace(/<\/?loc>/g, ''))
    .map(url => new URL(url).pathname);
  return urls;
}

function generateHtml(baseHtml, pathname) {
  let html = baseHtml;
  const meta = ROUTE_META[pathname];

  if (meta) {
    // Update title
    html = html.replace(
      /<title>[^<]*<\/title>/,
      `<title>${meta.title}</title>`
    );
    // Update meta description
    html = html.replace(
      /<meta name="description" content="[^"]*"/,
      `<meta name="description" content="${meta.description}"`
    );
    // Update canonical
    html = html.replace(
      /<link rel="canonical" href="[^"]*"/,
      `<link rel="canonical" href="${BASE_URL}${pathname === '/' ? '' : pathname}"`
    );
    // Update og:url
    html = html.replace(
      /<meta property="og:url" content="[^"]*"/,
      `<meta property="og:url" content="${BASE_URL}${pathname === '/' ? '' : pathname}"`
    );
    // Update og:title
    html = html.replace(
      /<meta property="og:title" content="[^"]*"/,
      `<meta property="og:title" content="${meta.title}"`
    );
    // Update og:description
    html = html.replace(
      /<meta property="og:description" content="[^"]*"/,
      `<meta property="og:description" content="${meta.description}"`
    );
    // Update twitter:title
    html = html.replace(
      /<meta name="twitter:title" content="[^"]*"/,
      `<meta name="twitter:title" content="${meta.title}"`
    );
    // Update twitter:description
    html = html.replace(
      /<meta name="twitter:description" content="[^"]*"/,
      `<meta name="twitter:description" content="${meta.description}"`
    );
  } else {
    // At minimum update canonical and og:url for unknown routes
    html = html.replace(
      /<link rel="canonical" href="[^"]*"/,
      `<link rel="canonical" href="${BASE_URL}${pathname}"`
    );
    html = html.replace(
      /<meta property="og:url" content="[^"]*"/,
      `<meta property="og:url" content="${BASE_URL}${pathname}"`
    );
  }

  return html;
}

function main() {
  console.log('Starting prerender (static meta injection)...\n');

  const indexPath = join(DIST, 'index.html');
  if (!existsSync(indexPath)) {
    console.error('  ✗ dist/index.html not found. Run vite build first.');
    process.exit(1);
  }

  const baseHtml = readFileSync(indexPath, 'utf-8');
  const urls = parseSitemap();

  if (urls.length === 0) {
    console.log('  No URLs to prerender.');
    return;
  }

  console.log(`  Found ${urls.length} URLs in sitemap\n`);

  let count = 0;
  for (const pathname of urls) {
    const html = generateHtml(baseHtml, pathname);

    if (pathname === '/') {
      writeFileSync(indexPath, html);
    } else {
      const dir = join(DIST, pathname);
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, 'index.html'), html);
    }
    count++;
  }

  console.log(`  ✓ Prerendered ${count} pages with route-specific meta tags`);
  console.log('\nPrerender complete!');
}

main();
