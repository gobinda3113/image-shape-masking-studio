import { readFileSync, writeFileSync } from 'fs';

const staticRoutes = JSON.parse(readFileSync('./src/meta.json', 'utf-8'));

const blogContent = readFileSync('./src/pages/blog/data.tsx', 'utf-8');
const blogSlugs = [...blogContent.matchAll(/slug: '([^']+)'/g)].map(m => m[1]);
const blogTitles = [...blogContent.matchAll(/title: '([^']+)'/g)].map(m => m[1]);
const blogDescs = [...blogContent.matchAll(/desc: '([^']+)'/g)].map(m => m[1]);

blogSlugs.forEach((slug, i) => {
  staticRoutes[`/blog/${slug}`] = { title: `${blogTitles[i]} | Change Image Shape`, desc: blogDescs[i] };
});

const useCaseContent = readFileSync('./src/pages/usecases/data.ts', 'utf-8');
const ucSlugs = [...useCaseContent.matchAll(/slug: '([^']+)'/g)].map(m => m[1]);
const ucTitles = [...useCaseContent.matchAll(/title: '([^']+)'/g)].map(m => m[1]);
const ucDescs = [...useCaseContent.matchAll(/desc: '([^']+)'/g)].map(m => m[1]);

ucSlugs.forEach((slug, i) => {
  staticRoutes[`/tools/${slug}`] = { title: ucTitles[i], desc: ucDescs[i] };
});

// Write it back to a unified meta.json!
writeFileSync('./src/meta.json', JSON.stringify(staticRoutes, null, 2));
