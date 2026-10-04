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

import { readFileSync } from 'fs';
const ROUTE_META = JSON.parse(readFileSync('./src/meta.json', 'utf-8'));
const USE_CASE_SLUGS = Object.keys(ROUTE_META)
  .filter(r => r.startsWith('/tools/') && r !== '/tools/compress' && r !== '/tools/resize')
  .map(r => r.replace('/tools/', ''));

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
  const lookup = path.replace(/\/+$/, '') || '/';
  return ROUTE_META[lookup]?.title || 'Change Image Shape — Free Online Image Masking Studio';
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

import { execSync } from 'child_process';

function getLastMod(path) {
  let fileToTrack = 'src/meta.json';
  if (path.startsWith('/editor')) {
    fileToTrack = 'src/pages/Editor.tsx';
  } else if (path.startsWith('/blog/')) {
    fileToTrack = 'src/pages/blog/data.tsx';
  } else if (path === '/shapes' || path === '/shapes/') {
    fileToTrack = 'src/pages/shapes/ShapesIndex.tsx';
  } else if (path.startsWith('/shapes/')) {
    const slug = path.replace('/shapes/', '').replace(/\/$/, '');
    const pascal = slug.split('-').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join('');
    fileToTrack = `src/pages/shapes/${pascal}.tsx`;
  } else if (path.includes('compress')) {
    fileToTrack = 'src/pages/Tools/Compress.tsx';
  } else if (path.includes('resize')) {
    fileToTrack = 'src/pages/Tools/Resize.tsx';
  } else if (path.startsWith('/tools/') || path.startsWith('/tools')) {
    fileToTrack = 'src/pages/usecases/data.ts';
  } else if (path.startsWith('/learn/')) {
    fileToTrack = 'src/pages/learn/data.tsx';
  } else if (path.startsWith('/privacy')) {
    fileToTrack = 'src/pages/Privacy.tsx';
  } else if (path.startsWith('/terms')) {
    fileToTrack = 'src/pages/Terms.tsx';
  } else if (path.startsWith('/about')) {
    fileToTrack = 'src/pages/About.tsx';
  } else if (path.startsWith('/contact')) {
    fileToTrack = 'src/pages/Contact.tsx';
  } else if (path.startsWith('/faq')) {
    fileToTrack = 'src/pages/Faq.tsx';
  } else if (path.startsWith('/templates')) {
    fileToTrack = 'src/pages/Templates.tsx';
  } else if (path.startsWith('/extension')) {
    fileToTrack = 'src/pages/Extension.tsx';
  } else if (path === '/') {
    fileToTrack = 'src/pages/Home.tsx';
  }

  try {
    const output = execSync(`git log -1 --format="%cI" -- ${fileToTrack}`, { encoding: 'utf-8' }).trim();
    if (output) {
      return output.split('T')[0];
    }
  } catch (e) {
    // fallback below
  }
  return today;
}

import fs from 'fs';

function getCustomImage(path) {
  let customImage = ogImage;
  if (path.startsWith('/shapes/')) {
    const slug = path.replace('/shapes/', '').replace(/\/$/, '');
    if (fs.existsSync(join(PUBLIC, slug + '.webp'))) {
      customImage = `${BASE}/${slug}.webp`;
    }
  } else if (path.startsWith('/tools/')) {
    const slug = path.replace('/tools/', '').replace(/\/$/, '');
    const toolMap = {
      'make-logo-circle': 'circle.webp',
      'crop-image-heart-shape': 'heart.webp',
      'crop-image-hexagon': 'hexagon.webp',
      'crop-image-star-shape': 'star.webp',
      'crop-image-square-instagram': 'square.webp',
      'crop-photo-into-circle': 'circle.webp',
      'crop-into-square': 'square.webp'
    };
    if (toolMap[slug] && fs.existsSync(join(PUBLIC, toolMap[slug]))) {
      customImage = `${BASE}/${toolMap[slug]}`;
    }
  }
  return customImage;
}

function urlEntry({ path, priority, freq }) {
  const title = titleFor(path);
  const imgPath = getCustomImage(path);
  const lastmod = getLastMod(path);
  return `  <url>
    <loc>${BASE}${path === '/' ? '/' : path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${freq}</changefreq>
    <priority>${priority}</priority>
    <image:image>
      <image:loc>${imgPath}</image:loc>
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
