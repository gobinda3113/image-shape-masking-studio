import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import ShapeLinks from '../../components/ShapeLinks';
import { polygonPath } from '../../shapes';

interface Props { onNavigate: (r: string) => void; }

const SHAPE_PATH = polygonPath(3);

export function TriangleShapePage({ onNavigate }: Props) {
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
  useEffect(() => {
    document.title = 'Change Image Shape to Triangle — Free Triangle Cropper';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Easily change image shape to triangle with our free online cropper. Create triangular profile pictures, geometric art, and pyramid designs. No signup, 100% private.');

    const existing = document.getElementById('triangle-shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'triangle-shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Triangle Image Cropper",
        "description": "Free tool to crop images into triangle shapes",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Triangle Cropper", "item": "https://changeimageshape.com/shapes/triangle" }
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
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Change Image Shape to Triangle — Free Triangle Cropper</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Want to change image shape to triangle? Our free tool transforms your photos into bold triangles. Perfect for geometric art, pyramid compositions, and modern design.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-success)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 100 100" width="80%" height="80%" aria-hidden="true" focusable="false">
                <path d={SHAPE_PATH} fill="white" opacity="0.9" />
              </svg>
            </div>
            <div>
              <a href="/editor?shape=triangle" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor?shape=triangle')}>
                Crop to Triangle <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>How to Crop an Image into a Triangle</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Upload your image</strong> — JPG, PNG, or WebP supported</li>
            <li><strong>Apply the triangle mask</strong> — clips your photo into a clean triangular shape</li>
            <li><strong>Fine-tune and export</strong> — adjust position, add effects, and download</li>
          </ol>

          <h2>Use Cases for Triangle Images</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Geometric Art</strong> — abstract compositions and pyramid designs</li>
            <li><strong>Logo Design</strong> — triangular brand marks and symbols</li>
            <li><strong>Photo Collages</strong> — triangular tiles for creative layouts</li>
            <li><strong>Stickers</strong> — unique triangular sticker shapes</li>
          </ul>

          <h2>Tips for Bold Triangular Crops</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            The triangle is the most directional geometric shape — its upward point naturally draws the eye
            upward, creating a sense of aspiration and progress. For portrait photos, position faces in the
            upper-center area where the triangle is widest, keeping the subject comfortably within the shape.
            Landscape photos work well when the horizon aligns with the triangle's flat base. For abstract
            geometric art, try off-centering the subject so the triangle creates dynamic negative space.
            A bold, thick border emphasizes the triangular silhouette, while a gradient background in brand
            colors creates modern, presentation-ready compositions.
          </p>

          <h2>Design Principles for Triangle Compositions</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Triangles convey direction, energy, and stability — they're one of the most powerful shapes in
            visual design. Upward-pointing triangles suggest growth and optimism, making them ideal for
            business branding and inspirational content. In photo collages, alternating upward and downward
            triangles creates dynamic, tessellating patterns. For music festival and event graphics, combining
            triangle crops with bold typography creates striking poster designs. The geometric precision of
            the triangular mask pairs well with high-contrast black and white filter presets.
          </p>

          <h2>Best Export Formats for Triangle Images</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            <strong>PNG</strong> with transparency is recommended for most triangle crop use cases — the
            transparent background outside the triangle is essential for clean integration into layouts.
            <strong>WebP</strong> provides excellent web optimization. <strong>SVG</strong> export captures
            the exact triangular mask as a vector for professional design software. For printed materials
            like posters and stickers, export as high-resolution PNG at 300 DPI equivalent dimensions.
          </p>

          <h2>Features</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>100% free with no watermarks</li>
            <li>All processing in your browser — nothing leaves your device</li>
            <li>Export as PNG, WebP, JPEG, or SVG</li>
            <li>Add borders, glow effects, and drop shadows</li>
            <li>Works on desktop and mobile</li>
          </ul>

          <ShapeLinks exclude="/shapes/triangle" />
        </div>
      </section>
    </main>
  );
}
