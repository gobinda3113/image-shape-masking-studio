import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate: (r: string) => void; }

const FAQS = [
  {
    "q": "What's the difference between a vertical ellipse and a regular ellipse?",
    "a": "A vertical ellipse is taller than it is wide (portrait orientation), while a regular ellipse is wider than it is tall (landscape). Use vertical ellipse for portrait photos, profile badges, and full-body shots. Use horizontal ellipse for landscape photos, banners, and wide group shots."
  },
  {
    "q": "What size should I export a vertical ellipse for a profile badge?",
    "a": "For profile badges and forum avatars, 400×500 px or 200×250 px work well. For gaming profiles and membership badges where the oval format is standard, export at 512×640 px for crisp rendering on Retina displays."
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
    "a": "Yes. Vertical ellipse avatars stand out from standard circle profiles on platforms like LinkedIn and Twitter. Export at 400×500 px for a distinctive oval profile badge. Add a thin border to define the oval edge clearly against any background."
  },
  {
    "q": "What border style works best for vertical ellipse images?",
    "a": "A thin dark or metallic border defines the vertical oval edge clearly on light backgrounds. Gold borders add an elegant feel for formal badges. White borders create a clean look on dark profile pages. The editor supports adjustable border width and any color."
  }
];

export function VerticalEllipseShapePage({ onNavigate }: Props) {
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
  useEffect(() => {
    document.title = 'Vertical Ellipse Crop: Crop Photos into Tall Oval Shapes';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Crop photos into vertical ellipse (tall oval) shapes with this free online tool. Use for profile badges, portrait avatars, and artistic designs. Private browser-based processing.');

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
            "https://www.linkedin.com/in/gobinda-adhikari-1896b2247/"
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
            <a href="/shapes" onClick={(e) => nav(e, '/shapes')} style={{ color: 'var(--color-text-muted)' }}>Shapes</a>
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
            Updated July 2026 · By <a href="/about" style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>Gobinda Adhikari</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 140, height: 200, background: 'var(--color-accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src="/vertical-ellipse-small.webp" srcSet="/vertical-ellipse-small.webp 300w, /vertical-ellipse.webp 2048w" sizes="140px" width="140" height="200" alt="Crop image into a vertical ellipse shape - free online tool" style={{ objectFit: 'contain' }} />
            </div>
            <div>
              <a href="/editor?shape=vertical-ellipse" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor?shape=vertical-ellipse')}>
                Crop to Vertical Ellipse <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Vertical Ellipse Crop Tool: How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
             <li><strong>Upload your photo</strong>. Drag & drop or click to browse. Portrait-oriented photos work best for the tall oval frame.</li>
             <li><strong>Position inside the oval</strong>. Drag to center your subject, use the scale slider to zoom, and rotate for alignment. The preview updates live.</li>
             <li><strong>Export with transparency</strong>. Download as transparent PNG to overlay the oval image on any background, or WebP for web use.</li>
           </ol>

          <h2>Use Cases for Vertical Ellipse Images</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Profile Badges</strong> — tall oval avatars for forums, gaming profiles, and membership badges</li>
            <li><strong>Artistic Portraits</strong> — creative portrait crops with an elegant, elongated frame</li>
            <li><strong>Design Elements</strong> — decorative oval shapes for invitations, certificates, and branding</li>
            <li><strong>Product Badges</strong> — oval stickers and labels for product packaging and merchandise</li>
          </ul>

          <h2>Ellipse Shapes: Vertical vs Horizontal</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            The vertical ellipse (tall oval) is ideal for portrait-oriented images — it frames faces
            and full-body shots naturally since it mirrors the proportions of a portrait photograph.
            A horizontal ellipse works better for landscape photos, group shots, and wide banners.
            Both are available in the full editor. The vertical ellipse is sometimes called a
            "portrait oval" and is commonly used in vintage-inspired portrait framing, academic
            profile badges, and ornamental design work.
          </p>

          <h2>Tips for Vertical Ellipse Crops</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Start with a portrait-oriented photo for the best fit — the tall oval naturally matches
            the proportions of vertical images. Center the subject's face in the upper-middle area
            of the oval where the shape is widest. For profile badges, export at 400×500 px or
            200×250 px depending on the platform.             Add a thin border around the oval edge to define
            the shape against light or busy backgrounds. The vertical ellipse pairs well with
            vintage design themes — try it with a warm filter preset and a soft
            shadow effect for a classic portrait look. For full-body fashion shots, position the
            subject so their head falls in the upper third and the body extends through the
            wider middle section of the oval. The tall proportions also work for
            smartphone wallpapers — export at 1080×1920 px for a full-screen oval crop
            with the subject centered.
          </p>

          <h2>Platform Sizes for Vertical Ellipse Images</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            For Discord and gaming profile badges, 512×640 px gives a tall oval that stands out
            in circular avatar grids. For forum profile pictures that use oval frames,
            400×500 px is a common size. Instagram story highlights can use the tall oval
            as a custom cover icon at 180×320 px. For membership cards and
            digital ID badges, 300×400 px at 300 DPI gives a clean oval badge
            layout. Academic institutions and professional organizations often use the
            vertical oval for official profile badges — export at the highest available
            resolution (up to 4000 px) for print-ready quality.
          </p>

          <h2>Best Export Formats for Vertical Ellipse Images</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            <strong>PNG</strong> with transparency is the standard for oval images — the transparent
            area outside the ellipse lets it sit cleanly on any background. <strong>WebP</strong>
            offers the same transparency with smaller file sizes for web use. <strong>JPEG</strong>
            works for solid-background uses like badges on white cards. <strong>SVG</strong> export
            preserves the ellipse as a vector clip-path for design software imports.
          </p>

          <h2>Features</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Tall oval format mirrors portrait photo proportions for natural subject framing</li>
            <li>Discord and gaming badges at 512×640 px, forum profiles at 400×500 px</li>
            <li>Academic and professional organizations use the vertical oval for official profile badges</li>
            <li>Export at 300 DPI for print-ready membership cards and official identification badges</li>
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

          <ShapeLinks exclude="/shapes/vertical-ellipse" />
        </div>
      </section>
    </main>
  );
}
