import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate: (r: string) => void; }

export function RectangleShapePage({ onNavigate }: Props) {
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
  useEffect(() => {
    document.title = 'Crop Image to Rectangle — Free Rectangle Cropper Online | Change Image Shape';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Crop image to rectangle online free — use this rectangle cropper to cut photos into landscape rectangles for banners, product photos, and social media headers. No signup, 100% private.');

    const existing = document.getElementById('rectangle-shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'rectangle-shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Crop Image to Rectangle",
        "description": "Free online tool to crop images into horizontal rectangles",
        "image": "https://changeimageshape.com/og-image.png?v=3",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Rectangle Cropper", "item": "https://changeimageshape.com/shapes/rectangle" }
        ]}
      });
      document.head.appendChild(script);
    }
    // FAQ schema
    const faqId = 'rectangle-faq-schema';
    if (!document.getElementById(faqId)) {
      const fScript = document.createElement('script');
      fScript.id = faqId;
      fScript.type = 'application/ld+json';
      fScript.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          { "@type": "Question", "name": "What's the best rectangle aspect ratio for social media?", "acceptedAnswer": { "@type": "Answer", "text": "16:9 is the most versatile — it works for YouTube thumbnails, Facebook cover photos, Twitter headers, and blog featured images. The editor includes 16:9, 4:3, and 3:2 as preset options." } },
          { "@type": "Question", "name": "Can I crop a portrait photo into a landscape rectangle?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Upload any photo and use the Scale and Position controls to choose which part of the image fills the rectangle frame. Add a background color or gradient for portrait source images that don't fill the 16:9 width naturally." } },
          { "@type": "Question", "name": "What size should I use for a YouTube banner?", "acceptedAnswer": { "@type": "Answer", "text": "YouTube channel art requires 2560×1440 px. The safe area where text and logos won't be cropped is 1546×423 px centered. Export at the full resolution and let YouTube handle the responsive scaling." } },
          { "@type": "Question", "name": "Is there a recommended resolution for print rectangles?", "acceptedAnswer": { "@type": "Answer", "text": "For print, export at 300 DPI. A 6×4 inch print needs 1800×1200 px. The editor supports custom dimensions up to 4000 px, which covers most standard print sizes." } },
        ]
      });
      document.head.appendChild(fScript);
    }
  }, []);

  return (
    <main>
      <section className="page-section">
        <div className="container">
          <div className="eyebrow" style={{ marginBottom: 12 }}>Shape</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Crop Image to Rectangle — Free Rectangle Cropper Online</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Crop image to rectangle online free. Use this rectangle cropper to cut photos into
            landscape rectangles for product banners, social media headers, and print layouts.
            No signup, no uploads, 100% private.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 140, background: 'var(--color-accent)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src="/rectangle.webp" alt="Crop image into a rectangle shape - free online tool" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <div>
              <a href="/editor?shape=rectangle" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor?shape=rectangle')}>
                Crop to Rectangle <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Rectangle Crop Tool — How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
             <li><strong>Upload your image</strong> — drag & drop or click to browse; JPG, PNG, WebP, and GIF all supported</li>
             <li><strong>Frame within the rectangle</strong> — drag to reposition, use the scale slider to zoom, and rotate for alignment — the preview updates live</li>
             <li><strong>Set dimensions and export</strong> — choose from preset aspect ratios (16:9, 4:3, 3:2) or set custom dimensions; download as PNG, WebP, or JPEG</li>
           </ol>

          <h2>Use Cases for Rectangle Images</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Product Banners</strong> — landscape product shots for Amazon and eBay listings</li>
            <li><strong>Social Media Headers</strong> — Facebook cover photos, YouTube banners, and Twitter headers</li>
            <li><strong>Blog Images</strong> — featured images and in-article graphics at standard aspect ratios</li>
            <li><strong>Print Layouts</strong> — flyers, brochures, and presentation slides</li>
          </ul>

          <h2>Tips for Perfect Rectangle Crops</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Match the aspect ratio to where the image will display. Facebook cover photos use
            16:9 (820×312 px display, 851×315 px upload). YouTube banners use 16:9 at 2560×1440 px.
            Blog featured images work at 1200×630 px (1.91:1 ratio). For product photos, keep a
            consistent aspect ratio across listings — 4:3 or 16:9 work for most e-commerce
            platforms. Center your subject and leave breathing room on the edges since some
            platforms crop the edges on mobile views. For print, match the rectangle crop to
            your document dimensions at 300 DPI for sharp results.
          </p>

          <h2>Rectangle Aspect Ratios for Different Platforms</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Facebook cover photos display at 820×312 px on desktop (upload at 851×315 px). YouTube
            channel art requires 2560×1440 px with a safe area of 1546×423 px. Twitter header photos
            use 1500×500 px. LinkedIn banner images display at 1584×396 px. Etsy and Amazon listing
            photos use a 4:5 aspect ratio for better mobile visibility. For presentation slides,
            standard 16:9 (1920×1080 px) matches most projector and display formats. Blog featured
            images at 1200×630 px display properly across social share previews and search result
            cards. The editor's custom dimension controls let you set any size up to 4000 px.
          </p>

          <h2>Best Export Formats for Rectangle Images</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            <strong>JPEG</strong> is the best choice for social media headers and banners — small file
            size with good quality at 80–90% compression. <strong>PNG</strong> is better for product photos
            where you need maximum quality or transparency. <strong>WebP</strong> offers the best balance
            of quality and file size for web use. For print materials, always export as PNG or high-quality
            JPEG at the target print resolution (typically 300 DPI).
          </p>

          <p style={{ marginBottom: 32 }}>
            See the <a href="/tools/crop-image-rectangle">rectangle crop guide</a> for a
            step-by-step walkthrough, or check the{' '}
            <a href="/tools/facebook-cover-photo-size">Facebook cover photo size guide</a>{' '}
            and <a href="/tools/youtube-banner-size">YouTube banner dimensions</a>.
          </p>

          <h2>Features</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Preset aspect ratios: 16:9 for YouTube and Facebook, 4:3 for print, 3:2 for photography</li>
            <li>Facebook covers at 851×315 px, YouTube banners at 2560×1440 px, blog images at 1200×630 px</li>
            <li>Custom dimensions up to 4000 px for print layouts like flyers and brochures</li>
            <li>JPEG at 80-90% compression for social media, PNG for print-quality output</li>
            <li>100% free, no signups, all processing stays in your browser</li>
          </ul>

          <ShapeLinks exclude="/shapes/rectangle" />
        </div>
      </section>
    </main>
  );
}
