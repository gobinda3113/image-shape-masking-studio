import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';

function polygonPath(sides: number, cx = 50, cy = 50, r = 48, rotation = -Math.PI / 2): string {
  const points: string[] = [];
  for (let i = 0; i < sides; i++) {
    const a = rotation + (i / sides) * Math.PI * 2;
    points.push(`${(cx + Math.cos(a) * r).toFixed(2)},${(cy + Math.sin(a) * r).toFixed(2)}`);
  }
  return `M${points[0]}L${points.slice(1).join('L')}Z`;
}

const SHAPE_PATH = polygonPath(3);

export function TriangleShapePage() {
  useEffect(() => {
    document.title = 'Triangle Image Cropper — Crop Photos into Triangles Free';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Free online triangle image cropper. Create triangular profile pictures, geometric art, and pyramid designs. No signup needed.');

    const existing = document.getElementById('shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Triangle Image Cropper",
        "description": "Free tool to crop images into triangle shapes",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://imageshapechanger.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://imageshapechanger.com/shapes/triangle" }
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
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Triangle Image Cropper</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Transform your photos into bold triangles. Perfect for geometric art, pyramid compositions, and modern design.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-success)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 100 100" width="80%" height="80%">
                <path d={SHAPE_PATH} fill="white" opacity="0.9" />
              </svg>
            </div>
            <div>
              <a href="/editor?shape=triangle" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }}>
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

          <h2>Features</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>100% free with no watermarks</li>
            <li>All processing in your browser — nothing leaves your device</li>
            <li>Export as PNG, WebP, JPEG, or SVG</li>
            <li>Add borders, glow effects, and drop shadows</li>
            <li>Works on desktop and mobile</li>
          </ul>

          <div style={{ marginTop: 48, padding: 24, borderTop: '1px solid var(--color-border)' }}>
            <p className="text-muted" style={{ marginBottom: 12 }}>Related guides:</p>
            <ul style={{ marginBottom: 24, lineHeight: 1.8, paddingLeft: 20 }}>
              <li><a href="/blog/crop-image-to-circle">How to Crop an Image into a Circle</a></li>
              <li><a href="/blog/transparent-background">How to Make a Background Transparent</a></li>
              <li><a href="/blog/free-image-shape-editor">Best Free Image Shape Editors</a></li>
            </ul>
            <p className="text-muted" style={{ marginBottom: 12 }}>More shapes:</p>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <a href="/shapes/circle" className="btn btn-ghost btn-sm">Circle</a>
              <a href="/shapes/heart" className="btn btn-ghost btn-sm">Heart</a>
              <a href="/shapes/star" className="btn btn-ghost btn-sm">Star</a>
              <a href="/shapes/hexagon" className="btn btn-ghost btn-sm">Hexagon</a>
              <a href="/shapes/diamond" className="btn btn-ghost btn-sm">Diamond</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
