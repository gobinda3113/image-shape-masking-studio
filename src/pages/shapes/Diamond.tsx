import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate: (r: string) => void; }

const SHAPE_PATH = 'M50,5 L95,50 L50,95 L5,50 Z';

const FAQS = [
  {
    "q": "What kind of photos work best with a diamond crop?",
    "a": "Portraits with centered subjects work best since the diamond is narrow at the top and bottom points. Square source images fit naturally inside the diamond. Jewelry and luxury product photos pair well with the diamond shape."
  },
  {
    "q": "What border color complements diamond-shaped images?",
    "a": "Gold and silver borders give diamond-shaped images a premium, gem-like finish. A thin metallic border (2-4 px) combined with a subtle drop shadow creates a polished presentation that works well for jewelry branding and wedding content."
  },
  {
    "q": "Can I create different diamond variations?",
    "a": "Yes. Beyond the classic diamond (rotated square), the editor offers Rhombus, Kite, and Parallelogram variations in the Geometric category. Each creates a slightly different diamond-like shape with unique proportions."
  },
  {
    "q": "What's the best export format for diamond images?",
    "a": "PNG with transparency is essential — the diamond needs to float cleanly without visible bounding boxes. For luxury branding and wedding content, export at the highest available resolution for print-ready quality."
  },
  {
    "q": "Can I use diamond crops for social media profile pictures?",
    "a": "Yes. A diamond crop makes your profile stand out from standard circles and squares. Export at 400×400 px for LinkedIn and Twitter, or 1080×1080 px for Instagram. Use a thin gold border for a premium look on luxury brand profiles."
  },
  {
    "q": "What type of photos look best in a diamond crop?",
    "a": "Portraits with centered subjects work best since the diamond is narrow at the top and bottom. Jewelry and luxury product photos pair naturally with the diamond shape. Square source images fill the diamond without awkward cropping at the points."
  }
];

export function DiamondShapePage({ onNavigate }: Props) {
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
  useEffect(() => {
    document.title = 'Diamond Shape Image: Free Diamond Photo Cropper';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Crop photos into diamond shapes with this free online tool. Create diamond-shaped profile pictures, logos, and elegant designs. Private browser-based processing.');

    const existing = document.getElementById('diamond-shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'diamond-shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Diamond Image Cropper",
        "description": "Free tool to crop images into diamond shapes",
        "image": "https://changeimageshape.com/og-image.webp?v=3",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Diamond Cropper", "item": "https://changeimageshape.com/shapes/diamond" }
        ]}
      });
      document.head.appendChild(script);
    }
      // Author schema
      const authorId = 'diamond-author-schema';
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
    const faqId = 'diamond-faq-schema';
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
            <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>Diamond Shape</span>
          </nav>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Shape</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Diamond Shape Image: Free Diamond Cropper</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Crop photos into diamond shapes with this free online tool. The diamond mask creates a luxury aesthetic for jewelry branding, wedding invitations, premium badges, and fashion lookbooks. Its four-pointed silhouette stands out from standard circle and square frames. All processing stays on your device.
          </p>

          <div className="meta" style={{ marginBottom: 28, fontSize: 13, color: 'var(--color-text-subtle)' }}>
            Updated July 2026 · By <a href="/about" style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>Gobinda Adhikari</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-accent)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 100 100" width="80%" height="80%" aria-hidden="true" focusable="false">
                <path d={SHAPE_PATH} fill="white" opacity="0.9" />
              </svg>
            </div>
            <div>
              <a href="/editor?shape=diamond" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor?shape=diamond')}>
                Crop to Diamond <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Diamond Shape Editor: How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
             <li><strong>Upload your image</strong>. Drag & drop onto the canvas. Square source images fit the diamond naturally.</li>
             <li><strong>Center in the middle section</strong>. The diamond is narrow at the top and bottom points. Position faces or key elements in the wider center. Use scale and drag for precise framing.</li>
             <li><strong>Add a gold or silver border and export</strong>. Thin metallic borders give a premium, gem-like finish. Export as transparent PNG for floating on any background, WebP for web, or SVG for vector masking.</li>
           </ol>

          <h2>Use Cases for Diamond Images</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Jewelry Branding</strong> — diamond-shaped product photos and logos</li>
            <li><strong>Wedding Content</strong> — elegant diamond frames for save-the-dates and invites</li>
            <li><strong>Premium Badges</strong> — diamond-shaped award badges and recognition marks</li>
            <li><strong>Fashion</strong> — stylish diamond crop for lookbooks and portfolios</li>
          </ul>

          <h2>Tips for Elegant Diamond Crops</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            The diamond shape conveys luxury, precision, and elegance. Center your subject carefully — the diamond
            is narrow at the top and bottom points, so key elements like faces should sit in the wider middle
            section. For jewelry and luxury product photography, pair the diamond mask with a thin gold or silver
            border and a subtle drop shadow for a premium, gem-like presentation. The diamond shape works
            exceptionally well for engagement announcements and wedding content. For brand logos, the diamond
            crop creates a distinctive, memorable silhouette that stands out from common circle and square icons.
          </p>

          <h2>Diamond Shape Variations</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Beyond the classic diamond (rotated square), the editor offers related geometric variations in the
            Geometric category. The <strong>Rhombus</strong> is a diamond with sharper angles and perfect symmetry,
            ideal for modern, edgy designs. The <strong>Kite</strong> shape has one longer axis, creating an
            elegant, flowing silhouette that works well for premium product displays. The <strong>Parallelogram</strong>
            offers a slanted diamond-like shape that conveys motion and direction. Each variation gives you
            a slightly different diamond aesthetic while maintaining the same premium feel.
          </p>

          <h2>Best Export Formats for Diamond Images</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            For luxury branding and wedding content, <strong>PNG</strong> with transparency is essential — the
            diamond shape needs to float cleanly on any background without visible bounding boxes.
            <strong>WebP</strong> offers excellent compression for web-based portfolios and social media.
            <strong>SVG</strong> export preserves the diamond mask as a precise vector for print and
            professional design use. For high-end print materials, always use PNG at maximum resolution.
          </p>

          <p style={{ marginBottom: 32 }}>
            For a dedicated step-by-step workflow, see the{' '}
            <a href="/tools/crop-image-to-diamond">diamond crop guide</a>. Also check out our{' '}
            <a href="/blog/crop-image-to-diamond">How to Crop an Image into a Diamond</a> tutorial.
          </p>

          <h2>Features</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Narrow top and bottom points require careful centering. Position faces in the wider middle section.</li>
            <li>Gold and silver borders give diamond crops a premium, gem-like finish for jewelry branding</li>
            <li>Creates distinctive brand silhouettes that stand out from common circle and square icons</li>
            <li>Pair with drop shadow for a gem-like, premium presentation</li>
            <li>100% free, no hidden costs, all processing stays in your browser</li>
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

          <ShapeLinks exclude="/shapes/diamond" />
        </div>
      </section>
    </main>
  );
}
