import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';

const SHAPE_PATH = 'M50,2 A48,48 0 1,1 49.99,2 Z';

export function CircleShapePage() {
  useEffect(() => {
    document.title = 'Circle Image Cropper — Crop Photos into Perfect Circles Free';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Free online circle image cropper. Create perfect circular profile pictures, round logos, and avatars. No signup, no watermarks, 100% private.');

    const existing = document.getElementById('shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Circle Image Cropper",
        "description": "Free online tool to crop images into perfect circles",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://imageshapechanger.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://imageshapechanger.com/shapes/circle" }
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
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Circle Image Cropper</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Create perfect circular images for profile pictures, logos, stickers, and more.
            Free, private, no uploads required.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 100 100" width="80%" height="80%">
                <path d={SHAPE_PATH} fill="white" opacity="0.9" />
              </svg>
            </div>
            <div>
              <a href="/editor?shape=circle" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }}>
                Crop to Circle <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>How to Crop an Image into a Circle</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Upload your image</strong> — click the upload button or drag & drop onto the canvas</li>
            <li><strong>Position within the circle</strong> — drag to adjust placement, use zoom for precision</li>
            <li><strong>Download</strong> — export as PNG with transparent background, WebP, or JPEG</li>
          </ol>

          <h2>Use Cases for Circular Images</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Profile Pictures</strong> — Instagram, Twitter, LinkedIn, and Discord avatars</li>
            <li><strong>Logos & Brand Marks</strong> — circular brand icons and badges</li>
            <li><strong>Stickers</strong> — round sticker designs for print and digital</li>
            <li><strong>Thumbnails</strong> — circular YouTube and social media thumbnails</li>
          </ul>

          <h2>Features</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>100% free, no watermarks, no signups</li>
            <li>All processing in your browser — your images stay private</li>
            <li>High-quality PNG / WebP / JPEG export</li>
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
              <a href="/shapes/heart" className="btn btn-ghost btn-sm">Heart</a>
              <a href="/shapes/star" className="btn btn-ghost btn-sm">Star</a>
              <a href="/shapes/hexagon" className="btn btn-ghost btn-sm">Hexagon</a>
              <a href="/shapes/triangle" className="btn btn-ghost btn-sm">Triangle</a>
              <a href="/shapes/diamond" className="btn btn-ghost btn-sm">Diamond</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
