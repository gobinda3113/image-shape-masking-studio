import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate: (r: string) => void; }

const FAQS = [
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
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
  useEffect(() => {
    document.title = 'Square Image Crop: Free Square Photo Cropper';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Crop images to square format with this free online tool. Square photo cropper for Instagram, Etsy, and Amazon product images. Private browser-based processing.');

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
            "https://www.linkedin.com/in/gobinda-adhikari-1896b2247/"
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
            <a href="/shapes" onClick={(e) => nav(e, '/shapes')} style={{ color: 'var(--color-text-muted)' }}>Shapes</a>
            {' / '}
            <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>Square Crop</span>
          </nav>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Shape</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Square Image Crop: Free Square Photo Cropper</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Crop images to square format using this free online tool. Use for product listings,
            profile photos, or social media posts. Set exact pixel dimensions for Instagram, Etsy, LinkedIn, and Amazon.
          </p>

          <div className="meta" style={{ marginBottom: 28, fontSize: 13, color: 'var(--color-text-subtle)' }}>
            Updated July 2026 · By <a href="/about" style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>Gobinda Adhikari</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-accent)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src="/square-small.webp" srcSet="/square-small.webp 300w, /square.webp 2048w" sizes="140px" width="140" height="140" alt="Crop image into a square shape - free online tool" style={{ objectFit: 'contain' }} />
            </div>
            <div>
              <a href="/editor?shape=square" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor?shape=square')}>
                Crop to Square <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Square Crop Tool: How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
             <li><strong>Upload your image</strong>. Drag & drop any rectangular or square photo onto the canvas.</li>
             <li><strong>Frame within the square</strong>. Drag to reposition, use the scale slider to zoom, and add a solid or gradient background fill for rectangular images that don't naturally fill the 1:1 bounds.</li>
             <li><strong>Set exact dimensions and export</strong>. Choose platform presets: 1080×1080 for Instagram, 1000×1000 for Etsy, 400×400 for profile pictures. Download as JPEG, PNG, or WebP.</li>
           </ol>

          <h2>Use Cases for Square Images</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Product Photos</strong> — consistent square shots for Etsy, eBay, and Amazon</li>
            <li><strong>Profile Pictures</strong> — square avatars for LinkedIn, Facebook, and Slack</li>
            <li><strong>Social Media Posts</strong> — Instagram feed posts and carousels</li>
            <li><strong>Thumbnails</strong> — square YouTube video thumbnails</li>
          </ul>

          <h2>Tips for Perfect Square Crops: Square Fit Picture Online</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Square images are the standard format for social media and e-commerce. When you crop a square
            image, keep your product centered at 70–80% scale for consistent listing thumbnails.
            For LinkedIn and Facebook profile pictures, position your face in the center
            with some headroom above. Instagram feed posts perform best at 1080×1080 px when the main subject
            fills the frame. To square fit picture online, use the Scale slider and add a matching background
            for rectangular source images. The square crop also works well for YouTube video thumbnails.
            For a dedicated step-by-step guide, see our{' '}
            <a href="/tools/crop-into-square">crop into square tool</a>.
          </p>

          <h2>Square Shape Variations</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Beyond the standard square, the editor offers related variations. The <strong>Rounded Square</strong>
            softens the corners for a polished, modern look that works well for app icons and social media
            avatars. The <strong>Squircle</strong> blends square and circle aesthetics with continuously
            curved edges — popular for iOS-style app icons and modern UI elements. Each variation keeps the
            balanced 1:1 aspect ratio of a square but with a different visual personality.
          </p>

          <h2>Recommended Sizes for Different Platforms</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Each platform has specific square image requirements. Instagram feed posts display at
            1080×1080 px. Etsy listing photos need at least 1000×1000 px for zoom capability. Amazon
            product images require 1000×1000 px minimum for the zoom feature. eBay listing photos work
            well at 1600×1600 px. For Slack and Microsoft Teams avatars, 512×512 px is sufficient. The
            editor's custom dimension controls let you set any size up to 4000 px for perfect platform
            compliance.
          </p>

          <h2>Best Export Formats for Square Images</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            <strong>JPEG</strong> is the most practical format for square social media posts — small file size
            with good quality at 80% compression. <strong>PNG</strong> is better when you need a transparent
            background or maximum quality for product photos. <strong>WebP</strong> offers the best balance
            of quality and file size for web use. For e-commerce listings where image quality directly impacts
            sales, export as JPEG at maximum resolution and 90%+ quality.
          </p>

          <p style={{ marginBottom: 32 }}>
            For a dedicated step-by-step workflow, see the{' '}
            <a href="/tools/crop-image-square-instagram">square crop guide for Instagram</a> or the{' '}
            <a href="/tools/etsy-product-photo-tips">Etsy product photo guide</a>.
          </p>

          <h2>Features</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Platform presets: 1080×1080 for Instagram, 1000×1000 for Etsy, 400×400 for profile pictures</li>
            <li>Background fill options for rectangular source images that don't fill the 1:1 bounds</li>
            <li>Consistent square format across all product listings builds a professional storefront look</li>
            <li>JPEG at 90%+ quality for e-commerce listing photos where image quality drives sales</li>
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

          <ShapeLinks exclude="/shapes/square" />
        </div>
      </section>
    </main>
  );
}
