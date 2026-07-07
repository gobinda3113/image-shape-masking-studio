import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import ShapeLinks from '../../components/ShapeLinks';
import { polygonPath } from '../../shapes';

interface Props { onNavigate: (r: string) => void; }

const SHAPE_PATH = polygonPath(6);

export function HexagonShapePage({ onNavigate }: Props) {
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
  useEffect(() => {
    document.title = 'Change Image Shape to Hexagon — Free Hexagon Cropper';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Easily change image shape to hexagon with our free online cropper. Create hexagonal profile pictures, badges, and geometric designs. No signup, 100% private.');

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
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Hexagon Cropper", "item": "https://changeimageshape.com/shapes/hexagon" }
        ]}
      });
      document.head.appendChild(script);
    }
  }, []);

  return (
    <main>
      <section className="page-section">
        <div className="container">
          <div className="eyebrow" style={{ marginBottom: 12 }}>Shape</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Change Image Shape to Hexagon — Free Hexagon Cropper</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Need to change image shape to hexagon? Our free tool crops your photos into perfect hexagons. Ideal for badges, geometric designs, and modern branding.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-info)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 100 100" width="80%" height="80%" aria-hidden="true" focusable="false">
                <path d={SHAPE_PATH} fill="white" opacity="0.9" />
              </svg>
            </div>
            <div>
              <a href="/editor?shape=hexagon" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor?shape=hexagon')}>
                Crop to Hexagon <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Hexagon Shape Editor — Features &amp; Capabilities</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
             The hexagon editor applies a precision 6-sided clip mask as soon as you upload your
             photo. The flat-top hexagon orientation works naturally with landscape horizons,
             while the scale slider lets you zoom in or out to control how much of the image
             appears through the mask. Drag to reposition your subject — centering is key since
             the angled edges can crop wider images at the corners.
           </p>
           <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
             Export as <strong>PNG</strong> with transparency for badges and avatars that need
             to sit on any background. <strong>WebP</strong> provides excellent compression
             for web use. <strong>SVG</strong> export preserves the hexagon as a vector clip
             path for design software. A thin border (2-3 px) defines the hexagonal edge
             clearly, especially in badge designs where distinct boundaries matter. You can
             also explore pentagon, heptagon, octagon, and other polygon variations in the
             Geometric category. All processing is client-side — no uploads, no signup.
           </p>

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
            <li>Completely free with no watermarks or limits</li>
            <li>100% browser-based — nothing uploaded to any server</li>
            <li>High-resolution PNG and WebP export</li>
            <li>Borders, shadows, and glow effects supported</li>
            <li>Works on desktop and mobile</li>
          </ul>

          <ShapeLinks exclude="/shapes/hexagon" />
        </div>
      </section>
    </main>
  );
}
