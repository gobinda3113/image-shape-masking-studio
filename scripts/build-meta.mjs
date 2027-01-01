import { readFileSync, writeFileSync } from 'fs';

const staticRoutes = JSON.parse(readFileSync('./src/meta.json', 'utf-8'));

function extractRoutes(fileContent, pathPrefix, titleSuffix = '') {
  const totalSlugs = (fileContent.match(/slug:\s*'/g) || []).length;
  const regex = /slug:\s*'((?:\\'|[^'])+)'(?:(?!\bslug:).)*?title:\s*'((?:\\'|[^'])+)'(?:(?!\bslug:).)*?desc:\s*'((?:\\'|[^'])+)'/gs;
  const foundKeys = new Set();

  let match;
  let count = 0;

  while ((match = regex.exec(fileContent)) !== null) {
    const slug = match[1].replace(/\\'/g, "'");
    const title = match[2].replace(/\\'/g, "'");
    const desc = match[3].replace(/\\'/g, "'");
    const key = `${pathPrefix}${slug}`;

    staticRoutes[key] = {
      title: titleSuffix ? `${title}${titleSuffix}` : title,
      desc,
    };
    foundKeys.add(key);
    count++;
  }

  if (count !== totalSlugs) {
    console.error(`ERROR: Extracted ${count} routes, but found ${totalSlugs} slug declarations. Mismatch implies broken regex or bad data formatting.`);
    process.exit(1);
  }

  // Prune stale routes for /blog/ or /tools/ when redirected/removed from data files
  if (pathPrefix === '/blog/') {
    for (const k of Object.keys(staticRoutes)) {
      if (k.startsWith('/blog/') && !foundKeys.has(k)) {
        delete staticRoutes[k];
      }
    }
  }
  const STANDALONE_TOOLS = new Set(['/tools/compress', '/tools/resize']);
  if (pathPrefix === '/tools/') {
    for (const k of Object.keys(staticRoutes)) {
      if (k.startsWith('/tools/') && !STANDALONE_TOOLS.has(k) && !foundKeys.has(k)) {
        delete staticRoutes[k];
      }
    }
  }
}

const blogContent = readFileSync('./src/views/blog/data.tsx', 'utf-8');
extractRoutes(blogContent, '/blog/');

const useCaseContent = readFileSync('./src/views/usecases/data.ts', 'utf-8');
extractRoutes(useCaseContent, '/tools/');

const learnContent = readFileSync('./src/views/learn/data.tsx', 'utf-8');
extractRoutes(learnContent, '/learn/');

// Sync updated shape page metadata directly from component source
function syncShapeMeta(filePath, routeKey) {
  const src = readFileSync(filePath, 'utf-8');
  const t = src.match(/document\.title\s*=\s*'((?:\\'|[^'])+)'/);
  const d = src.match(/setAttribute\(\s*'content'\s*,\s*'((?:\\'|[^'])+)'\s*\)/);
  if (!t || !d) {
    console.error(`ERROR: Could not extract title/desc from ${filePath}`);
    process.exit(1);
  }
  staticRoutes[routeKey] = {
    title: t[1].replace(/\\'/g, "'"),
    desc: d[1].replace(/\\'/g, "'"),
  };
}
syncShapeMeta('./src/views/shapes/Star.tsx', '/shapes/star');
syncShapeMeta('./src/views/shapes/Square.tsx', '/shapes/square');

// Write it back to a unified meta.json!
writeFileSync('./src/meta.json', JSON.stringify(staticRoutes, null, 2) + '\n');
