import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate: (r: string) => void; }

const FAQS = [
  {
    "q": "What aspect ratio should I use for Instagram Stories with a vertical rectangle?",
    "a": "Instagram Stories use a 9:16 aspect ratio (1080×1920 px). This fills the entire phone screen without black bars. The editor has this as a preset option."
  },
  {
    "q": "Can I crop a horizontal photo into a vertical rectangle?",
    "a": "Yes. Upload any photo and the vertical rectangle mask clips your image. Use the Scale and Position controls to choose which part of the image shows. For horizontal source images, you may want to add a background color or gradient to fill the empty areas."
  },
  {
    "q": "What size should I use for fashion product photos?",
    "a": "Fashion product photos on Etsy and Shopify typically use 4:5 aspect ratio (1000×1250 px or 2000×2500 px). This vertical format shows full outfits naturally and performs well on mobile shopping apps."
  },
  {
    "q": "Does the vertical rectangle crop work for TikTok thumbnails?",
    "a": "Yes. TikTok video covers use a 9:16 portrait format. Export at 1080×1920 px for the best quality on all devices. The vertical rectangle mask keeps your subject centered."
  },
  {
    "q": "What's the best export format for vertical rectangle images?",
    "a": "PNG with transparency works well for mobile banners and app splash screens. JPEG at high quality is best for Instagram Stories and TikTok covers where file size matters. WebP offers the best compression for web-based portrait displays."
  },
  {
    "q": "What orientation works best for vertical rectangle photos?",
    "a": "Portrait-oriented source photos fit the vertical rectangle naturally. Full-body shots, fashion product photos, and mobile photography work best. For best results, match the subject orientation to the vertical frame so there is minimal empty space at the top and bottom."
  }
];

