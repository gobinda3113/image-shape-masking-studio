import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import { navigateTo } from '../../nav';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate?: (r: string) => void; }

const FAQS = [
  {
    "q": "What type of photos work best with a heart crop?",
    "a": "Close-up portraits and centered subjects work best. The heart's upper lobes naturally frame faces and eyes. Couple photos, engagement shots, and pet portraits also look great inside a heart mask."
  },
  {
    "q": "Can I add a border to my heart-shaped image?",
    "a": "Yes. The editor lets you add borders with adjustable width (1-30 px) and any color. Pink, red, rose-gold, and white borders give the image a warm, romantic feel. Drop shadows add depth for print projects."
  },
  {
    "q": "What formats support transparent backgrounds for heart images?",
    "a": "PNG and WebP support full transparency. Export as PNG for the best quality with the area around the heart invisible. SVG export preserves the heart mask as a vector for design software."
  },
  {
    "q": "Can I use heart-shaped images for commercial projects?",
    "a": "Yes. All exports are free of watermarks and attribution requirements. Use them for Valentine's Day cards, wedding invitations, social media content, print materials, or any commercial project."
  },
  {
    "q": "What resolution should I use for printing heart-shaped images?",
    "a": "For print, export at 300 DPI equivalent. A 5x5 inch heart image needs at least 1500x1500 px. The editor supports custom dimensions up to 4000 px, which covers standard print sizes for cards, invitations, and posters."
  },
  {
    "q": "What border colors work best for heart-shaped images?",
    "a": "Pink, red, and rose-gold borders complement the heart shape naturally. White borders create a clean, classic look for wedding content. Silver borders work well for anniversary projects. The editor supports any color with adjustable border width."
  }
];

export function HeartShapePage({ onNavigate }: Props) {
  const go = onNavigate ?? navigateTo;
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); go(r); };
  useEffect(() => {
    document.title = 'Make Photo Heart Shaped â€” Free Heart Cutter Photo Tool';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Make photo heart shaped online free â€” heart cutter photo tool. Make a photo heart shaped or turn any image into a heart shape. Perfect for Valentine\'s and weddings. No signup.');

    const existing = document.getElementById('heart-shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'heart-shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Crop Photo into Heart",
        "description": "Free tool to crop images into heart shapes",
        "image": "https://changeimageshape.com/og-image.webp?v=3",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Heart", "item": "https://changeimageshape.com/shapes/heart" }
        ]}
      });
      document.head.appendChild(script);
    }
      // Author schema
      const authorId = 'heart-author-schema';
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
    const faqId = 'heart-faq-schema';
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
            <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>Heart Shaped Photo</span>
          </nav>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Shape</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Heart Shaped Photo: Free Heart Shape Editor</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Make a photo heart shaped online. This heart cutter photo tool turns your images into heart shapes.
            Works well for Valentine&apos;s Day, weddings, and romantic social media posts.
          </p>

          <div className="meta" style={{ marginBottom: 28, fontSize: 13, color: 'var(--color-text-subtle)' }}>
            Updated October 2026 Â· By <a href="/about/" style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>Gobinda Adhikari</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-danger)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src="/heart-small.webp" srcSet="/heart-small.webp 300w, /heart.webp 2048w" sizes="140px" width="140" height="140" alt="Crop image into a heart shape - free online tool" style={{ objectFit: 'contain' }} />
            </div>
            <div>
              <a href="/editor/#shape=heart" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor/#shape=heart')}>
                Crop to Heart <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Heart Photo Cutter: How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
              <li><strong>Upload a portrait or couple photograph</strong>. Drag &amp; drop family memories, engagement photos, or pet portraits into the browser canvas.</li>
              <li><strong>Anchor faces in the upper twin lobes</strong>. The heart is widest across its top lobes. Drag to position eyes and smiles within these rounded chambers.</li>
              <li><strong>Select high-res transparent export</strong>. Download in 32-bit PNG format for greeting cards, or choose modern WebP for romantic digital social posts.</li>
           </ol>

          <h2>Why the Heart Mask Commands Instant Emotional Connection</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Unlike cold geometric polygons or utilitarian rectangles, the heart silhouette carries profound universal
            symbolism. It immediately communicates love, tenderness, deep affection, and cherished memory. When
            applied to portraiture, the twin rounded lobes naturally embrace the human face, transforming standard
            camera snapshots into deeply sentimental keepsakes and celebration assets.
          </p>

          <h2>High-Touch Occasions for Heart-Cutout Photos</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Wedding &amp; Anniversary Keepsakes</strong> â€” Save-the-date cards, reception welcome boards, and couple photo guestbook collages</li>
            <li><strong>Valentine's Day &amp; Mother's Day Gifts</strong> â€” Custom photo chocolates, personalized greeting cards, and floral tribute frames</li>
            <li><strong>Pet Adoptions &amp; Memorial Dedications</strong> â€” Cherished pet headshots for memory albums, locket inserts, and adoption announcements</li>
            <li><strong>Charity &amp; Community Causes</strong> â€” Non-profit donor thank-you spotlights, volunteer appreciation awards, and humanitarian campaigns</li>
          </ul>

          <h2>Mastering the Cusp and Cleft: Framing Secrets</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            The anatomical heart mask features two critical geometry constraints: the deep inward V-notch at the top
            (the cleft) and the sharp tapered point at the bottom (the cusp). Never position a face directly along the
            top-center vertical axis, as the cleft will split forehead contours. Instead, align single subjects slightly
            off-center into one of the twin lobes, or position couple portraits side-by-side so each face occupies an
            individual lobe chamber.
          </p>

          <h2>Print Resolution &amp; Card Making Export Guidance</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            For physical stationery and greeting cards (such as 4Ã—6 inch or 5Ã—7 inch photographic prints), screen
            resolutions look soft and pixelated. Export your heart mask at high resolutions (at least 2400Ã—2400 px)
            in <strong>PNG</strong> format. The lossless 32-bit alpha transparency guarantees the outer boundary remains
            completely invisible, allowing the heart silhouette to overlay textured cardstocks, watercolor washes, or
            metallic foil backgrounds without white rectangular boundary halos.
          </p>

          <p style={{ marginBottom: 32 }}>
            For a dedicated step-by-step workflow, see the{' '}
            <a href="/tools/crop-image-heart-shape/">heart shape crop guide</a>. Also check out our{' '}
            <a href="/learn/mastering-shapes/">Mastering Shapes guide</a>.
          </p>

          <h2>Key Heart Tool Features</h2>
          <ul style={{ lineHeight: 1.8, marginBottom: 32 }}>
            <li>Harmonized cardioid curves: Eliminates sharp vector pinch flaws along lobe arches</li>
            <li>Romantic border styling: Apply soft blush, rose gold, or crisp white contour rings</li>
            <li>Couple composition assistance: Dual-lobe positioning designed for companion headshots</li>
            <li>Zero server transmission: Private family and wedding photos stay strictly inside your browser</li>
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
                Built by <a href="/about/" style={{ color: 'var(--color-text)', fontWeight: 600 }}>Gobinda Adhikari</a>. Fullstack developer, privacy advocate. <a href="/about/" style={{ color: 'var(--color-accent)' }}>Learn more â†’</a>
              </p>
            </div>
          </div>

          <ShapeLinks exclude="/shapes/heart" />
        </div>
      </section>
    </main>
  );
}
