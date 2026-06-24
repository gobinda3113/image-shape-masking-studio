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

// Page body content for non-JS crawlers (injected into <div id="root">)
const PAGE_CONTENT = {
  '/': '<h1 class="prerender-h1">Change Image Shape Online — Crop Into Circles, Hearts & More</h1><p class="prerender-p">The easiest way to change image shape into a circle, heart, star, or any custom mask — right in your browser. No signups, 100% private. Need to change image shape for your profile pic, product shots, or art projects? Use our free tool to crop a photo into a circle, heart, star, or any shape you want.</p>',
  '/shapes/square': '<h1 class="prerender-h1">Change Image Shape to Square — Free Square Photo Cropper</h1><p class="prerender-p">Need to change image shape to square for profile photos, product listings, or social media posts? Our free tool makes it easy. 100% private, no uploads required.</p>',
  '/shapes/star': '<h1 class="prerender-h1">Change Image Shape to Star — Free Star Photo Editor</h1><p class="prerender-p">Want to change image shape to star? Our free tool crops your photos into beautiful star shapes. Ideal for highlights, badges, stickers, and standout social media content.</p>',
  '/shapes/hexagon': '<h1 class="prerender-h1">Change Image Shape to Hexagon — Free Hexagon Cropper</h1><p class="prerender-p">Need to change image shape to hexagon? Our free tool crops your photos into perfect hexagons. Ideal for badges, geometric designs, and modern branding.</p>',
  '/shapes/triangle': '<h1 class="prerender-h1">Change Image Shape to Triangle — Free Triangle Cropper</h1><p class="prerender-p">Want to change image shape to triangle? Our free tool transforms your photos into bold triangles. Perfect for geometric art, pyramid compositions, and modern design.</p>',
  '/shapes/diamond': '<h1 class="prerender-h1">Change Image Shape to Diamond — Free Diamond Cropper</h1><p class="prerender-p">Need to change image shape to diamond? Our free tool crops your photos into elegant diamond shapes. Perfect for jewelry branding, wedding content, and premium designs.</p>',
  '/shapes/rounded-square': '<h1 class="prerender-h1">Change Image Shape to Rounded Square — Free Cropper</h1><p class="prerender-p">Want to change image shape to rounded square? Our free tool creates soft-corner images for app icons, profile photos, and modern social media graphics. 100% private.</p>',
  '/shapes/squircle': '<h1 class="prerender-h1">Change Image Shape to Squircle — Free Squircle Cropper</h1><p class="prerender-p">Need to change image shape to squircle? Our free tool creates modern squircle-shaped images — the perfect blend of square and circle. 100% private.</p>',
  '/shapes/circle': '<h1 class="prerender-h1">Crop Image into Circle — Free Circle Photo Editor</h1><p class="prerender-p">Easily crop your image into a perfect circle shape online. Great for profile pictures, round logos, and social media avatars. 100% free and private.</p>',
  '/shapes/heart': '<h1 class="prerender-h1">Crop Photo into Heart — Free Heart Shape Editor</h1><p class="prerender-p">Cut your photo into a heart shape online. Perfect for Valentine\'s, love cards, and romantic designs. Free, private, no uploads.</p>',
  '/editor': '<h1 class="prerender-h1">Free Online Image Shape Editor</h1><p class="prerender-p">Open the free image shape editor. Crop photos into circles, hearts, stars, and custom shapes. No uploads, 100% private.</p>',
  '/tools/compress': '<h1 class="prerender-h1">Compress Image Online Free</h1><p class="prerender-p">Compress images online for free. Reduce JPEG, PNG, WebP file sizes while maintaining quality. No uploads.</p>',
  '/tools/resize': '<h1 class="prerender-h1">Resize Image Online Free</h1><p class="prerender-p">Resize images online for free. Change width, height, and scale. No uploads, 100% private.</p>',
};

// Dynamically build ROUTE_META from use-case pages
import { USE_CASE_PAGES } from '../src/pages/usecases/data.ts';

const ROUTE_META = {};

// Base routes
const BASE_ROUTES = [
  { path: '/', title: 'Change Image Shape — Crop Circles, Hearts & Custom Shapes', desc: 'Easily change image shape into a circle, heart, star, or any custom SVG mask online — 100% free, private, and client-side. No uploads needed.' },
  { path: '/editor', title: 'Image Shape Editor - Crop & Mask Photos Online Free', desc: 'Open the free image shape editor. Crop photos into circles, hearts, stars, and custom shapes. No uploads, 100% private.' },
  { path: '/shapes', title: 'All Shapes - Circle, Heart, Star, Hexagon & More', desc: 'Browse all available shape masks: circle, heart, star, hexagon, triangle, diamond, square, and more.' },
  { path: '/shapes/circle', title: 'Crop Image to Circle Shape Free Online', desc: 'Crop your image into a perfect circle shape online for free. Great for profile pictures and social media avatars.' },
  { path: '/shapes/heart', title: 'Crop Image to Heart Shape Free Online', desc: 'Cut your photo into a heart shape online. Perfect for valentines, love cards, and romantic designs.' },
  { path: '/shapes/star', title: 'Change Image Shape to Star — Free Star Photo Editor', desc: 'Easily change image shape to star with our free online editor. Crop photos into beautiful star shapes for Instagram, badges, stickers, and more. 100% private.' },
  { path: '/shapes/hexagon', title: 'Change Image Shape to Hexagon — Free Hexagon Cropper', desc: 'Easily change image shape to hexagon with our free online cropper. Create hexagonal profile pictures, badges, and geometric designs. No signup, 100% private.' },
  { path: '/shapes/triangle', title: 'Change Image Shape to Triangle — Free Triangle Cropper', desc: 'Easily change image shape to triangle with our free online cropper. Create triangular profile pictures, geometric art, and pyramid designs. No signup, 100% private.' },
  { path: '/shapes/diamond', title: 'Change Image Shape to Diamond — Free Diamond Cropper', desc: 'Easily change image shape to diamond with our free online cropper. Create diamond-shaped profile pictures, logos, and elegant designs. No signup, 100% private.' },
  { path: '/shapes/square', title: 'Change Image Shape to Square — Free Square Photo Cropper', desc: 'Easily change image shape to square with our free online cropper. Create perfect square profile pictures, product photos, and social media images. No signup, 100% private.' },
  { path: '/shapes/rounded-square', title: 'Change Image Shape to Rounded Square — Free Cropper', desc: 'Easily change image shape to rounded square with our free online cropper. Create soft-corner profile pictures, app icons, and social media graphics. No signup, 100% private.' },
  { path: '/shapes/squircle', title: 'Change Image Shape to Squircle — Free Squircle Cropper', desc: 'Easily change image shape to squircle with our free online cropper. Create modern squircle-shaped profile pictures, app icons, and badges. No signup, 100% private.' },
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

function esc(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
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

  // Inject body content for non-JS crawlers
  const bodyHtml = PAGE_CONTENT[pathname];
  if (bodyHtml) {
    // Hide prerendered content once React mounts
    const style = '<style>.prerender-h1,.prerender-p{display:block}.prerender-h1{font-size:clamp(1.6rem,4vw,2.4rem);font-weight:700;margin:2rem auto 1rem;max-width:800px;text-align:center;line-height:1.3}.prerender-p{font-size:1rem;color:#666;max-width:640px;margin:0 auto 2rem;text-align:center;line-height:1.6}</style>';
    html = html.replace('</head>', style + '</head>');
    html = html.replace(
      '<div id="root">',
      `<div id="root"><div class="prerender-body" style="padding:60px 20px">${bodyHtml}</div>`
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
