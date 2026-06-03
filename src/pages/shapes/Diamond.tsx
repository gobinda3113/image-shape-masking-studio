import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';

const SHAPE_PATH = 'M50,5 L95,50 L50,95 L5,50 Z';

export function DiamondShapePage() {
  useEffect(() => {
    document.title = 'Diamond Image Cropper — Crop Photos into Diamonds Free';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Free online diamond image cropper. Create diamond-shaped profile pictures, logos, and elegant designs. No signup, no watermarks.');

    const existing = document.getElementById('shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Diamond Image Cropper",
        "description": "Free tool to crop images into diamond shapes",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://imageshapechanger.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://imageshapechanger.com/shapes/diamond" }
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
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Diamond Image Cropper</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Crop your photos into elegant diamond shapes. Perfect for jewelry branding, wedding content, and premium designs.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-accent)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 100 100" width="80%" height="80%">
                <path d={SHAPE_PATH} fill="white" opacity="0.9" />
              </svg>
            </div>
            <div>
              <a href="/editor?shape=diamond" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }}>
                Crop to Diamond <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>How to Crop an Image into a Diamond</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Upload your image</strong> — click upload or drag and drop onto the canvas</li>
            <li><strong>Select the diamond mask</strong> — it applies automatically as your clipping shape</li>
            <li><strong>Adjust and download</strong> — position, add effects, and export as PNG or WebP</li>
          </ol>

          <h2>Use Cases for Diamond Images</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Jewelry Branding</strong> — diamond-shaped product photos and logos</li>
            <li><strong>Wedding Content</strong> — elegant diamond frames for save-the-dates and invites</li>
            <li><strong>Premium Badges</strong> — diamond-shaped award badges and recognition marks</li>
            <li><strong>Fashion</strong> — stylish diamond crop for lookbooks and portfolios</li>
          </ul>

          <h2>Features</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Free to use with no hidden costs or watermarks</li>
            <li>100% client-side processing — your images stay private</li>
            <li>High-quality PNG, WebP, and SVG export</li>
            <li>Transparent background support</li>
            <li>Add borders, shadows, and glow effects</li>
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
              <a href="/shapes/triangle" className="btn btn-ghost btn-sm">Triangle</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
