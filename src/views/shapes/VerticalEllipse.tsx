import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import { navigateTo } from '../../nav';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate?: (r: string) => void; }

const FAQS = [
  {
    "q": "What's the difference between a vertical ellipse and a regular ellipse?",
    "a": "A vertical ellipse is taller than it is wide (portrait orientation), while a regular ellipse is wider than it is tall (landscape). Use vertical ellipse for portrait photos, profile badges, and full-body shots. Use horizontal ellipse for landscape photos, banners, and wide group shots."
  },
  {
    "q": "What size should I export a vertical ellipse for a profile badge?",
    "a": "For profile badges and forum avatars, 400Ã—500 px or 200Ã—250 px work well. For gaming profiles and membership badges where the oval format is standard, export at 512Ã—640 px for crisp rendering on Retina displays."
  },
  {
    "q": "Can I add a border to my vertical ellipse crop?",
    "a": "Yes. The editor lets you add borders with adjustable width (1-30 px) and any color. A thin dark border helps define the oval edge against light backgrounds, while a gold or white border adds an elegant frame for profile badges."
  },
  {
    "q": "Does the vertical ellipse crop work for printed invitations?",
    "a": "Yes. Export at 300 DPI equivalent resolution using the custom dimensions up to 4000 px. The vertical oval is a classic shape for wedding invitations, save-the-date cards, and formal announcement framing."
  },
  {
    "q": "Can I use vertical ellipse crops for social media avatars?",
    "a": "Yes. Vertical ellipse avatars stand out from standard circle profiles on platforms like LinkedIn and Twitter. Export at 400Ã—500 px for a distinctive oval profile badge. Add a thin border to define the oval edge clearly against any background."
  },
  {
    "q": "What border style works best for vertical ellipse images?",
    "a": "A thin dark or metallic border defines the vertical oval edge clearly on light backgrounds. Gold borders add an elegant feel for formal badges. White borders create a clean look on dark profile pages. The editor supports adjustable border width and any color."
  }
];

