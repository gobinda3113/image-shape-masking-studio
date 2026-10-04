import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate: (r: string) => void; }

const FAQS = [
  {
    "q": "What makes hexagon crops different from circle crops?",
    "a": "Hexagons have six distinct edges that create a structured, geometric look compared to the smooth curve of a circle. They tile together in honeycomb patterns without gaps, making them ideal for team grids and badge collections."
  },
  {
    "q": "Can I switch between flat-top and pointy-top hexagon orientation?",
    "a": "Yes. Use the rotation control to switch between flat-top (horizontal edge on top) and pointy-top (corner pointing up) orientations. Flat-top works better for landscape photos, pointy-top for portraits."
  },
  {
    "q": "What size should I use for a hexagon badge?",
    "a": "For web badges and team avatars, 300×300 px works well. For print badges, export at 600×600 px or higher. The editor supports custom dimensions up to 4000 px for high-resolution output."
  },
  {
    "q": "What export format should I use for hexagon images?",
    "a": "PNG with transparency is essential for hexagon badges and avatars — the areas outside the six sides need to be invisible. WebP is ideal for web-based gaming avatars. SVG preserves the hexagon mask as a vector for design software."
  },
  {
    "q": "Can I create a honeycomb grid with hexagon crops?",
    "a": "Yes. Hexagons tile without gaps, making them ideal for honeycomb layouts. Crop each image at the same scale setting, export as transparent PNGs, then arrange them in a design tool so the flat edges line up. Alternate colors for a checkerboard effect."
  },
  {
    "q": "What orientation works best for hexagon profile pictures?",
    "a": "Flat-top hexagons work well for landscape photos and team grids where names sit below the image. Pointy-top hexagons suit portrait photos and gaming avatars. Try both orientations using the rotation control to see which frames your subject better."
  }
];

export function HexagonShapePage({ onNavigate }: Props) {
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
  useEffect(() => {
    document.title = 'Hexagon Shape Image: Free Hexagon Photo Cropper';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Crop photos into hexagon shapes with this free online tool. Create hexagonal profile pictures, badges, and geometric designs. Private browser-based processing.');

    const existing = document.getElementById('hexagon-shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'hexagon-shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Hexagon Image Cropper",
        "description": "Free tool to crop images into hexagon shapes",
        "image": "https://changeimageshape.com/og-image.webp?v=3",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Hexagon Cropper", "item": "https://changeimageshape.com/shapes/hexagon" }
        ]}
      });
      document.head.appendChild(script);
    }
      // Author schema
      const authorId = 'hexagon-author-schema';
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
    const faqId = 'hexagon-faq-schema';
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
            <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>Hexagon Shape</span>
          </nav>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Shape</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Hexagon Shape Image: Free Hexagon Photo Cropper</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Crop photos into hexagon shapes with this free online tool. Hexagon crops work well for gaming avatars, tech company profile pictures, honeycomb portfolio grids, and geometric branding. Switch between flat-top and pointy-top orientations to match any layout. All processing stays on your device.
          </p>

          <div className="meta" style={{ marginBottom: 28, fontSize: 13, color: 'var(--color-text-subtle)' }}>
            Updated July 2026 · By <a href="/about" style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>Gobinda Adhikari</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-info)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src="/hexagon-small.webp" srcSet="/hexagon-small.webp 300w, /hexagon.webp 2048w" sizes="140px" width="140" height="140" alt="Crop image into a hexagon shape - free online tool" style={{ objectFit: 'contain' }} />
            </div>
            <div>
              <a href="/editor?shape=hexagon" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor?shape=hexagon')}>
                Crop to Hexagon <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Hexagon Shape Editor: How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
             <li><strong>Upload your image</strong>. Drag & drop onto the canvas or click to browse. All standard formats supported.</li>
             <li><strong>Position within the 6-sided mask</strong>. Drag to center your subject, use the scale slider to control fill, and rotate to switch between flat-top and pointy-top orientation.</li>
             <li><strong>Export as transparent PNG or WebP</strong>. Ideal for badges and avatars that sit on colored backgrounds. Add a thin 2-3 px border to define the hexagonal edge.</li>
           </ol>

          <h2>Use Cases for Hexagon Images</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Badges & Crests</strong> — achievement badges, sports crests, and emblems</li>
            <li><strong>Geometric Designs</strong> — modern layouts, mosaics, and pattern work</li>
            <li><strong>Gaming Avatars</strong> — hexagonal profile pictures for gaming platforms</li>
            <li><strong>Branding</strong> — unique brand marks and icons</li>
          </ul>

          <h2>Tips for Perfect Hexagon Crops</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Hexagon crops have a distinctly modern, tech-oriented feel. The flat-top orientation of the hexagon
            works well with landscape photos where the horizon aligns with the top edge. For team member badges
            and avatar grids, hexagons tile together beautifully — their six-sided shape creates honeycomb
            patterns that fill space without the gaps you get with circles. Center your subject carefully within
            the hexagon, as the angled edges can crop the corners of wider images. A thin border (2-3 px) helps
            define the hexagonal edge clearly, especially in badge designs where distinct shape boundaries matter.
          </p>

          <h2>Geometric Polygons Available</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Beyond the hexagon, the editor offers a full range of geometric polygon masks: pentagon (5 sides),
            heptagon (7 sides), octagon (8 sides), nonagon (9 sides), decagon (10 sides), and dodecagon (12 sides).
            More sides create shapes that increasingly resemble circles while maintaining distinct polygonal edges.
            Pentagons are popular for achievement badges, octagons for authority-signaling content, and
            dodecagons for near-circular geometric frames with subtle faceted edges.
          </p>

          <h2>Best Export Formats for Hexagon Images</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            For hexagonal badges and avatars, <strong>PNG</strong> with transparency is essential — it keeps the
            area outside the hexagon invisible so the shape floats cleanly on any background. <strong>WebP</strong>
            is ideal for web-based gaming avatars and social media badges. <strong>SVG</strong> export preserves the
            exact hexagonal mask for design software precision. For print applications like physical badges or
            merchandise, export as PNG at maximum resolution.
          </p>

          <p style={{ marginBottom: 32 }}>
            For a dedicated step-by-step workflow, see the{' '}
            <a href="/tools/crop-image-hexagon">hexagon crop guide</a>. Also check out our{' '}
            <a href="/blog/crop-image-to-hexagon">How to Crop an Image into a Hexagon</a> tutorial.
          </p>

          <h2>Features</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Flat-top and pointy-top orientation options for different design needs</li>
            <li>Hexagons tile together in honeycomb patterns without the gaps you get with circles</li>
            <li>Thin 2-3 px border defines the hexagonal edge clearly for badge designs</li>
            <li>Ideal for team member badges, gaming avatars, and tech branding</li>
            <li>100% free, no watermarks, all processing stays in your browser</li>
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

          <ShapeLinks exclude="/shapes/hexagon" />
        </div>
      </section>
    </main>
  );
}
