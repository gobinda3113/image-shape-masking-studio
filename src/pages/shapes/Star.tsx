import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate: (r: string) => void; }

const FAQS = [
  {
    "q": "Can I choose how many points the star has?",
    "a": "Yes. The editor includes 8 star variations: 4, 5, 6, 7, 8, 10, 12, and 16 points. The 5-point star is the default. More points create a more detailed silhouette — 4-point stars look like diamonds while 16-point stars resemble starbursts."
  },
  {
    "q": "What's the best use for a star-shaped image?",
    "a": "Star crops work great for Instagram story highlights, award badges, achievement certificates, holiday content, and children's projects. The star shape naturally signals celebration and excellence."
  },
  {
    "q": "Can I export a star image with a transparent background?",
    "a": "Yes. Select the Transparent background and export as PNG or WebP. The areas between the star points will be fully transparent, which is essential for clean overlays on any background color."
  },
  {
    "q": "What border color works best with star crops?",
    "a": "Gold and yellow borders pair naturally with star crops. For award badges, metallic gold works well. For holiday content, red or silver borders complement the star shape. White borders create a clean, modern look."
  },
  {
    "q": "Can I use star images for Instagram story highlights?",
    "a": "Yes. Star-shaped images work well as Instagram story highlight covers. Export at 180x180 px as a PNG with transparency. Use a 5-point star for a classic icon look or a 4-point star for a more minimalist highlight cover."
  },
  {
    "q": "What file format should I use for star-shaped profile pictures?",
    "a": "PNG with transparency is best so the star points float over any background. For web use, WebP offers smaller file sizes with the same transparency. Avoid JPEG since it does not support transparency and will fill the area between star points with white."
  }
];

export function StarShapePage({ onNavigate }: Props) {
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
  useEffect(() => {
    document.title = 'Change Image Shape to Star — Free Star Photo Editor';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Easily change image shape to star with our free online editor. Crop photos into beautiful star shapes for Instagram, badges, stickers, and more. 100% private.');

    const existing = document.getElementById('star-shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'star-shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Star Shape Image Editor",
        "description": "Free tool to crop images into star shapes",
        "image": "https://changeimageshape.com/og-image.webp?v=3",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Star Editor", "item": "https://changeimageshape.com/shapes/star" }
        ]}
      });
      document.head.appendChild(script);
    }
      // Author schema
      const authorId = 'star-author-schema';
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
    const faqId = 'star-faq-schema';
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
            <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>Star Shaped Photo</span>
          </nav>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Shape</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Star Shaped Photo: Free Star Crop Tool</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Crop your photos into star shapes with 8 point variations. Use star crops for award badges, achievement certificates, Instagram story highlights, and holiday content. The 5-point star is the classic choice for recognition graphics, while 4-point and 6-point stars create subtler decorative frames. Everything runs in your browser.
          </p>

          <div className="meta" style={{ marginBottom: 28, fontSize: 13, color: 'var(--color-text-subtle)' }}>
            Updated July 2026 · By <a href="/about" style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>Gobinda Adhikari</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-warning)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src="/star-small.webp" srcSet="/star-small.webp 300w, /star.webp 2048w" sizes="140px" width="140" height="140" alt="Crop image into a star shape - free online tool" style={{ objectFit: 'contain' }} />
            </div>
            <div>
              <a href="/editor?shape=star" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor?shape=star')}>
                Crop to Star <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Star Shape Editor: How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
             <li><strong>Upload your image</strong>. Drag & drop or browse any photo. Supports JPG, PNG, WebP, and GIF.</li>
             <li><strong>Pick a point count and position</strong>. Choose from 5-point (default), 4, 6, 7, 8, 10, 12, or 16 points. Drag to center your subject, scale to fill, and rotate for alignment.</li>
             <li><strong>Export with transparent background</strong>. PNG keeps the star points floating cleanly on any surface. WebP for web use. SVG preserves the star as a vector.</li>
           </ol>

          <h2>Use Cases for Star Shaped Images</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Instagram Highlights</strong> — star-shaped cover icons for story highlights</li>
            <li><strong>Badges & Awards</strong> — achievement badges, certificates, and recognitions</li>
            <li><strong>Kids Content</strong> — fun star-shaped photos for children&apos;s projects</li>
            <li><strong>Stickers & Embellishments</strong> — digital stickers for messaging and design</li>
          </ul>

          <h2>Tips for Stunning Star Crop Results</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Star crops are naturally attention-grabbing, making them ideal for highlight reels, achievement badges,
            and celebratory content. Center your subject within the star — the points radiate outward and naturally
            frame the subject. For a more subtle look, try the 4-point or 6-point star variants which have softer
            silhouettes. The classic 5-point star works best for award badges and holiday content.
            A gold or yellow border enhances the star aesthetic, while a glow effect makes the star shape pop
            against dark backgrounds. For Instagram story highlights, export at 180×180 px with a transparent
            background to make the icon work on any surface.
          </p>

          <h2>Star Variations Available in the Editor</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            The editor includes 8 star variations beyond the classic 5-point star. Choose from 4-point, 6-point,
            7-point, 8-point, 10-point, 12-point, and 16-point starburst options. More points create a more
            detailed star silhouette — 4-point stars have a clean, diamond-like appearance while
            12-point stars resemble decorative compass shapes. The starburst variant with 16 points creates
            a dramatic, explosive frame effect ideal for awards and celebratory graphics.
          </p>

          <h2>Best Export Formats for Star Images</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            <strong>PNG</strong> with transparency is the top choice for star-shaped images — the transparent
            areas around the star points are essential for clean overlays. <strong>WebP</strong> offers the
            same transparency with smaller file sizes for web use. <strong>SVG</strong> export gives you a
            vector star mask for use in design software. For printed badges and stickers, export at maximum
            resolution (4000 px) as PNG for crisp, professional results.
          </p>

          <p style={{ marginBottom: 32 }}>
            For a dedicated step-by-step workflow, see the{' '}
            <a href="/tools/crop-image-star-shape">star shape crop guide</a>. Also check out our{' '}
            <a href="/blog/crop-image-to-star">How to Crop an Image into a Star</a> tutorial.
          </p>

          <h2>Features</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>8 point variations from classic 5-point to dramatic 16-point starburst</li>
            <li>Gold and yellow borders pair naturally with star crops for award badges and recognition graphics</li>
            <li>Transparent areas between star points let the icon sit cleanly on any background color</li>
            <li>Glow effect makes the star shape pop against dark backgrounds for holiday and celebration content</li>
            <li>100% free, no limits, all processing stays in your browser</li>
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

          <ShapeLinks exclude="/shapes/star" />
        </div>
      </section>
    </main>
  );
}