export function VerticalRectangleShapePage({ onNavigate }: Props) {
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
  useEffect(() => {
    document.title = 'Vertical Rectangle Crop: Crop Photos into Tall Rectangles';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Crop photos into vertical rectangles with this free online tool. Use for portrait product shots, mobile banners, and Instagram stories. Private browser-based processing.');

    const existing = document.getElementById('vertical-rectangle-shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'vertical-rectangle-shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Crop Image to Vertical Rectangle",
        "description": "Free online tool to crop images into tall vertical rectangles",
        "image": "https://changeimageshape.com/og-image.webp?v=3",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Vertical Rectangle Cropper", "item": "https://changeimageshape.com/shapes/vertical-rectangle" }
        ]}
      });
      document.head.appendChild(script);
    }
      // Author schema
      const authorId = 'vertical-rectangle-author-schema';
      if (!document.getElementById(authorId)) {
        const aScript = document.createElement('script');
        aScript.id = authorId;
        aScript.type = 'application/ld+json';
        aScript.textContent = JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          "name": "Gobinda Adhikari",
          "url": "https://changeimageshape.com/about",
          "sameAs": [
            "https://github.com/gobinda3113",
            "https://gobindaadhikari.com.np/",
            "https://www.linkedin.com/in/gobinda-adhikari-1896b2247/"
          ]
        });
        document.head.appendChild(aScript);
      }
    // FAQ schema
    const faqId = 'vertical-rectangle-faq-schema';
    if (!document.getElementById(faqId)) {
      const fScript = document.createElement('script');
      fScript.id = faqId;
      fScript.type = 'application/ld+json';
      fScript.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": FAQS.map(f => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a }
        }))
      });
      document.head.appendChild(fScript);
    }
  }, []);

  return (
    <main>
      <section className="page-section">
        <div className="container">
          <nav aria-label="Breadcrumb" style={{ fontSize: 13, marginBottom: 20, color: 'var(--color-text-muted)' }}>
            <a href="/" onClick={(e) => nav(e, '/')} style={{ color: 'var(--color-text-muted)' }}>Home</a>
            {' / '}
            <a href="/shapes" onClick={(e) => nav(e, '/shapes')} style={{ color: 'var(--color-text-muted)' }}>Shapes</a>
            {' / '}
            <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>Vertical Rectangle Crop</span>
          </nav>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Shape</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Vertical Rectangle Crop: Crop Photos into Tall Rectangles</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Crop photos into vertical rectangles. Use this tool for portrait product shots, mobile
            banners, Instagram stories, and full-length portraits. All processing stays on your device.
          </p>

          <div className="meta" style={{ marginBottom: 28, fontSize: 13, color: 'var(--color-text-subtle)' }}>
            Updated July 2026 · By <a href="/about" style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>Gobinda Adhikari</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 140, height: 200, background: 'var(--color-accent)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src="/vertical-rectangle-small.webp" srcSet="/vertical-rectangle-small.webp 300w, /vertical-rectangle.webp 2048w" sizes="140px" width="140" height="200" alt="Crop image into a vertical rectangle shape - free online tool" style={{ objectFit: 'contain' }} />
            </div>
            <div>
              <a href="/editor?shape=vertical-rectangle" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor?shape=vertical-rectangle')}>
                Crop to Vertical Rectangle <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Vertical Rectangle Crop Tool: How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
             <li><strong>Upload your image</strong>. Drag & drop or click to browse. Portrait-oriented photos work best.</li>
             <li><strong>Frame within the tall rectangle</strong>. Drag to position your subject, use the scale slider to zoom, and rotate for alignment.</li>
             <li><strong>Set dimensions and export</strong>. Choose from preset aspect ratios (9:16, 4:5, 3:4) or set custom dimensions. Download as PNG, WebP, or JPEG.</li>
           </ol>

          <h2>Use Cases for Vertical Rectangle Images</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Portrait Photos</strong> — full-length and three-quarter portrait crops</li>
            <li><strong>Mobile Banners</strong> — vertical ad formats and app store screenshots</li>
            <li><strong>Instagram Stories</strong> — 9:16 full-screen story content</li>
            <li><strong>Product Listings</strong> — tall product photos for fashion and apparel</li>
          </ul>

          <h2>Tips for Vertical Rectangle Crops</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Vertical rectangles work best for portrait-oriented content. Instagram Stories use
            9:16 (1080×1920 px). Fashion product photos typically use 4:5 (1000×1250 px) on
            platforms like Etsy and Shopify. For mobile app store screenshots, use 6.5-inch
            display proportions (1242×2688 px for iOS, 1080×2340 px for Android). Center your
            subject vertically and leave breathing room at the top and bottom since some
            platforms overlay text or buttons over the image. For apparel photography, frame
            the model from head to toe with minimal cropping at the ankles and crown.
          </p>

          <h2>Vertical vs Horizontal Rectangle: When to Use Each</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Use a vertical rectangle for mobile-first content: Instagram Stories, TikTok
            covers, portrait photography, and mobile ad units. Use a horizontal rectangle
            for desktop content: YouTube thumbnails, blog featured images, and Facebook
            cover photos. Both are available in the editor with preset aspect ratios.
            For e-commerce, vertical product photos work better on mobile — shoppers scroll
            vertically and a tall image fills more of the screen. App store
            screenshots also use vertical rectangles because they preview better on
            phone screens during search.
          </p>

          <h2>Best Export Formats for Vertical Rectangle Images</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            <strong>JPEG</strong> works well for Instagram Stories and social media — good quality
            at small file sizes. <strong>PNG</strong> is better for product photos where you need
            maximum quality and sharpness. <strong>WebP</strong> balances quality and file size for
            mobile web use. For print, export at 300 DPI at your target output dimensions.
          </p>

          <p style={{ marginBottom: 32 }}>
            See the <a href="/tools/crop-image-vertical-rectangle">vertical rectangle crop guide</a>{' '}
            for a step-by-step walkthrough, or check the{' '}
            <a href="/tools/instagram-story-size">Instagram story size guide</a>{' '}
            and <a href="/tools/mobile-ad-dimensions">mobile ad dimensions</a>.
          </p>

          <h2>Features</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Mobile-first formats: 9:16 for Instagram Stories and TikTok, 4:5 for fashion, 3:4 for portraits</li>
            <li>Instagram Stories at 1080×1920 px, fashion product photos at 1000×1250 px for Etsy and Shopify</li>
            <li>Center subjects vertically with breathing room at top and bottom for platform overlays</li>
            <li>JPEG for social media posts, PNG for product photo quality where detail matters</li>
            <li>100% free, no signups, all processing stays in your browser</li>
          </ul>

                    <h2>Frequently Asked Questions</h2>
          <div className="faq-list" style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 32 }}>
            {FAQS.map((faq, i) => (
              <div key={i} style={{ padding: '18px 22px', background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 10 }}>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{faq.q}</h3>
                <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>{faq.a}</p>
              </div>
            ))}
          </div>

<div className="author-card" style={{ marginTop: 48, padding: '24px 28px', background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 12, display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--color-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 18, fontWeight: 700, flexShrink: 0 }}>GA</div>
            <div style={{ flex: 1, minWidth: 180 }}>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: 'var(--color-text-muted)' }}>
                Built by <a href="/about" style={{ color: 'var(--color-text)', fontWeight: 600 }}>Gobinda Adhikari</a>. Fullstack developer, privacy advocate. <a href="/about" style={{ color: 'var(--color-accent)' }}>Learn more →</a>
              </p>
            </div>
          </div>

          <ShapeLinks exclude="/shapes/vertical-rectangle" />
        </div>
      </section>
    </main>
  );
}
