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
const REDIRECTED_PATHS = new Set(
  readFileSync('./public/_redirects', 'utf-8')
    .split(/\r?\n/)
    .map(l => l.trim())
    .filter(l => l && !l.startsWith('#'))
    .map(l => l.split(/\s+/))
    .filter(parts => parts.length >= 3 && parts[2] === '301')
    .map(parts => parts[0].replace(/\/+$/, '') || '/')
);
const USE_CASE_SLUGS = Object.keys(ROUTE_META)
  .filter(r => r.startsWith('/tools/') && r !== '/tools/compress' && r !== '/tools/resize' && !REDIRECTED_PATHS.has(r))
  .map(r => r.replace('/tools/', ''));
const BLOG_SLUGS = Object.keys(ROUTE_META)
  .filter(r => r.startsWith('/blog/') && !REDIRECTED_PATHS.has(r))
  .map(r => r.replace('/blog/', ''));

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
  ...BLOG_SLUGS.map(slug => ({ path: withSlash(`/blog/${slug}`), priority: '0.7', freq: 'weekly' })),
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
    fileToTrack = 'src/views/Editor.tsx';
  } else if (path.startsWith('/blog/')) {
    fileToTrack = 'src/views/blog/data.tsx';
  } else if (path === '/shapes' || path === '/shapes/') {
    fileToTrack = 'src/views/shapes/ShapesIndex.tsx';
  } else if (path.startsWith('/shapes/')) {
    const slug = path.replace('/shapes/', '').replace(/\/$/, '');
    const pascal = slug.split('-').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join('');
    fileToTrack = `src/views/shapes/${pascal}.tsx`;
  } else if (path.includes('compress')) {
    fileToTrack = 'src/views/Tools/Compress.tsx';
  } else if (path.includes('resize')) {
    fileToTrack = 'src/views/Tools/Resize.tsx';
  } else if (path.startsWith('/tools/') || path.startsWith('/tools')) {
    fileToTrack = 'src/views/usecases/data.ts';
  } else if (path.startsWith('/learn/')) {
    fileToTrack = 'src/views/learn/data.tsx';
  } else if (path.startsWith('/privacy')) {
    fileToTrack = 'src/views/Privacy.tsx';
  } else if (path.startsWith('/terms')) {
    fileToTrack = 'src/views/Terms.tsx';
  } else if (path.startsWith('/about')) {
    fileToTrack = 'src/views/About.tsx';
  } else if (path.startsWith('/contact')) {
    fileToTrack = 'src/views/Contact.tsx';
  } else if (path.startsWith('/faq')) {
    fileToTrack = 'src/views/Faq.tsx';
  } else if (path.startsWith('/templates')) {
    fileToTrack = 'src/views/Templates.tsx';
  } else if (path.startsWith('/extension')) {
    fileToTrack = 'src/views/Extension.tsx';
  } else if (path === '/') {
    fileToTrack = 'src/views/Home.tsx';
  }

  try {
    const output = execSync(`git log -1 --follow --format="%cI" -- ${fileToTrack}`, { encoding: 'utf-8' }).trim();
    if (output) {
      return output.split('T')[0];
    }
  } catch (e) {
    // fallback below
  }
  return today;
}

import fs from 'fs';

const blogSrc = readFileSync('./src/views/blog/data.tsx', 'utf-8');
const blogImageMap = {};
const blogImgRegex = /slug:\s*'([^']+)'[\s\S]*?image:\s*'([^']+)'/g;
let bMatch;
while ((bMatch = blogImgRegex.exec(blogSrc)) !== null) {
  blogImageMap[bMatch[1]] = bMatch[2].replace(/^\//, '');
}

function getCustomImage(path) {
  let customImage = ogImage;
  if (path.startsWith('/shapes/')) {
    const slug = path.replace('/shapes/', '').replace(/\/$/, '');
    if (fs.existsSync(join(PUBLIC, slug + '.webp'))) {
      customImage = `${BASE}/${slug}.webp`;
    }
  } else if (path.startsWith('/blog/')) {
    const slug = path.replace('/blog/', '').replace(/\/$/, '');
    if (blogImageMap[slug] && fs.existsSync(join(PUBLIC, blogImageMap[slug]))) {
      customImage = `${BASE}/${blogImageMap[slug]}`;
    }
  } else if (path.startsWith('/tools/')) {
    const slug = path.replace('/tools/', '').replace(/\/$/, '');
    const toolMap = {
      'make-logo-circle': 'circle.webp',
      'remove-background-shape-mask': 'circle.webp',
      'discord-avatar-size': 'circle.webp',
      'linkedin-profile-picture-size': 'circle.webp',
      'instagram-profile-picture-size': 'circle.webp',
      'etsy-shop-icon-size': 'circle.webp',
      'best-free-image-editor-no-upload': 'circle.webp',
      'avatar-dimensions-all-platforms': 'circle.webp',
      'svg-mask-photo': 'circle.webp',
      'cut-out-shape-from-image': 'circle.webp',
      'crop-image-heart-shape': 'heart.webp',
      'crop-image-square-instagram': 'square.webp',
      'etsy-listing-image-size': 'square.webp',
      'svg-cut-file-cricut': 'square.webp',
      'crop-irregular-shape': 'blog/irregular-freehand-polygon-cutout.webp',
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
