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

const SHAPE_PATH = polygonPath(6);

export function HexagonShapePage() {
  useEffect(() => {
    document.title = 'Hexagon Image Cropper — Crop Photos into Hexagons Free';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Free online hexagon image cropper. Create hexagonal profile pictures, badges, and geometric designs. No signup, no watermarks, 100% private.');

    const existing = document.getElementById('shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Hexagon Image Cropper",
        "description": "Free tool to crop images into hexagon shapes",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://imageshapechanger.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://imageshapechanger.com/shapes/hexagon" }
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
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Hexagon Image Cropper</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Crop your photos into perfect hexagons. Ideal for badges, geometric designs, and modern branding.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-info)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 100 100" width="80%" height="80%">
                <path d={SHAPE_PATH} fill="white" opacity="0.9" />
              </svg>
            </div>
            <div>
              <a href="/editor?shape=hexagon" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }}>
                Crop to Hexagon <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>How to Crop an Image into a Hexagon</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Upload your image</strong> — drag and drop or click to browse</li>
            <li><strong>Select the hexagon mask</strong> — it clips your photo into a perfect 6-sided shape</li>
            <li><strong>Adjust and export</strong> — position, add effects, and download as PNG or WebP</li>
          </ol>

          <h2>Use Cases for Hexagon Images</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Badges & Crests</strong> — achievement badges, sports crests, and emblems</li>
            <li><strong>Geometric Designs</strong> — modern layouts, mosaics, and pattern work</li>
            <li><strong>Gaming Avatars</strong> — hexagonal profile pictures for gaming platforms</li>
            <li><strong>Branding</strong> — unique brand marks and icons</li>
          </ul>

          <h2>Features</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Completely free with no watermarks or limits</li>
            <li>100% browser-based — nothing uploaded to any server</li>
            <li>High-resolution PNG and WebP export</li>
            <li>Borders, shadows, and glow effects supported</li>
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
              <a href="/shapes/triangle" className="btn btn-ghost btn-sm">Triangle</a>
              <a href="/shapes/diamond" className="btn btn-ghost btn-sm">Diamond</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
