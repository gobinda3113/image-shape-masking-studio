import fs from 'node:fs';
import path from 'node:path';
import staticRoutes from '../meta.json';
import { POSTS } from '../views/blog/data';
import { USE_CASE_PAGES } from '../views/usecases/data';
import { TUTORIALS, TUTORIAL_SLUGS } from '../views/Learn';
import { FAQS } from '../views/Faq';
import { FAQS as CIRCLE_FAQS } from '../views/shapes/Circle';
import { FAQS as DIAMOND_FAQS } from '../views/shapes/Diamond';
import { FAQS as ELLIPSE_FAQS } from '../views/shapes/Ellipse';
import { FAQS as HEART_FAQS } from '../views/shapes/Heart';
import { FAQS as HEXAGON_FAQS } from '../views/shapes/Hexagon';
import { FAQS as RECTANGLE_FAQS } from '../views/shapes/Rectangle';
import { FAQS as ROUNDED_SQUARE_FAQS } from '../views/shapes/RoundedSquare';
import { FAQS as SQUARE_FAQS } from '../views/shapes/Square';
import { FAQS as SQUIRCLE_FAQS } from '../views/shapes/Squircle';
import { FAQS as STAR_FAQS } from '../views/shapes/Star';
import { FAQS as TRIANGLE_FAQS } from '../views/shapes/Triangle';
import { FAQS as VERTICAL_ELLIPSE_FAQS } from '../views/shapes/VerticalEllipse';
import { FAQS as VERTICAL_RECTANGLE_FAQS } from '../views/shapes/VerticalRectangle';

const SHAPE_FAQS: Record<string, Array<{ q: string; a: string }>> = {
  circle: CIRCLE_FAQS,
  diamond: DIAMOND_FAQS,
  ellipse: ELLIPSE_FAQS,
  heart: HEART_FAQS,
  hexagon: HEXAGON_FAQS,
  rectangle: RECTANGLE_FAQS,
  'rounded-square': ROUNDED_SQUARE_FAQS,
  square: SQUARE_FAQS,
  squircle: SQUIRCLE_FAQS,
  star: STAR_FAQS,
  triangle: TRIANGLE_FAQS,
  'vertical-ellipse': VERTICAL_ELLIPSE_FAQS,
  'vertical-rectangle': VERTICAL_RECTANGLE_FAQS,
};

export const BASE_URL = 'https://changeimageshape.com';
const PUBLIC_DIR = path.resolve(process.cwd(), 'public');
const ROUTE_META: Record<string, { title: string; desc: string }> = staticRoutes;

export interface SchemaEntry {
  id?: string;
  data: Record<string, unknown>;
}

