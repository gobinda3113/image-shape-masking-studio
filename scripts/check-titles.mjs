import { readdirSync, readFileSync, statSync } from 'fs';
import { join } from 'path';

const distDir = 'dist';
const titleMap = new Map(); // title -> [paths]
const allFiles = [];

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      walk(full);
    } else if (entry.endsWith('.html')) {
      allFiles.push(full);
    }
  }
}

walk(distDir);

console.log(`Found ${allFiles.length} HTML files in dist/`);

let errorCount = 0;
const learnTitles = [];

for (const f of allFiles) {
  const content = readFileSync(f, 'utf8');
  const match = content.match(/<title>([^<]*)<\/title>/);
  if (!match) {
    console.error(`ERROR: No title tag found in ${f}`);
    errorCount++;
    continue;
  }
  const rawTitle = match[1].replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');
  const relPath = f.replace(/\\/g, '/').replace('dist/', '/');
  
  if (!titleMap.has(rawTitle)) {
    titleMap.set(rawTitle, []);
  }
  titleMap.get(rawTitle).push(relPath);

  if (relPath.includes('/learn/') && relPath !== '/learn/index.html') {
    learnTitles.push({ relPath, title: rawTitle, len: rawTitle.length });
    if (rawTitle.length > 60) {
      console.error(`ERROR: Learn article title > 60 chars (${rawTitle.length}): ${relPath} -> ${rawTitle}`);
      errorCount++;
    }
  }
}

console.log('\n--- /learn/* Article Titles in dist/ ---');
for (const item of learnTitles) {
  console.log(`✓ ${item.relPath} (${item.len} chars): ${item.title}`);
}

console.log('\n--- Checking for Duplicate Titles across ALL routes ---');
let dupes = 0;
for (const [title, paths] of titleMap.entries()) {
  if (paths.length > 1) {
    console.error(`DUPLICATE TITLE (${paths.length} pages): "${title}"`);
    for (const p of paths) {
      console.error(`  - ${p}`);
    }
    dupes++;
    errorCount++;
  }
}

if (dupes === 0) {
  console.log(`✓ Zero duplicate titles found across all ${allFiles.length} pages in dist/!`);
} else {
  console.error(`✗ Found ${dupes} duplicate title groups!`);
}

if (errorCount > 0) {
  process.exit(1);
} else {
  console.log('\n✓ Task 2 verification completely passed!');
}
