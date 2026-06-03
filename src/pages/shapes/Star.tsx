import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';

function starPath(points: number): string {
  const coords: string[] = [];
  const step = Math.PI / points;
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? 48 : 22;
    const a = -Math.PI / 2 + i * step;
    coords.push(`${(50 + Math.cos(a) * r).toFixed(2)},${(50 + Math.sin(a) * r).toFixed(2)}`);
  }
  return `M${coords[0]}L${coords.slice(1).join('L')}Z`;
}

const SHAPE_PATH = starPath(5);

export function StarShapePage() {
  useEffect(() => {
    document.title = 'Star Shape Image Editor — Crop Photos into Stars Free';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Free online star shape photo editor. Crop your images into star shapes for Instagram, thumbnails, stickers, and more. 100% free and private.');

    const existing = document.getElementById('shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Star Shape Image Editor",
        "description": "Free tool to crop images into star shapes",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://imageshapechanger.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://imageshapechanger.com/shapes/star" }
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
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Star Shape Image Editor</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Crop your photos into beautiful star shapes. Ideal for highlights, badges, stickers, and standout social media content.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-warning)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 100 100" width="80%" height="80%">
                <path d={SHAPE_PATH} fill="white" opacity="0.9" />
              </svg>
            </div>
            <div>
              <a href="/editor?shape=star" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }}>
                Crop to Star <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>How to Crop an Image into a Star</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Upload your image</strong> — JPG, PNG, or WebP files supported</li>
            <li><strong>Apply the star mask</strong> — it clips your photo into a perfect star shape</li>
            <li><strong>Fine-tune and export</strong> — adjust position, add effects, and download</li>
          </ol>

          <h2>Use Cases for Star Shaped Images</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Instagram Highlights</strong> — star-shaped cover icons for story highlights</li>
            <li><strong>Badges & Awards</strong> — achievement badges, certificates, and recognitions</li>
            <li><strong>Kids Content</strong> — fun star-shaped photos for children&apos;s projects</li>
            <li><strong>Stickers & Embellishments</strong> — digital stickers for messaging and design</li>
          </ul>

          <h2>Features</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Free to use with no limits or watermarks</li>
            <li>Browser-based processing — nothing uploaded to any server</li>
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