export function normalizeRoute(route: string): string {
  const clean = route.split('?')[0].replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export function canonicalUrl(route: string): string {
  const norm = normalizeRoute(route);
  return norm === '/' ? `${BASE_URL}/` : `${BASE_URL}${norm}/`;
}

export function getRouteMeta(route: string): { title: string; desc: string } {
  const norm = normalizeRoute(route);
  return ROUTE_META[norm] || ROUTE_META['/'];
}

const TOOL_OG_MAP: Record<string, string> = {
  'make-logo-circle': 'circle.webp',
  'crop-image-heart-shape': 'heart.webp',
  'crop-image-square-instagram': 'square.webp',
};

export function getOgImage(route: string): string {
  const norm = normalizeRoute(route);
  if (norm.startsWith('/shapes/')) {
    const slug = norm.slice('/shapes/'.length);
    if (slug && fs.existsSync(path.join(PUBLIC_DIR, `${slug}.webp`))) {
      return `${BASE_URL}/${slug}.webp`;
    }
  } else if (norm.startsWith('/tools/')) {
    const slug = norm.slice('/tools/'.length);
    const mapped = TOOL_OG_MAP[slug];
    if (mapped && fs.existsSync(path.join(PUBLIC_DIR, mapped))) {
      return `${BASE_URL}/${mapped}`;
    }
    const uc = USE_CASE_PAGES.find((p) => p.slug === slug);
    if (uc) {
      if (uc.shape === 'blob1') return `${BASE_URL}/blog/irregular-freehand-polygon-cutout.webp`;
      if (fs.existsSync(path.join(PUBLIC_DIR, `${uc.shape}.webp`))) {
        return `${BASE_URL}/${uc.shape}.webp`;
      }
    }
  } else if (norm.startsWith('/blog/') && norm.length > 6) {
    const slug = norm.slice('/blog/'.length);
    const post = POSTS.find((p) => p.slug === slug);
    if (post?.image) return `${BASE_URL}${post.image}`;
  }
  return `${BASE_URL}/og-image.png?v=3`;
}

const ORG_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Change Image Shape',
  url: BASE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${BASE_URL}/favicon-192x192.png`,
    width: 192,
    height: 192,
  },
  description: 'Local-first image editor for shape masking. 100% client-side, no uploads, complete privacy.',
  founder: {
    '@type': 'Person',
    name: 'Gobinda Adhikari',
    url: 'https://gobindaadhikari.com.np/',
    sameAs: [
      'https://github.com/gobinda3113',
      'https://www.linkedin.com/in/gobinda-adhikari-33bbb2213/',
    ],
  },
  contactPoint: {
    '@type': 'ContactPoint',
    url: `${BASE_URL}/contact/`,
    contactType: 'customer support',
    email: 'support@changeimageshape.com',
  },
  sameAs: [
    'https://github.com/gobinda3113',
    'https://gobindaadhikari.com.np/',
    'https://www.linkedin.com/in/gobinda-adhikari-33bbb2213/',
    'https://www.producthunt.com/@changeimageshape',
  ],
};

const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Change Image Shape',
  url: BASE_URL,
  description: 'Free online image shape editor. Crop photos into circles, hearts, stars, and custom shapes. 100% client-side, no uploads.',
};

const SPEAKABLE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Crop Picture Into Circle & Custom Shapes Free',
  speakable: {
    '@type': 'SpeakableSpecification',
    cssSelector: ['.hero-title', '.hero-sub', '.display-md'],
  },
  url: BASE_URL,
};

export function getSchemasForRoute(route: string): SchemaEntry[] {
  const norm = normalizeRoute(route);
  const meta = getRouteMeta(norm);
  const url = canonicalUrl(norm);
  const ogImg = getOgImage(norm);

  const entries: SchemaEntry[] = [
    { data: ORG_SCHEMA },
    { data: WEBSITE_SCHEMA },
  ];

  if (norm === '/') {
    entries.push({
      data: {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: meta.title,
        url,
        description: 'Transform photos with shape masks, real-time editing, and custom SVG support. 100% client-side.',
        applicationCategory: 'DesignApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        author: { '@type': 'Organization', name: 'Change Image Shape' },
        image: ogImg,
      },
    });
    entries.push({ data: SPEAKABLE_SCHEMA });
    entries.push({
      id: 'home-howto-schema',
      data: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'How to Crop a Picture into a Circle Free',
        description: 'Turn any photo into a circle cropped image in three simple steps. No software to download.',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Upload Your Photo',
            text: 'Click "Open Shape Editor" and select the picture you want to shape. Works with JPG, PNG, and WebP — up to 5 images at once.',
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Choose Your Shape',
            text: 'Select a circle image mask, heart, star, or any of 45+ shapes. Apply filter presets and effects for a unique look.',
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Download Your Circle Cropped Image',
            text: 'Adjust positioning, add effects, and export your photo into circle as a transparent PNG, WebP, JPEG, or SVG. All done in your browser.',
          },
        ],
      },
    });
    entries.push({
      id: 'home-faq-schema',
      data: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          { '@type': 'Question', name: 'How can I turn a picture into a circle without downloading software?', acceptedAnswer: { '@type': 'Answer', text: 'Our free online tool lets you fit any photo into a circle image mask directly in your browser. Perfect for social media profile pictures, round logos, or product thumbnails. Upload, select the circle shape, and download your circle cropped image as a transparent PNG.' } },
          { '@type': 'Question', name: 'Can I cut out a shape from an image for free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Use cases include creating stickers for messaging apps, designing icons for websites, making Cricut or vinyl cut files, or framing product photos for e-commerce. Choose from 45+ preset shapes.' } },
          { '@type': 'Question', name: 'What formats can I export my shape image to?', acceptedAnswer: { '@type': 'Answer', text: 'You can export your shape image as PNG (lossless with transparency), WebP (best compression), JPEG (smallest file), or SVG (vector mask). Set custom dimensions up to 4000 px.' } },
          { '@type': 'Question', name: 'Does this work on mobile?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, the editor is fully responsive on phones and tablets. Upload from your camera roll, crop a pic in circle, and share directly. Works in Chrome, Safari, Firefox, and Edge on any screen size.' } },
          { '@type': 'Question', name: 'Is my data safe when I upload images?', acceptedAnswer: { '@type': 'Answer', text: 'Your images never leave your device. All processing happens in your browser using the HTML5 Canvas API. No files are uploaded to any server, no copies are stored, and no third party ever sees your photos.' } },
          { '@type': 'Question', name: 'Can I use the exported images for commercial projects?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. You own your images and can use them for any purpose including personal projects, social media content, e-commerce product photos, print materials, or commercial branding.' } },
        ],
      },
    });
    return entries;
  }

  if (norm.startsWith('/blog/') && norm.length > 6) {
    const slug = norm.slice('/blog/'.length);
    const post = POSTS.find((p) => p.slug === slug);
    entries.push({
      id: 'blogpost-schema',
      data: {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post?.title || meta.title,
        description: post?.desc || meta.desc,
        datePublished: post?.date,
        dateModified: post?.date,
        url,
        author: {
          '@type': 'Person',
          name: 'Gobinda Adhikari',
          url: `${BASE_URL}/about/`,
          sameAs: [
            'https://github.com/gobinda3113',
            'https://gobindaadhikari.com.np/',
            'https://www.linkedin.com/in/gobinda-adhikari-33bbb2213/',
          ],
        },
        publisher: {
          '@type': 'Organization',
          name: 'Change Image Shape',
          url: BASE_URL,
          logo: { '@type': 'ImageObject', url: `${BASE_URL}/favicon-192x192.png` },
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        image: ogImg,
        inLanguage: 'en-US',
      },
    });
    entries.push({
      id: 'blogpost-breadcrumb-schema',
      data: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE_URL}/blog/` },
          { '@type': 'ListItem', position: 3, name: post?.title || meta.title, item: url },
        ],
      },
    });
    return entries;
  }

  if (norm === '/tools/compress') {
    entries.push({
      id: 'compress-tool-schema',
      data: {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Image Compressor — Change Image Shape',
        url,
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        description: meta.desc,
      },
    });
    entries.push({
      id: 'compress-tool-schema-breadcrumb',
      data: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Tools', item: `${BASE_URL}/tools/` },
          { '@type': 'ListItem', position: 3, name: 'Compress Image', item: url },
        ],
      },
    });
    return entries;
  }

  if (norm === '/tools/resize') {
    entries.push({
      id: 'resize-tool-schema',
      data: {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Image Resizer — Change Image Shape',
        url,
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        description: meta.desc,
      },
    });
    entries.push({
      id: 'resize-tool-schema-breadcrumb',
      data: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Tools', item: `${BASE_URL}/tools/` },
          { '@type': 'ListItem', position: 3, name: 'Resize Image', item: url },
        ],
      },
    });
    return entries;
  }

  if (norm.startsWith('/tools/') && norm !== '/tools/compress' && norm !== '/tools/resize') {
    const slug = norm.slice('/tools/'.length);
    const page = USE_CASE_PAGES.find((p) => p.slug === slug);
    entries.push({
      id: `usecase-schema-${slug}`,
      data: {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: meta.title,
        url,
        description: meta.desc,
        applicationCategory: 'DesignApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        author: { '@type': 'Organization', name: 'Change Image Shape' },
        image: ogImg,
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Tools', item: `${BASE_URL}/tools/` },
            { '@type': 'ListItem', position: 3, name: page?.h1 || meta.title, item: url },
          ],
        },
      },
    });
    if (page && page.faq.length > 0) {
      entries.push({
        id: `usecase-faq-schema-${slug}`,
        data: {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: page.faq.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
      });
    }
    return entries;
  }

  if (norm === '/shapes') {
    entries.push({
      id: 'shapes-index-schema',
      data: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Image Shape Select — Browse All Shape Masks',
        description: meta.desc,
        image: ogImg,
        url,
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Shapes', item: url },
          ],
        },
      },
    });
    return entries;
  }

  if (norm.startsWith('/shapes/') && norm.length > 8) {
    const slug = norm.slice('/shapes/'.length);
    const label = slug
      .split('-')
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join(' ');
    entries.push({
      id: `${slug}-shape-schema`,
      data: {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: meta.title,
        url,
        description: meta.desc,
        applicationCategory: 'DesignApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        author: { '@type': 'Organization', name: 'Change Image Shape' },
        image: ogImg,
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Shapes', item: `${BASE_URL}/shapes/` },
            { '@type': 'ListItem', position: 3, name: label, item: url },
          ],
        },
      },
    });
    const shapeFaqs = SHAPE_FAQS[slug] || [];
    if (shapeFaqs.length > 0) {
      entries.push({
        id: `${slug}-faq-schema`,
        data: {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: shapeFaqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
      });
    }
    return entries;
  }

  if (norm === '/learn') {
    entries.push({
      id: 'howto-schema',
      data: {
        '@context': 'https://schema.org',
        '@graph': TUTORIALS.map((t) => ({
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: t.title,
          description: t.desc,
          tool: { '@type': 'HowToTool', name: 'Change Image Shape' },
          step: (t.content || []).map((s, i) => ({
            '@type': 'HowToStep',
            position: i + 1,
            name: s.heading,
            text: s.text,
          })),
        })),
      },
    });
    return entries;
  }

  if (norm.startsWith('/learn/') && norm.length > 7) {
    const slug = norm.slice('/learn/'.length);
    const tutorial = TUTORIAL_SLUGS[slug];
    const articleTitle = tutorial?.title || meta.title.split('—')[0].trim();
    entries.push({
      id: 'tutorial-schema',
      data: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: articleTitle,
        description: tutorial?.desc || meta.desc,
        image: ogImg,
        proficiencyLevel: tutorial?.level,
        timeRequired: tutorial?.time,
        author: {
          '@type': 'Person',
          name: 'Gobinda Adhikari',
          url: `${BASE_URL}/about/`,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Change Image Shape',
          url: BASE_URL,
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Learn', item: `${BASE_URL}/learn/` },
            { '@type': 'ListItem', position: 3, name: articleTitle, item: url },
          ],
        },
      },
    });
    return entries;
  }

  if (norm === '/faq') {
    entries.push({
      id: 'faq-schema',
      data: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    });
    entries.push({
      id: 'faq-breadcrumb-schema',
      data: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'FAQ', item: url },
        ],
      },
    });
    return entries;
  }

  if (norm === '/about') {
    entries.push({
      id: 'about-schema',
      data: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'AboutPage',
            name: 'About — Change Image Shape',
            description: 'Local-first image editor for shape masking. 100% client-side, no uploads, complete privacy. Built by Gobinda Adhikari.',
            image: ogImg,
            mainEntity: {
              '@type': 'SoftwareApplication',
              name: 'Change Image Shape',
              url: BASE_URL,
              applicationCategory: 'DesignApplication',
              author: {
                '@type': 'Person',
                name: 'Gobinda Adhikari',
                url: `${BASE_URL}/about/`,
                sameAs: [
                  'https://github.com/gobinda3113',
                  'https://gobindaadhikari.com.np/',
                  'https://www.linkedin.com/in/gobinda-adhikari-33bbb2213/',
                ],
              },
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'About Us', item: url },
            ],
          },
        ],
      },
    });
    return entries;
  }

  if (norm === '/extension') {
    entries.push({
      id: 'extension-schema',
      data: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            name: 'Chrome Extension — Change Image Shape',
            description: meta.desc,
            url,
            mainEntity: {
              '@type': 'SoftwareApplication',
              name: 'Image Shape Editor Chrome Extension',
              operatingSystem: 'Chrome',
              applicationCategory: 'MultimediaApplication',
              browserRequirements: 'Requires Chrome 88 or later',
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Chrome Extension', item: url },
            ],
          },
        ],
      },
    });
    return entries;
  }

  if (norm === '/privacy') {
    entries.push({
      id: 'privacy-bc-schema',
      data: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: url },
        ],
      },
    });
    return entries;
  }

  if (norm === '/terms') {
    entries.push({
      id: 'terms-bc-schema',
      data: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Terms of Service', item: url },
        ],
      },
    });
    return entries;
  }

  entries.push({
    data: {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: meta.title,
      url,
      description: meta.desc,
      applicationCategory: 'DesignApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      author: { '@type': 'Organization', name: 'Change Image Shape' },
      image: ogImg,
    },
  });

  return entries;
}
