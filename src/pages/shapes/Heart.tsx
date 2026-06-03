import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';

const SHAPE_PATH = 'M50,85 C50,85 10,55 10,30 C10,15 22,8 32,8 C40,8 47,12 50,20 C53,12 60,8 68,8 C78,8 90,15 90,30 C90,55 50,85 50,85 Z';

export function HeartShapePage() {
  useEffect(() => {
    document.title = 'Heart Shape Image Editor — Crop Photos into Hearts Free';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Free online heart shape photo editor. Crop your images into beautiful hearts for Valentine\'s, weddings, and social media. No signup needed.');

    const existing = document.getElementById('shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Heart Shape Image Editor",
        "description": "Free tool to crop images into heart shapes",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://imageshapechanger.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://imageshapechanger.com/shapes/heart" }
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
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Heart Shape Image Editor</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Transform your photos into beautiful heart shapes. Perfect for Valentine&apos;s Day, weddings, and romantic social media posts.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-danger)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 100 100" width="80%" height="80%">
                <path d={SHAPE_PATH} fill="white" opacity="0.9" />
              </svg>
            </div>
            <div>
              <a href="/editor?shape=heart" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }}>
                Crop to Heart <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>How to Crop an Image into a Heart</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Upload your photo</strong> — drag and drop any image onto the canvas</li>
            <li><strong>Select the heart mask</strong> — it applies automatically as your clipping shape</li>
            <li><strong>Adjust and export</strong> — resize, add effects, and download as PNG or WebP</li>
          </ol>

          <h2>Use Cases for Heart Shaped Images</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Valentine&apos;s Day Cards</strong> — romantic photo collages and gifts</li>
            <li><strong>Wedding Decor</strong> — heart-shaped guest photos and signage</li>
            <li><strong>Social Media</strong> — Instagram stories and profile pictures for personal brands</li>
            <li><strong>Photography</strong> — artistic heart-shaped prints and albums</li>
          </ul>

          <h2>Features</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Completely free with no watermarks</li>
            <li>100% client-side processing — your photos stay private</li>
            <li>Export with transparent or colored backgrounds</li>
            <li>Add borders, glow effects, and drop shadows</li>
            <li>Batch process multiple images</li>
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
