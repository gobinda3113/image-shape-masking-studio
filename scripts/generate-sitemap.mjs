/**
 * Auto-generate sitemap.xml with current date and image entries.
 * Runs as part of postbuild before prerendering.
 */
import { writeFileSync } from 'fs';
import { join } from 'path';

const DIST = join(import.meta.dirname, '..', 'dist');
const PUBLIC = join(import.meta.dirname, '..', 'public');
const BASE = 'https://changeimageshape.com';
const today = new Date().toISOString().slice(0, 10);
const ogImage = `${BASE}/og-image.webp`;

// Dynamically read use-case slugs from source
import { USE_CASE_PAGES } from '../src/pages/usecases/data.ts';
const USE_CASE_SLUGS = USE_CASE_PAGES.map(p => p.slug);

function withSlash(path) {
  return path === '/' ? path : path + '/';
}

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function titleFor(path) {
  if (path === '/') return 'Free Image Shape Masking Studio — Crop, Mask & Export Online | Change Image Shape';
  if (path.startsWith('/editor')) return 'Online Image Shape Editor — Crop into Circles, Hearts & Stars';
  if (path.startsWith('/tools/compress')) return 'Free Image Compressor Online — Reduce PNG & JPEG Size';
  if (path.startsWith('/tools/resize')) return 'Free Image Resizer — Resize Photos Online';
  if (path.startsWith('/tools/')) return 'Image Shaping Tools — Crop, Mask & Resize Free';
  if (path.startsWith('/tools')) return 'All Image Tools — Compress, Resize & Shape Crop';
  if (path.startsWith('/templates')) return 'Pre-Made Shape Templates for Image Editing';
  if (path.startsWith('/learn/getting-started')) return 'Getting Started with Image Shape Masking — Tutorial';
  if (path.startsWith('/learn/mastering-shapes')) return 'Mastering Shape Masks — Advanced Image Cropping Guide';
  if (path.startsWith('/learn/adjustments')) return 'Image Adjustments Fine-Tuning — Brightness, Contrast & More';
  if (path.startsWith('/learn/effects')) return 'Image Effects — Borders, Glows, Shadows & Filters';
  if (path.startsWith('/learn/backgrounds')) return 'Image Backgrounds — Solid, Gradient & Transparent Guide';
  if (path.startsWith('/learn/creative-filters')) return 'Creative Filters for Shape-Masked Images';
  if (path.startsWith('/learn/multi-image')) return 'Multi-Image Workflow — Batch Shape Editing';
  if (path.startsWith('/learn/export-quality')) return 'Image Export Quality Guide — PNG, JPEG, WebP & SVG';
  if (path.startsWith('/learn/batch-export')) return 'Batch Export ZIP — Download Multiple Shaped Images';
  if (path.startsWith('/learn')) return 'Image Shape Editing Tutorials & Guides';
  if (path.startsWith('/faq')) return 'Frequently Asked Questions — Image Shape Masking';
  if (path.startsWith('/about')) return 'About Change Image Shape — Free Online Masking Studio';
  if (path.startsWith('/contact')) return 'Contact Us — Change Image Shape Support';
  if (path.startsWith('/extension')) return 'Chrome Extension — Crop Images into Shapes on Any Page | Change Image Shape';
  if (path.startsWith('/privacy')) return 'Privacy Policy — No Data Collection, 100% Private';
  if (path.startsWith('/terms')) return 'Terms of Service — Change Image Shape';
  if (path.startsWith('/shapes/circle')) return 'Crop Image into Circle — Free Online Circle Cropper';
  if (path.startsWith('/shapes/heart')) return 'Crop Image into Heart Shape — Free Online Heart Cropper';
  if (path.startsWith('/shapes/star')) return 'Crop Image into Star Shape — Free Online Star Cropper';
  if (path.startsWith('/shapes/hexagon')) return 'Crop Image into Hexagon — Free Hexagon Cropper';
  if (path.startsWith('/shapes/triangle')) return 'Crop Image into Triangle — Free Triangle Cropper';
  if (path.startsWith('/shapes/diamond')) return 'Crop Image into Diamond — Free Diamond Cropper';
  if (path.startsWith('/shapes/square')) return 'Crop Image into Square — Free Square Cropper';
  if (path.startsWith('/shapes/rounded-square')) return 'Crop Image into Rounded Square — Free Online Tool';
  if (path.startsWith('/shapes/squircle')) return 'Crop Image into Squircle — Free Squircle Cropper';
  if (path.startsWith('/shapes/ellipse')) return 'Crop Image into Ellipse — Free Ellipse Cropper';
  if (path.startsWith('/shapes/rectangle')) return 'Crop Image into Rectangle — Free Rectangle Cropper';
  if (path.startsWith('/shapes/vertical-ellipse')) return 'Crop Image into Vertical Ellipse — Free Cropper';
  if (path.startsWith('/shapes/vertical-rectangle')) return 'Crop Image into Vertical Rectangle — Free Cropper';
  if (path.startsWith('/shapes')) return 'Image Shapes Gallery — 50+ Shape Masks for Photos';
  if (path.startsWith('/blog/resize-image-online-free')) return 'How to Resize Images Online Free — Complete Guide';
  if (path.startsWith('/blog/compress-image-to-50kb')) return 'Compress Image to 50KB Online Free — No Quality Loss';
  if (path.startsWith('/blog/image-shape-changer')) return 'Image Shape Changer — Transform Photos into Any Shape';
  if (path.startsWith('/blog/crop-image-to-circle')) return 'Crop Image to Circle — Step by Step Guide';
  if (path.startsWith('/blog/crop-image-to-heart')) return 'Crop Image to Heart Shape — Tutorial & Tips';
  if (path.startsWith('/blog/crop-image-to-star')) return 'Crop Image to Star Shape — Guide';
  if (path.startsWith('/blog/crop-image-to-hexagon')) return 'Crop Image to Hexagon — Tutorial';
  if (path.startsWith('/blog/crop-image-to-triangle')) return 'Crop Image to Triangle — Guide';
  if (path.startsWith('/blog/crop-image-to-diamond')) return 'Crop Image to Diamond — Tutorial';
  if (path.startsWith('/blog/geometric-shapes')) return 'Geometric Shapes for Image Masking — Complete Guide';
  if (path.startsWith('/blog/free-image-shape-editor')) return 'Free Image Shape Editor — Best Online Tools';
  if (path.startsWith('/blog/squircle-vs-rounded-square')) return 'Squircle vs Rounded Square — Key Differences Guide';
  if (path.startsWith('/blog/best-image-shape-changing-tool')) return 'Why Change Image Shape Is the Best Image Shape Changing Tool';
  if (path.startsWith('/blog')) return 'Image Shape Editing Blog — Tips, Guides & Tutorials';
  return 'Change Image Shape — Free Online Image Masking Studio';
}

