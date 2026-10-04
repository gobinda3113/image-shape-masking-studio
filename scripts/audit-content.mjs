import { readdirSync, statSync, readFileSync } from 'fs';
import { join } from 'path';

const distDir = 'dist';
const pages = [];

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      if (entry !== 'assets') walk(full);
    } else if (entry.endsWith('.html')) {
      pages.push(full);
    }
  }
}
walk(distDir);

const results = [];
for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  
  // Extract body content
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  let content = bodyMatch ? bodyMatch[1] : html;
  
  // Remove scripts and style tags
  content = content
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, '');

  // Strip all HTML tags
  const clean = content
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z0-9#]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const words = clean ? clean.split(/\s+/).length : 0;
  const rel = file.replace(/\\/g, '/').replace(/^dist/, '') || '/';
  results.push({ file: rel, words, preview: clean.slice(0, 80) });
}

results.sort((a, b) => a.words - b.words);
console.log('TOTAL PAGES IN DIST:', results.length);

console.log('\n==========================================');
console.log('--- 13 SHAPE PAGES IN PRERENDER (dist/) ---');
console.log('==========================================');
const shapes = results.filter(r => r.file.startsWith('/shapes/'));
for (const s of shapes) {
  const status = s.words >= 600 ? '✓ PASS' : '✗ THIN';
  console.log(`${s.file.padEnd(45)} : ${s.words.toString().padStart(4)} words  [${status}]`);
}

console.log('\n==========================================');
console.log('--- EDITOR PAGE IN PRERENDER (dist/) ---');
console.log('==========================================');
const editor = results.filter(r => r.file.startsWith('/editor'));
for (const e of editor) {
  const status = e.words >= 600 ? '✓ PASS' : '✗ THIN';
  console.log(`${e.file.padEnd(45)} : ${e.words.toString().padStart(4)} words  [${status}]`);
}

console.log('\n==========================================');
console.log('--- CORE INFO & LEGAL PAGES (dist/) ---');
console.log('==========================================');
for (const p of ['/privacy/index.html', '/terms/index.html', '/about/index.html', '/contact/index.html', '/faq/index.html']) {
  const r = results.find(x => x.file === p);
  if (r) console.log(`${r.file.padEnd(45)} : ${r.words.toString().padStart(4)} words`);
}

console.log('\n==========================================');
console.log('--- PAGES UNDER 400 WORDS IN DIST ---');
console.log('==========================================');
const under400 = results.filter(r => r.words < 400 && r.file !== '/404.html');
console.log(`Found ${under400.length} pages under 400 words:`);
for (const r of under400) {
  console.log(`${r.file.padEnd(45)} : ${r.words.toString().padStart(4)} words`);
}
