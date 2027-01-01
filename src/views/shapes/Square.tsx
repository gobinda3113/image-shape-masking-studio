import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import { navigateTo } from '../../nav';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate?: (r: string) => void; }

export const FAQS = [
  {
    "q": "What size should I use for Instagram square posts?",
    "a": "Instagram feed posts display at 1080×1080 px. Export at this resolution for the best quality on all devices. The editor has this as a preset option in the export panel."
  },
  {
    "q": "Can I crop a rectangular photo into a square without cropping content?",
    "a": "Use the Scale slider to zoom out until your content fits, then add a background color or gradient to fill the empty areas. This is called a square fit picture — the editor handles it with the background fill option."
  },
  {
    "q": "What's the best format for Etsy square product photos?",
    "a": "Etsy listing photos need at least 1000×1000 px for the zoom feature. JPEG at 90% quality gives good results with manageable file sizes. Use consistent square crops across all listings for a professional storefront."
  },
  {
    "q": "Can I add a white border to my square image?",
    "a": "Yes. The editor's border effect adds a configurable-width border in any color. A thin white border around square images creates a classic Polaroid-style look. Dark borders work well for brand identity graphics."
  },
  {
    "q": "What's the best square size for product listings?",
    "a": "Most e-commerce platforms recommend 2000×2000 px square images. Etsy, Amazon, and Shopify all support this resolution for zoom features. Export as JPEG at 90% quality for fast loading without visible compression artifacts."
  },
  {
    "q": "Can I add rounded corners to a square crop?",
    "a": "Yes. The editor includes a rounded square mask that softens the corners of your square crop. Adjust the corner radius to your preference. For iOS-style app icons, use the dedicated Rounded Square shape preset which applies a 20% corner radius."
  }
];