const ROUTES = [
  { path: withSlash('/'), priority: '1.0', freq: 'weekly' },
  { path: withSlash('/editor'), priority: '0.9', freq: 'daily' },
  { path: withSlash('/tools/compress'), priority: '0.8', freq: 'daily' },
  { path: withSlash('/tools/resize'), priority: '0.8', freq: 'daily' },
  { path: withSlash('/tools'), priority: '0.8', freq: 'daily' },
  // Long-tail use-case pages
  ...USE_CASE_SLUGS.map(slug => ({ path: withSlash(`/tools/${slug}`), priority: '0.8', freq: 'daily' })),
  { path: withSlash('/templates'), priority: '0.8', freq: 'weekly' },
  { path: withSlash('/learn'), priority: '0.7', freq: 'daily' },
  { path: withSlash('/faq'), priority: '0.6', freq: 'monthly' },
  { path: withSlash('/about'), priority: '0.5', freq: 'monthly' },
  { path: withSlash('/contact'), priority: '0.5', freq: 'monthly' },
  { path: withSlash('/extension'), priority: '0.7', freq: 'weekly' },
  { path: withSlash('/privacy'), priority: '0.3', freq: 'monthly' },
  { path: withSlash('/terms'), priority: '0.3', freq: 'monthly' },

  { path: withSlash('/shapes'), priority: '0.8', freq: 'weekly' },
  { path: withSlash('/shapes/circle'), priority: '0.7', freq: 'daily' },
  { path: withSlash('/shapes/heart'), priority: '0.7', freq: 'daily' },
  { path: withSlash('/shapes/star'), priority: '0.7', freq: 'daily' },
  { path: withSlash('/shapes/hexagon'), priority: '0.7', freq: 'daily' },
  { path: withSlash('/shapes/triangle'), priority: '0.7', freq: 'daily' },
  { path: withSlash('/shapes/diamond'), priority: '0.7', freq: 'daily' },
  { path: withSlash('/shapes/square'), priority: '0.7', freq: 'daily' },
  { path: withSlash('/shapes/rounded-square'), priority: '0.7', freq: 'daily' },
  { path: withSlash('/shapes/squircle'), priority: '0.7', freq: 'daily' },
  { path: withSlash('/shapes/ellipse'), priority: '0.7', freq: 'daily' },
  { path: withSlash('/shapes/rectangle'), priority: '0.7', freq: 'daily' },
  { path: withSlash('/shapes/vertical-ellipse'), priority: '0.7', freq: 'daily' },
  { path: withSlash('/shapes/vertical-rectangle'), priority: '0.7', freq: 'daily' },
  { path: withSlash('/blog'), priority: '0.8', freq: 'daily' },
  { path: withSlash('/blog/resize-image-online-free'), priority: '0.7', freq: 'weekly' },
  { path: withSlash('/blog/compress-image-to-50kb'), priority: '0.7', freq: 'weekly' },
  { path: withSlash('/blog/image-shape-changer'), priority: '0.7', freq: 'weekly' },
  { path: withSlash('/blog/crop-image-to-circle'), priority: '0.7', freq: 'weekly' },
  { path: withSlash('/blog/crop-image-to-heart'), priority: '0.7', freq: 'weekly' },
  { path: withSlash('/blog/crop-image-to-star'), priority: '0.7', freq: 'weekly' },
  { path: withSlash('/blog/crop-image-to-hexagon'), priority: '0.7', freq: 'weekly' },
  { path: withSlash('/blog/crop-image-to-triangle'), priority: '0.7', freq: 'weekly' },
  { path: withSlash('/blog/crop-image-to-diamond'), priority: '0.7', freq: 'weekly' },
  { path: withSlash('/blog/geometric-shapes'), priority: '0.7', freq: 'weekly' },
  { path: withSlash('/blog/free-image-shape-editor'), priority: '0.7', freq: 'weekly' },
  { path: withSlash('/blog/squircle-vs-rounded-square'), priority: '0.7', freq: 'weekly' },
  { path: withSlash('/blog/best-image-shape-changing-tool'), priority: '0.7', freq: 'weekly' },
  { path: withSlash('/learn/getting-started'), priority: '0.7', freq: 'weekly' },
  { path: withSlash('/learn/mastering-shapes'), priority: '0.7', freq: 'weekly' },
  { path: withSlash('/learn/adjustments-fine-tuning'), priority: '0.7', freq: 'weekly' },
  { path: withSlash('/learn/effects-borders-glows-shadows'), priority: '0.7', freq: 'weekly' },
  { path: withSlash('/learn/backgrounds-solid-gradient-transparent'), priority: '0.7', freq: 'weekly' },
  { path: withSlash('/learn/creative-filters'), priority: '0.7', freq: 'weekly' },
  { path: withSlash('/learn/multi-image-workflow'), priority: '0.7', freq: 'weekly' },
  { path: withSlash('/learn/export-quality'), priority: '0.7', freq: 'weekly' },
  { path: withSlash('/learn/batch-export-zip'), priority: '0.7', freq: 'weekly' },
];

function urlEntry({ path, priority, freq }) {
  const title = titleFor(path);
  const imgPath = path === '/' ? `${ogImage}` : `${ogImage}`;
  return `  <url>
    <loc>${BASE}${path === '/' ? '/' : path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${freq}</changefreq>
    <priority>${priority}</priority>
    <image:image>
      <image:loc>${ogImage}</image:loc>
      <image:title>${escapeXml(title)}</image:title>
    </image:image>
  </url>`;
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${ROUTES.map(urlEntry).join('\n')}
</urlset>
`;

// Write to public/ (source) and dist/ if it exists
writeFileSync(join(PUBLIC, 'sitemap.xml'), xml);
try {
  writeFileSync(join(DIST, 'sitemap.xml'), xml);
} catch {
  // dist/ doesn't exist yet — sitemap will be copied during next vite build
}

console.log(`✓ Generated sitemap.xml (${ROUTES.length} URLs, lastmod: ${today})`);
