import { readFileSync, writeFileSync } from 'fs';

const staticRoutes = JSON.parse(readFileSync('./src/meta.json', 'utf-8'));

function extractRoutes(fileContent, pathPrefix, titleSuffix = '') {
  const totalSlugs = (fileContent.match(/slug:\s*'/g) || []).length;
  const regex = /slug:\s*'((?:\\'|[^'])+)'(?:(?!\bslug:).)*?title:\s*'((?:\\'|[^'])+)'(?:(?!\bslug:).)*?desc:\s*'((?:\\'|[^'])+)'/gs;
  
  let match;
  let count = 0;
  
  while ((match = regex.exec(fileContent)) !== null) {
    const slug = match[1].replace(/\\'/g, "'");
    const title = match[2].replace(/\\'/g, "'");
    const desc = match[3].replace(/\\'/g, "'");
    
    staticRoutes[`${pathPrefix}${slug}`] = { 
      title: titleSuffix ? `${title}${titleSuffix}` : title, 
      desc 
    };
    count++;
  }
  
  if (count !== totalSlugs) {
    console.error(`ERROR: Extracted ${count} routes, but found ${totalSlugs} slug declarations. Mismatch implies broken regex or bad data formatting.`);
    process.exit(1);
  }
}

const blogContent = readFileSync('./src/pages/blog/data.tsx', 'utf-8');
extractRoutes(blogContent, '/blog/');

const useCaseContent = readFileSync('./src/pages/usecases/data.ts', 'utf-8');
extractRoutes(useCaseContent, '/tools/');

const learnContent = readFileSync('./src/pages/learn/data.tsx', 'utf-8');
extractRoutes(learnContent, '/learn/');

// Write it back to a unified meta.json!
writeFileSync('./src/meta.json', JSON.stringify(staticRoutes, null, 2) + '\n');
