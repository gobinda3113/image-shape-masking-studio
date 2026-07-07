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
// Dynamically built — add manual entries below, then auto-generated from use-case/blog routes
const _PAGE_CONTENT_MANUAL = {
  '/': '<h1 class="prerender-h1">Change Image Shape Online — Crop Into Circles, Hearts & More</h1><p class="prerender-p">The easiest way to change image shape into a circle, heart, star, or any custom mask — right in your browser. No signups, 100% private. Need to change image shape for your profile pic, product shots, or art projects? Use our free tool to crop a photo into a circle, heart, star, or any shape you want.</p>',
  '/shapes/square': '<h1 class="prerender-h1">Crop Image to Square — Free Square Photo Cropper &amp; Crop into Square Tool</h1><p class="prerender-p">Crop image to square online free — square photo cropper and crop into square tool. Crop square image for Instagram, Etsy, and Amazon. Change photo to square. 100% private.</p>',
  '/shapes/star': '<h1 class="prerender-h1">Change Image Shape to Star — Free Star Photo Editor</h1><p class="prerender-p">Want to change image shape to star? Our free tool crops your photos into beautiful star shapes. Ideal for highlights, badges, stickers, and standout social media content.</p>',
  '/shapes/hexagon': '<h1 class="prerender-h1">Change Image Shape to Hexagon — Free Hexagon Cropper</h1><p class="prerender-p">Need to change image shape to hexagon? Our free tool crops your photos into perfect hexagons. Ideal for badges, geometric designs, and modern branding.</p>',
  '/shapes/triangle': '<h1 class="prerender-h1">Change Image Shape to Triangle — Free Triangle Cropper</h1><p class="prerender-p">Want to change image shape to triangle? Our free tool transforms your photos into bold triangles. Perfect for geometric art, pyramid compositions, and modern design.</p>',
  '/shapes/diamond': '<h1 class="prerender-h1">Change Image Shape to Diamond — Free Diamond Cropper</h1><p class="prerender-p">Need to change image shape to diamond? Our free tool crops your photos into elegant diamond shapes. Perfect for jewelry branding, wedding content, and premium designs.</p>',
  '/shapes/rounded-square': '<h1 class="prerender-h1">Change Image Shape to Rounded Square — Free Cropper</h1><p class="prerender-p">Want to change image shape to rounded square? Our free tool creates soft-corner images for app icons, profile photos, and modern social media graphics. 100% private.</p>',
  '/shapes/squircle': '<h1 class="prerender-h1">Change Image Shape to Squircle — Free Squircle Cropper</h1><p class="prerender-p">Need to change image shape to squircle? Our free tool creates modern squircle-shaped images — the perfect blend of square and circle. 100% private.</p>',
  '/shapes/circle': '<h1 class="prerender-h1">Crop Image into Circle — Free Circle Crop &amp; Round Photo Editor</h1><p class="prerender-p">Crop image into circle free online — circle cropper and round photo editor. Cut any photo into a circle shape, turn square photos into circles, and create round profile pictures. 100% free and private.</p>',
  '/shapes/heart': '<h1 class="prerender-h1">Make Photo Heart Shaped — Free Heart Cutter Photo &amp; Heart Shape Editor</h1><p class="prerender-p">Make photo heart shaped online free — heart cutter photo tool. Make a photo heart shaped or turn any image into a heart. Free, private, no uploads.</p>',
  '/editor': '<h1 class="prerender-h1">Free Online Image Shape Editor</h1><p class="prerender-p">Open the free image shape editor. Crop photos into circles, hearts, stars, and custom shapes. No uploads, 100% private.</p>',
  '/tools/compress': '<h1 class="prerender-h1">Compress Image Online Free</h1><p class="prerender-p">Compress images online for free. Reduce JPEG, PNG, WebP file sizes while maintaining quality. No uploads.</p>',
  '/tools/resize': '<h1 class="prerender-h1">Resize Image Online Free</h1><p class="prerender-p">Resize images online for free. Change width, height, and scale. No uploads, 100% private.</p>',
  '/tools': '<h1 class="prerender-h1">Free Online Image Tools — Compress, Resize & Crop Shapes</h1><p class="prerender-p">Free online image tools: compress, resize, and crop images into custom shapes in your browser. 100% private — no uploads, no signup, no servers.</p>',
  '/templates': '<h1 class="prerender-h1">Free Image Shape Templates — Social Media, Branding & Print</h1><p class="prerender-p">Browse 24+ professionally designed image shape templates for social media, branding, print, and web. Ready-to-use circle, heart, hexagon and more.</p>',
  '/learn': '<h1 class="prerender-h1">Image Masking Tutorials & Guides — Free</h1><p class="prerender-p">Step-by-step image masking tutorials: shape library, adjustments, effects, backgrounds, filters, multi-image workflow, and export. Free guides for all levels.</p>',
  '/faq': '<h1 class="prerender-h1">Image Shape, Resize & Compress FAQ</h1><p class="prerender-p">Answers to common questions about image shape masking, resizing, compressing, privacy, formats, and exports. Free, no signup, 100% browser-based.</p>',
  '/about': '<h1 class="prerender-h1">About Us — Privacy-First Free Image Editor</h1><p class="prerender-p">Browser image editor privacy-first design. No uploads, no servers, no tracking. Built by Gobinda Adhikari.</p>',
  '/contact': '<h1 class="prerender-h1">Contact Us — Change Image Shape</h1><p class="prerender-p">Get in touch with the Change Image Shape team. Suggestions, bug reports, or questions — we read every message.</p>',
  '/privacy': '<h1 class="prerender-h1">Privacy Policy — Change Image Shape</h1><p class="prerender-p">Your data stays yours. Change Image Shape is a local-first application — no uploads, no tracking, no data collection.</p>',
  '/terms': '<h1 class="prerender-h1">Terms of Service — Change Image Shape</h1><p class="prerender-p">Free to use. Yours to keep. Change Image Shape is provided as a free, browser-based tool.</p>',
  '/shapes': '<h1 class="prerender-h1">All Image Shape Masks — Crop Photos into Any Shape Free</h1><p class="prerender-p">Browse all 9 shape masks: circle, heart, star, hexagon, triangle, diamond, square, rounded square, and squircle. Free, no signup, 100% private.</p>',
  '/blog': '<h1 class="prerender-h1">Free Image Cropping & Shape Masking Tutorials</h1><p class="prerender-p">Learn how to crop images into shapes, create transparent backgrounds, and master image masking with our free guides and tutorials.</p>',
};

