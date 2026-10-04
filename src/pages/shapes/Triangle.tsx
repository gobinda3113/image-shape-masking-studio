import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate: (r: string) => void; }

const FAQS = [
  {
    "q": "What's the best way to position a face inside a triangle crop?",
    "a": "Position faces in the upper-center area where the triangle is widest. The triangle narrows to a point at the bottom, so keep important content in the top half. Use the scale slider to zoom in or out for perfect framing."
  },
  {
    "q": "Can I use triangle crops for logo design?",
    "a": "Yes. Upward-pointing triangles suggest growth, stability, and forward momentum. They work well for business logos, tech branding, and creative agency marks. Add a bold border to emphasize the triangular silhouette."
  },
  {
    "q": "What background works best with triangle images?",
    "a": "Gradient backgrounds in brand colors create modern, presentation-ready compositions. Solid dark backgrounds make the triangle shape pop. The editor supports solid, gradient, and transparent backgrounds."
  },
  {
    "q": "Can I export a triangle image for print?",
    "a": "Yes. Export as PNG at high resolution (up to 4000 px) for posters, stickers, and printed materials. For 300 DPI print, a 3000×3000 px export gives you a 10×10 inch print-ready triangle image."
  },
  {
    "q": "What type of photos look best in a triangle crop?",
    "a": "Landscape photos with strong horizontal lines like horizons or architecture pair well with the triangle's flat base. Portraits work when faces stay in the upper-center. Abstract photos and mountain scenes also complement the triangular shape naturally."
  },
  {
    "q": "Can I add a background gradient to a triangle crop?",
    "a": "Yes. The editor has solid and gradient background options. A gradient that matches your brand colors creates a modern, polished look around the triangle. Dark gradients make the triangle shape stand out, while light gradients keep the look minimal."
  }
];

export function TriangleShapePage({ onNavigate }: Props) {
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
  useEffect(() => {
    document.title = 'Triangle Shape Image: Free Triangle Photo Cropper';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Crop photos into triangle shapes with this free online tool. Use for geometric art, badges, pyramid designs, and modern branding. Private browser-based processing.');

    const existing = document.getElementById('triangle-shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'triangle-shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Change Image Shape to Triangle",
        "description": "Crop any photo into a triangle shape online free",
        "image": "https://changeimageshape.com/og-image.webp?v=3",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Triangle Cropper", "item": "https://changeimageshape.com/shapes/triangle" }
        ]}
      });
      document.head.appendChild(script);
    }
      // Author schema
      const authorId = 'triangle-author-schema';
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
    const faqId = 'triangle-faq-schema';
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
            <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>Triangle Shape</span>
          </nav>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Shape</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Triangle Shape Image: Free Triangle Photo Cropper</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Crop photos into triangle shapes with this free online tool. The triangle is the most directional geometric shape — its upward point draws the eye and suggests growth and stability. Use triangle crops for geometric art, logo design, badges, pyramid compositions, and modern branding. All processing stays on your device.
          </p>

          <div className="meta" style={{ marginBottom: 28, fontSize: 13, color: 'var(--color-text-subtle)' }}>
            Updated July 2026 · By <a href="/about" style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>Gobinda Adhikari</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-success)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src="/triangle-small.webp" srcSet="/triangle-small.webp 300w, /triangle.webp 2048w" sizes="140px" width="140" height="140" alt="Crop image into a triangle shape - free online tool" style={{ objectFit: 'contain' }} />
            </div>
            <div>
              <a href="/editor?shape=triangle" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor?shape=triangle')}>
                Crop to Triangle <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Triangle Shape Editor: How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
             <li><strong>Upload any photo</strong>. Drag & drop or click to browse. Portraits and landscapes both work well.</li>
             <li><strong>Position within the triangle</strong>. Drag faces to the upper-center where the triangle is widest, or align landscape horizons with the flat base. Use scale and rotation for fine control.</li>
             <li><strong>Export with effects</strong>. A bold border emphasizes the triangular silhouette. Gradient backgrounds create modern compositions. Export as transparent PNG, WebP, or SVG.</li>
           </ol>

          <h2>Use Cases for Triangle Images</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Geometric Art</strong> — abstract compositions and pyramid designs</li>
            <li><strong>Logo Design</strong> — triangular brand marks and symbols</li>
            <li><strong>Photo Collages</strong> — triangular tiles for creative layouts</li>
            <li><strong>Stickers</strong> — unique triangular sticker shapes</li>
          </ul>

          <h2>Tips for Perfect Triangle Crops</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            The triangle is the most directional geometric shape — its upward point draws the eye
            upward. For portrait photos, position faces in the
            upper-center area where the triangle is widest. Landscape photos work well when the horizon aligns
            with the triangle's flat base. For abstract geometric art, try off-centering the subject so the
            triangle creates dynamic negative space. A bold, thick border accentuates the triangular silhouette,
            while a gradient background in brand colors creates modern, presentation-ready compositions.
            Upward-pointing triangles suggest growth and optimism — they work well for
            business branding and inspirational content. Music festival and event graphics pair triangle crops
            with bold typography for striking poster designs. The geometric precision of the triangular mask
            also works well with high-contrast black and white filter presets.
          </p>

          <h2>Triangle Shape Variations</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Beyond the classic equilateral triangle, the editor offers related geometric variations. The
            <strong> Chevron</strong> shape creates a V-shaped crop for directional arrows and modern
            minimalist designs. The <strong>Upward Arrow</strong> extends the triangle into a pointed
            directional graphic ideal for call-to-action badges. <strong>Polygon</strong> shapes with 5 to
            12 sides offer more complex geometric crop options. Each variation gives you a different visual
            feel while maintaining the same sharp, angular aesthetic.
          </p>

          <h2>Best Export Formats for Triangle Images</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            <strong>PNG</strong> with transparency is recommended for most triangle crop use cases — the
            transparent background outside the triangle is essential for clean integration into layouts.
            <strong>WebP</strong> provides excellent web optimization. <strong>SVG</strong> export captures
            the exact triangular mask as a vector for professional design software. For printed materials
            like posters and stickers, export as high-resolution PNG at 300 DPI equivalent dimensions.
          </p>

          <p style={{ marginBottom: 32 }}>
            For a dedicated step-by-step workflow, see the{' '}
            <a href="/editor?shape=triangle">triangle crop tool</a>. Also check out our{' '}
            <a href="/blog/crop-image-to-triangle">How to Crop an Image into a Triangle</a> tutorial.
          </p>

          <h2>Features</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Upward-pointing triangle suggests growth and optimism — works well for business branding</li>
            <li>Position faces in the upper-center where the triangle is widest for portraits</li>
            <li>Bold, thick border emphasizes the triangular silhouette for striking designs</li>
            <li>Gradient backgrounds in brand colors create modern, presentation-ready compositions</li>
            <li>100% free, all processing stays in your browser</li>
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

          <ShapeLinks exclude="/shapes/triangle" />
        </div>
      </section>
    </main>
  );
}