export function SquareShapePage({ onNavigate }: Props) {
  const go = onNavigate ?? navigateTo;
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); go(r); };
  useEffect(() => {
    document.title = 'Square Image Cropper — Free 1:1 Square Photo Crop Tool';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Free 1:1 square image cropper for Instagram, Etsy, and Amazon listings. Crop tight squares or add color/gradient padding with 100% browser privacy.');

    const existing = document.getElementById('square-shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'square-shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Change Image Shape to Square",
        "description": "Free online tool to crop images into perfect squares",
        "image": "https://changeimageshape.com/og-image.webp?v=3",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Square Cropper", "item": "https://changeimageshape.com/shapes/square" }
        ]}
      });
      document.head.appendChild(script);
    }
      // Author schema
      const authorId = 'square-author-schema';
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
            "https://www.linkedin.com/in/gobinda-adhikari-33bbb2213/"
          ]
        });
        document.head.appendChild(aScript);
      }
    // FAQ schema
    const faqId = 'square-faq-schema';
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
            <a href="/shapes/" onClick={(e) => nav(e, '/shapes/')} style={{ color: 'var(--color-text-muted)' }}>Shapes</a>
            {' / '}
            <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>Square Crop</span>
          </nav>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Shape</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Square Image Cropper — Free 1:1 Photo Crop Tool</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Crop images to square format using this free online tool. Use for product listings,
            profile photos, or social media posts. Set exact pixel dimensions for Instagram, Etsy, LinkedIn, and Amazon.
          </p>

          <div className="meta" style={{ marginBottom: 28, fontSize: 13, color: 'var(--color-text-subtle)' }}>
            Updated October 2026 · By <a href="/about/" style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>Gobinda Adhikari</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-accent)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src="/square-small.webp" srcSet="/square-small.webp 300w, /square.webp 2048w" sizes="140px" width="140" height="140" alt="Crop image into a square shape - free online tool" style={{ objectFit: 'contain' }} />
            </div>
            <div>
              <a href="/editor/#shape=square" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor/#shape=square')}>
                Crop to Square <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>1:1 Square Crop Studio: How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
             <li><strong>Upload your source photography</strong>. Drag &amp; drop rectangular camera captures, product catalog files, or social posts.</li>
             <li><strong>Enforce mathematical 1:1 symmetry</strong>. Pan to center the primary subject, use the scale slider to eliminate dead borders, or toggle background fills.</li>
             <li><strong>Export at marketplace specifications</strong>. Download directly at 1600×1600 px for Amazon zoom or 1080×1080 px for Instagram feeds.</li>
           </ol>

          <h2>Why the 1:1 Square Is the Universal Metric of Commerce &amp; Social Feeds</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            The 1:1 equilateral square is the most visually balanced container in geometry. Because it possesses zero
            horizontal or vertical bias, square framing creates an orderly, clean aesthetic that allows products and
            subjects to be evaluated on their own merits. Major marketplaces (Amazon, Etsy, Shopify, Google Shopping)
            enforce square product framing because it tiles with uniform consistency across mobile screens and desktop
            grids, eliminating jagged uneven product catalog lists.
          </p>

          <h2>Mandatory Commercial &amp; Social Channels for Square Imagery</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Amazon &amp; E-Commerce Product Listings</strong> — Minimum 1000×1000 px (ideally 1600×1600 px) to trigger high-resolution cursor hover zoom</li>
            <li><strong>Instagram Feed Posts &amp; Carousels</strong> — Standard 1080×1080 px format for flawless grid profile curation</li>
            <li><strong>Podcast &amp; Album Cover Artwork</strong> — Apple Podcasts and Spotify require strictly square 3000×3000 px master graphics</li>
            <li><strong>QR Codes &amp; Scannable Barcode Badges</strong> — High-contrast 1:1 visual matrix containers for product packaging</li>
          </ul>

          <h2>E-Commerce Product Framing Tactics</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            For maximum conversion in online stores, your product should occupy between 75% and 85% of the total
            square frame. Leave uniform 10–12% neutral or pure white padding around all four sides. Center the product
            both vertically and horizontally so thumbnail grids look uniform and catalog-ready. If starting from wide
            rectangular shots, use the Scale slider to zoom in or add a matching pure white (#FFFFFF) background fill.
          </p>

          <p style={{ marginBottom: 32 }}>
            Crop into square with preset templates:{' '}
            <a href="/tools/crop-image-square-instagram/">square crop guide for Instagram</a>,{' '}
            <a href="/tools/etsy-listing-image-size/">Etsy listing image size tool</a>, or compare tight vs. padded framing in our{' '}
            <a href="/blog/square-image-cropper-without-cutting-edges/">1:1 square framing guide</a>.
          </p>

          <h2>Optimal Export Formats for Square Commerce Media</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            For massive e-commerce product catalogs where fast CDN loading is critical, <strong>JPEG</strong> encoded
            at 85–90% quality provides the optimal compromise between featherweight kilobyte size and crisp product
            detail. For brand logos, icon graphics, and apparel cutouts requiring transparent backdrops, export in
            <strong>PNG</strong> or <strong>WebP</strong> format.
          </p>

          <h2>Key Square Cropping Features</h2>
          <ul style={{ lineHeight: 1.8, marginBottom: 32 }}>
            <li>Strict 1:1 aspect constraint: Enforces mathematically equal width and height dimensions</li>
            <li>Lossless e-commerce zoom ready: Export up to 4000×4000 px for ultra-sharp catalog magnification</li>
            <li>Background color filling: Instantly pad rectangular photos with solid white, black, or custom tints</li>
            <li>Zero server transmission: Private product launches and unreleased catalog photos stay 100% confidential</li>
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
                Built by <a href="/about/" style={{ color: 'var(--color-text)', fontWeight: 600 }}>Gobinda Adhikari</a>. Fullstack developer, privacy advocate. <a href="/about/" style={{ color: 'var(--color-accent)' }}>Learn more →</a>
              </p>
            </div>
          </div>

          <ShapeLinks exclude="/shapes/square" />
        </div>
      </section>
    </main>
  );
}