// Dynamically build ROUTE_META from use-case pages
import { USE_CASE_PAGES } from '../src/pages/usecases/data.ts';

const ROUTE_META = {};

// Base routes
const BASE_ROUTES = [
  { path: '/', title: 'Change Image Shape — Crop Circles, Hearts & Custom Shapes', desc: 'Easily change image shape into a circle, heart, star, or any custom SVG mask online — 100% free, private, and client-side. No uploads needed.' },
  { path: '/editor', title: 'Image Shape Editor - Crop & Mask Photos Online Free', desc: 'Open the free image shape editor. Crop photos into circles, hearts, stars, and custom shapes. No uploads, 100% private.' },
  { path: '/shapes', title: 'All Shapes - Circle, Heart, Star, Hexagon & More', desc: 'Browse all available shape masks: circle, heart, star, hexagon, triangle, diamond, square, and more.' },
  { path: '/shapes/circle', title: 'Crop Image into Circle — Free Circle Crop & Round Photo Editor | Change Image Shape', desc: 'Crop image into circle free online — circle crop and round photo editor. Cut any photo into a circle shape, turn square photos into circles, and create round profile pictures. Circle cropper for logos, avatars, and social media. No signup, 100% private.' },
  { path: '/shapes/heart', title: 'Make Photo Heart Shaped — Free Heart Cutter Photo Tool | Change Image Shape', desc: 'Make photo heart shaped online free — heart cutter photo tool. Make a photo heart shaped or turn any image into a heart shape. Perfect for Valentine\'s and weddings. No signup.' },
  { path: '/shapes/star', title: 'Change Image Shape to Star — Free Star Photo Editor', desc: 'Easily change image shape to star with our free online editor. Crop photos into beautiful star shapes for Instagram, badges, stickers, and more. 100% private.' },
  { path: '/shapes/hexagon', title: 'Change Image Shape to Hexagon — Free Hexagon Cropper', desc: 'Easily change image shape to hexagon with our free online cropper. Create hexagonal profile pictures, badges, and geometric designs. No signup, 100% private.' },
  { path: '/shapes/triangle', title: 'Change Image Shape to Triangle — Free Triangle Cropper', desc: 'Easily change image shape to triangle with our free online cropper. Create triangular profile pictures, geometric art, and pyramid designs. No signup, 100% private.' },
  { path: '/shapes/diamond', title: 'Change Image Shape to Diamond — Free Diamond Cropper', desc: 'Easily change image shape to diamond with our free online cropper. Create diamond-shaped profile pictures, logos, and elegant designs. No signup, 100% private.' },
  { path: '/shapes/square', title: 'Crop Image to Square — Free Square Photo Cropper & Crop into Square | Change Image Shape', desc: 'Crop image to square online free — square photo cropper and crop into square tool. Crop square image for Instagram, Etsy, and Amazon. Change photo to square, square fit picture online. No signup, 100% private.' },
  { path: '/shapes/rounded-square', title: 'Change Image Shape to Rounded Square — Free Cropper', desc: 'Easily change image shape to rounded square with our free online cropper. Create soft-corner profile pictures, app icons, and social media graphics. No signup, 100% private.' },
  { path: '/shapes/squircle', title: 'Change Image Shape to Squircle — Free Squircle Cropper', desc: 'Easily change image shape to squircle with our free online cropper. Create modern squircle-shaped profile pictures, app icons, and badges. No signup, 100% private.' },
  { path: '/tools', title: 'Free Image Tools - Compress, Resize & Shape', desc: 'Free online image tools: compress, resize, and crop images into shapes. No uploads required.' },
  { path: '/tools/compress', title: 'Compress Image Online Free - Reduce File Size', desc: 'Compress images online for free. Reduce JPEG, PNG, WebP file sizes while maintaining quality. No uploads.' },
  { path: '/tools/resize', title: 'Resize Image Online Free - Change Dimensions', desc: 'Resize images online for free. Change width, height, and scale. No uploads, 100% private.' },
  { path: '/faq', title: 'FAQ - Frequently Asked Questions | Change Image Shape', desc: 'Find answers to common questions about the Change Image Shape editor.' },
  { path: '/blog', title: 'Blog - Image Editing Tips & Tutorials | Change Image Shape', desc: 'Learn image editing tips, shape masking tutorials, and creative design techniques.' },
  { path: '/blog/resize-image-online-free', title: 'How to Resize an Image Online Free | Change Image Shape', desc: 'Resize any image online free, in exact pixels or to a target file size — without losing quality and with no sign up.' },
  { path: '/blog/compress-image-to-50kb', title: 'How to Compress an Image to 50KB, 100KB or 20KB Free | Change Image Shape', desc: 'Compress an image to an exact file size — 20KB, 50KB, 100KB or 200KB — online and free.' },
  { path: '/blog/image-shape-changer', title: 'Image Shape Changer — Change a Photo Shape to Circle Free | Change Image Shape', desc: 'Free online image shape changer. Change any photo into a circle, heart, star, or square shape online.' },
  { path: '/blog/crop-image-to-circle', title: 'How to Crop an Image into a Circle — Free Online Tool | Change Image Shape', desc: 'Learn how to crop any photo into a perfect circle using our free browser-based tool.' },
  { path: '/blog/crop-image-to-heart', title: 'How to Crop an Image into a Heart — Free Online Tool | Change Image Shape', desc: 'Learn how to crop any photo into a beautiful heart shape.' },
  { path: '/blog/crop-image-to-star', title: 'How to Crop an Image into a Star — Free Online Tool | Change Image Shape', desc: 'Learn how to crop any photo into a star shape.' },
  { path: '/blog/crop-image-to-hexagon', title: 'How to Crop an Image into a Hexagon — Free Online Tool | Change Image Shape', desc: 'Learn how to crop any photo into a hexagonal shape.' },
  { path: '/blog/crop-image-to-triangle', title: 'How to Crop an Image into a Triangle — Free Online Tool | Change Image Shape', desc: 'Learn how to crop any photo into a triangle shape.' },
  { path: '/blog/crop-image-to-diamond', title: 'How to Crop an Image into a Diamond — Free Online Tool | Change Image Shape', desc: 'Learn how to crop any photo into a diamond shape.' },
  { path: '/blog/geometric-shapes', title: 'Geometric Shape Designs — 15 Creative Image Cropping Ideas | Change Image Shape', desc: 'Explore 15 creative ways to use geometric shape masks for your photos.' },
  { path: '/blog/free-image-shape-editor', title: 'Best Free Image Shape Editors — A Complete Comparison | Change Image Shape', desc: 'Compare the top free tools for cropping images into shapes.' },
  { path: '/about', title: 'About Change Image Shape', desc: 'Learn about Change Image Shape - a free, privacy-first image shape editor.' },
  { path: '/contact', title: 'Contact Us | Change Image Shape', desc: 'Get in touch with the Change Image Shape team.' },
  { path: '/learn', title: 'Learn Image Editing - Tutorials & Guides', desc: 'Step-by-step tutorials for mastering image shape editing.' },
  { path: '/learn/getting-started', title: 'Getting Started with Change Image Shape', desc: 'Learn how to get started with the free image shape editor.' },
  { path: '/templates', title: 'Shape Templates - Ready-to-Use Designs', desc: 'Browse ready-to-use shape templates for quick image editing.' },
];

