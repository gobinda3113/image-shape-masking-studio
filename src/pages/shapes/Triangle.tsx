import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate: (r: string) => void; }

export function TriangleShapePage({ onNavigate }: Props) {
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
  useEffect(() => {
    document.title = 'Triangle Shape Image: Free Triangle Photo Cropper | Change Image Shape';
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
    // FAQ schema
    const faqId = 'triangle-faq-schema';
    if (!document.getElementById(faqId)) {
      const fScript = document.createElement('script');
      fScript.id = faqId;
      fScript.type = 'application/ld+json';
      fScript.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          { "@type": "Question", "name": "What's the best way to position a face inside a triangle crop?", "acceptedAnswer": { "@type": "Answer", "text": "Position faces in the upper-center area where the triangle is widest. The triangle narrows to a point at the bottom, so keep important content in the top half. Use the scale slider to zoom in or out for perfect framing." } },
          { "@type": "Question", "name": "Can I use triangle crops for logo design?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Upward-pointing triangles suggest growth, stability, and forward momentum — making them effective for business logos, tech branding, and creative agency marks. Add a bold border to emphasize the triangular silhouette." } },
          { "@type": "Question", "name": "What background works best with triangle images?", "acceptedAnswer": { "@type": "Answer", "text": "Gradient backgrounds in brand colors create modern, presentation-ready compositions. Solid dark backgrounds make the triangle shape pop. The editor supports solid, gradient, and transparent backgrounds." } },
          { "@type": "Question", "name": "Can I export a triangle image for print?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Export as PNG at high resolution (up to 4000 px) for posters, stickers, and printed materials. For 300 DPI print, a 3000×3000 px export gives you a 10×10 inch print-ready triangle image." } },
        ]
      });
      document.head.appendChild(fScript);
    }
  }, []);

  return (
    <main>
      <section className="page-section">
        <div className="container">
          <div className="eyebrow" style={{ marginBottom: 12 }}>Shape</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Triangle Shape Image: Free Triangle Photo Cropper</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Crop photos into triangle shapes with this free online tool. Works for geometric art, badges, pyramid designs, and modern branding. All processing stays on your device.
          </p>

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

          <h2>Triangle Shape Editor — How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
             <li><strong>Upload any photo</strong> — drag & drop or click to browse; portraits and landscapes both work well</li>
             <li><strong>Position within the triangle</strong> — drag faces to the upper-center where the triangle is widest, or align landscape horizons with the flat base; use scale and rotation for fine control</li>
             <li><strong>Export with effects</strong> — a bold border emphasizes the triangular silhouette; gradient backgrounds create modern compositions; export as transparent PNG, WebP, or SVG</li>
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
            triangle creates dynamic negative space. A bold, thick border emphasizes the triangular silhouette,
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

          <ShapeLinks exclude="/shapes/triangle" />
        </div>
      </section>
    </main>
  );
}
