import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import { navigateTo } from '../../nav';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate?: (r: string) => void; }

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
    "a": "For web badges and team avatars, 300Ã—300 px works well. For print badges, export at 600Ã—600 px or higher. The editor supports custom dimensions up to 4000 px for high-resolution output."
  },
  {
    "q": "What export format should I use for hexagon images?",
    "a": "PNG with transparency is essential for hexagon badges and avatars â€” the areas outside the six sides need to be invisible. WebP is ideal for web-based gaming avatars. SVG preserves the hexagon mask as a vector for design software."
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
  const go = onNavigate ?? navigateTo;
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); go(r); };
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
            "https://www.linkedin.com/in/gobinda-adhikari-33bbb2213/"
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
            <a href="/shapes/" onClick={(e) => nav(e, '/shapes/')} style={{ color: 'var(--color-text-muted)' }}>Shapes</a>
            {' / '}
            <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>Hexagon Shape</span>
          </nav>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Shape</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Hexagon Shape Image: Free Hexagon Photo Cropper</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Crop photos into hexagon shapes with this free online tool. Hexagon crops work well for gaming avatars, tech company profile pictures, honeycomb portfolio grids, and geometric branding. Switch between flat-top and pointy-top orientations to match any layout. All processing stays on your device.
          </p>

          <div className="meta" style={{ marginBottom: 28, fontSize: 13, color: 'var(--color-text-subtle)' }}>
            Updated October 2026 Â· By <a href="/about/" style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>Gobinda Adhikari</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-info)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src="/hexagon-small.webp" srcSet="/hexagon-small.webp 300w, /hexagon.webp 2048w" sizes="140px" width="140" height="140" alt="Crop image into a hexagon shape - free online tool" style={{ objectFit: 'contain' }} />
            </div>
            <div>
              <a href="/editor/#shape=hexagon" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor/#shape=hexagon')}>
                Crop to Hexagon <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Hexagon Shape Editor: How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
             <li><strong>Upload your image file</strong>. Drag &amp; drop any portrait, tech emblem, or portfolio screenshot onto the in-browser canvas.</li>
             <li><strong>Adjust polygon orientation &amp; scale</strong>. Toggle between pointy-top (crest orientation) and flat-top (horizontal shelf), then zoom to center key features.</li>
             <li><strong>Export with zero background clipping</strong>. Download as a transparent PNG for interlocking honeycomb layouts, or export WebP for fast website load times.</li>
           </ol>

          <h2>Why Hexagons Beat Circles in Modern UI &amp; Data Architecture</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Hexagons are the most mathematically efficient regular polygons in nature. While circular avatars leave
            awkward dead triangular gaps when arranged side by side, regular hexagons tile infinitely into seamless
            honeycomb matrices with zero interstitial dead space. In modern UI design, hexagonal framing has become the
            universal visual shorthand for Web3 verification, cryptographic security, organic chemistry, and modular
            tech infrastructure.
          </p>

          <h2>Industry Applications for Hexagonal Framing</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Modular Team &amp; Staff Directories</strong> â€” Interlocking honeycomb photo clusters for engineering and design agencies</li>
            <li><strong>Web3 &amp; Verified Tech Avatars</strong> â€” Distinctive cryptographic profile avatars that stand out from conventional circular headshots</li>
            <li><strong>Gaming Guild Crests &amp; Skill Nodes</strong> â€” RPG achievement tokens, clan badges, and digital tournament insignias</li>
            <li><strong>STEM &amp; Aerospace Portfolios</strong> â€” Chemical molecular showcases, architectural facades, and scientific research figures</li>
          </ul>

          <h2>Pointy-Top vs Flat-Top: Composition Guidelines</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            The orientation of a 6-sided polygon radically alters its visual center of gravity:
          </p>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Flat-Top Hexagon</strong>: The horizontal upper and lower edges provide a stable resting shelf, making it the ideal orientation for landscape headshots, city skylines, and text badges.</li>
            <li><strong>Pointy-Top Hexagon</strong>: The sharp vertical apex directs human gaze upward like a traditional heraldic shield, making it the preferred orientation for gaming avatars and achievement crests.</li>
          </ul>

          <h2>Export Formats for Interlocking Hexagonal Tiles</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            For honeycomb mosaic designs, export strictly in <strong>PNG</strong> format with 32-bit alpha transparency.
            This ensures that neighboring hexagonal tiles snap together flush without unsightly white rectangular corner
            artifacts. Web developers can also export in <strong>SVG</strong> format to generate clean 6-coordinate
            <code>&lt;polygon&gt;</code> elements suitable for dynamic CSS <code>clip-path</code> animations.
          </p>

          <p style={{ marginBottom: 32 }}>
            For a dedicated step-by-step workflow, see the{' '}
            <a href="/tools/crop-image-hexagon/">hexagon crop guide</a>. Also check out our{' '}
            <a href="/blog/geometric-shapes/">Geometric Shape Designs</a> guide.
          </p>

          <h2>Key Hexagon Tool Features</h2>
          <ul style={{ lineHeight: 1.8, marginBottom: 32 }}>
             <li>60-degree equilateral geometry: Precise mathematical symmetry across all 6 vertices</li>
             <li>Instant orientation toggle: Switch effortlessly between flat-top and pointy-top configurations</li>
             <li>Honeycomb perimeter border: Add a 2â€“3 px contrasting stroke to define individual tile boundaries</li>
             <li>Client-side privacy: Zero cloud uploads, zero external telemetry, 100% local processing</li>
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

          <ShapeLinks exclude="/shapes/hexagon" />
        </div>
      </section>
    </main>
  );
}