for (const r of BASE_ROUTES) {
  ROUTE_META[r.path] = { title: r.title, description: r.desc };
}

// Dynamically add use-case pages
for (const p of USE_CASE_PAGES) {
  ROUTE_META[`/tools/${p.slug}`] = { title: p.title, description: p.desc };
}

function buildPageContent(meta) {
  if (!meta) return null;
  const safeDesc = esc(meta.description || meta.desc || '').substring(0, 200);
  return `<h1 class="prerender-h1">${esc(meta.title)}</h1><p class="prerender-p">${safeDesc}</p>`;
}

// Auto-generate PAGE_CONTENT for blog posts and use-case pages from ROUTE_META
const PAGE_CONTENT = {};
for (const [path, meta] of Object.entries(ROUTE_META)) {
  if (_PAGE_CONTENT_MANUAL[path]) {
    PAGE_CONTENT[path] = _PAGE_CONTENT_MANUAL[path];
  } else {
    const auto = buildPageContent(meta);
    if (auto) PAGE_CONTENT[path] = auto;
  }
}
// Also keep manual entries not in ROUTE_META (safety net)
for (const [path, html] of Object.entries(_PAGE_CONTENT_MANUAL)) {
  if (!PAGE_CONTENT[path]) PAGE_CONTENT[path] = html;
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

  // Override robots for noindex routes
  if (pathname === '/legal') {
    html = html.replace(
      /<meta name="robots" content="[^"]*"/,
      '<meta name="robots" content="noindex, follow"'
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