export function VerticalEllipseShapePage({ onNavigate }: Props) {
  const go = onNavigate ?? navigateTo;
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); go(r); };
  useEffect(() => {
    document.title = 'Vertical Ellipse Crop: Crop Photos into Tall Oval Shapes';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Crop photos into vertical ellipse and tall oval shapes online free for cameo portraits, product labels, and badges. Transparent PNG, no signup.');

    const existing = document.getElementById('vertical-ellipse-shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'vertical-ellipse-shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Vertical Ellipse Crop",
        "description": "Free online tool to crop images into vertical ellipse (tall oval) shapes",
        "image": "https://changeimageshape.com/og-image.webp?v=3",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Vertical Ellipse Cropper", "item": "https://changeimageshape.com/shapes/vertical-ellipse" }
        ]}
      });
      document.head.appendChild(script);
    }
      // Author schema
      const authorId = 'vertical-ellipse-author-schema';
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
    const faqId = 'vertical-ellipse-faq-schema';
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
            <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>Vertical Ellipse Crop</span>
          </nav>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Shape</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Vertical Ellipse Crop: Crop Photos into Tall Oval Shapes</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Crop photos into vertical ellipse (tall oval) shapes. Use this tool for portrait-oval
            profile badges, artistic avatars, and elegant design elements. All processing stays on your device.
          </p>

          <div className="meta" style={{ marginBottom: 28, fontSize: 13, color: 'var(--color-text-subtle)' }}>
            Updated October 2026 Â· By <a href="/about/" style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>Gobinda Adhikari</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 140, height: 200, background: 'var(--color-accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src="/vertical-ellipse-small.webp" srcSet="/vertical-ellipse-small.webp 300w, /vertical-ellipse.webp 2048w" sizes="140px" width="140" height="200" alt="Crop image into a vertical ellipse shape - free online tool" style={{ objectFit: 'contain' }} />
            </div>
            <div>
              <a href="/editor/#shape=vertical-ellipse" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor/#shape=vertical-ellipse')}>
                Crop to Vertical Ellipse <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Vertical Ellipse Editor: How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
             <li><strong>Upload portrait or vertical subject photography</strong>. Select individual portraits, jewelry engravings, or slender architectural shots.</li>
             <li><strong>Align the vertical cranial axis</strong>. Position eyes along the upper focal ellipse meridian, leaving the lower curve to embrace necklines and shoulders.</li>
             <li><strong>Export transparent cameo assets</strong>. Download 32-bit transparent PNGs for antique lockets, or export SVG vector paths for laser-cutting medallions.</li>
           </ol>

          <h2>The Anatomical Harmony of the Tall Oval (Portrait Ellipse)</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            While circular crops force human portraits into rigid 1:1 boundariesâ€”frequently severing tall hairstyles,
            neck ties, or collarbonesâ€”the vertical ellipse naturally mirrors the elongated proportion of the human head
            and neck. Historically celebrated in Renaissance cameo portraiture, Victorian locket miniatures, and fine
            intaglio gemstones, the vertical oval frames solitary human subjects with regal, timeless grace.
          </p>

          <h2>Boutique &amp; Heritage Applications for Vertical Oval Framing</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Locket Jewelry &amp; Cameo Pendants</strong> â€” Scaled photographic inserts for oval keepsake necklaces, memorial brooches, and pocket watches</li>
            <li><strong>Artisanal Wine &amp; Spirit Labels</strong> â€” Classical estate vineyard seals, botanical tincture bottles, and heritage apothecary jars</li>
            <li><strong>Museum Cataloging &amp; Ancestral Trees</strong> â€” Archival genealogy medallions, family tree heraldry, and historical portrait reproductions</li>
            <li><strong>Editorial Book Jacket &amp; Poetry Vignettes</strong> â€” Literary author headshots, frontispiece illustrations, and gothic romance volume covers</li>
          </ul>

          <h2>Composition Strategies for Elongated Radial Framing</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Because the ellipse narrows substantially toward the top and bottom apices, avoid positioning wide focal points
            near the vertical extrema. Place eye levels approximately 30% down from the summit, centering the nose and mouth
            along the vertical major axis. The wider equatorial waist comfortably accommodates shoulders, epaulets, or
            decorative floral wreaths.
          </p>

          <h2>Export Guidelines for Heirloom Printing &amp; Vector Cutting</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            For physical jewelry inserts or miniature framing, export at maximum 4000 px resolution to guarantee 300+ DPI
            micro-print clarity under magnifying jeweler loupes. Choose <strong>PNG</strong> or <strong>WebP</strong> with
            lossless alpha transparency so outer perimeter corners render 100% invisible. For CNC machining, vinyl die-cutting,
            or laser engraving, export clean <strong>SVG</strong> vector paths.
          </p>

          <p style={{ marginBottom: 32 }}>
            Looking for horizontal oval crops instead? Check out our{' '}
            <a href="/shapes/ellipse/">Horizontal Ellipse Cropper</a> for landscape panoramic framing.
          </p>

          <h2>Key Vertical Ellipse Tool Features</h2>
          <ul style={{ lineHeight: 1.8, marginBottom: 32 }}>
             <li>Calibrated 3:4 portrait ratio: Mathematically harmonized eccentricity for human facial anatomy</li>
             <li>Lossless alpha edge blending: Sub-pixel antialiasing eliminates jagged curves on miniature physical prints</li>
             <li>Concentric ornamental border styling: Add gold, silver, or customizable colored borders to frame heirloom portraits</li>
             <li>Zero-knowledge client processing: Intimate family portraits and heirloom photos stay 100% on your machine</li>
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

          <ShapeLinks exclude="/shapes/vertical-ellipse" />
        </div>
      </section>
    </main>
  );
}
