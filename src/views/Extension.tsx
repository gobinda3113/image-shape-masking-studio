import { useEffect } from 'react';

const CWS_URL = 'https://chromewebstore.google.com/detail/change-image-shape/llmajejimookdejehnebefpgpfjbckmp';

function ChromeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="21.17" y1="8" x2="12" y2="8"/><line x1="3.95" y1="6.06" x2="8.54" y2="14"/><line x1="10.88" y1="21.94" x2="15.46" y2="14"/>
    </svg>
  );
}

export function ExtensionPage() {
  useEffect(() => {
    const existing = document.getElementById('extension-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'extension-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "name": "Chrome Extension — Change Image Shape",
            "description": "Crop images on any webpage into circles, hearts, stars, and 50+ shapes with our free Chrome extension. 100% browser-private with zero uploads.",
            "url": "https://changeimageshape.com/extension",
            "mainEntity": {
              "@type": "SoftwareApplication",
              "name": "Image Shape Editor Chrome Extension",
              "operatingSystem": "Chrome",
              "applicationCategory": "MultimediaApplication",
              "browserRequirements": "Requires Chrome 88 or later",
              "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }
            }
          },
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
              { "@type": "ListItem", "position": 2, "name": "Chrome Extension", "item": "https://changeimageshape.com/extension" }
            ]
          }
        ]
      });
      document.head.appendChild(script);
    }
  }, []);

  return (
    <main>
      <section className="page-section">
        <div className="container">
          <div style={{ maxWidth: 760, margin: '0 auto' }}>
            <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: 12 }}>Chrome Extension</div>
            <h1 className="display-lg" style={{ marginBottom: 12 }}>
              Crop images into shapes without leaving your browser tab.
            </h1>
            <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.7, marginBottom: 28, maxWidth: 640 }}>
              A lightweight Chrome extension that brings the same shape masking engine to every page you visit.
              Right-click any image, pick "Change Shape of this Image," and the editor opens with your image loaded. No uploads, no tabs to switch.
            </p>

            <a
              href={CWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '14px 22px', fontSize: 16, fontWeight: 600, borderRadius: 14, marginBottom: 40, textDecoration: 'none', maxWidth: '100%', boxSizing: 'border-box', whiteSpace: 'normal', textAlign: 'center' }}
            >
              <ChromeIcon />
              Add to Chrome — Free
            </a>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 48 }}>
              <span style={{ padding: '6px 16px', background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 24, fontSize: 14, color: 'var(--color-text-muted)' }}>Free</span>
              <span style={{ padding: '6px 16px', background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 24, fontSize: 14, color: 'var(--color-text-muted)' }}>No tracking</span>
              <span style={{ padding: '6px 16px', background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 24, fontSize: 14, color: 'var(--color-text-muted)' }}>Right-click to use</span>
              <span style={{ padding: '6px 16px', background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 24, fontSize: 14, color: 'var(--color-text-muted)' }}>Client-side only</span>
            </div>

            <h2 style={{ fontSize: 22, marginBottom: 16 }}>How it works</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 48 }}>
              <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', padding: 20, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 14 }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--color-accent)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 700, flexShrink: 0 }}>1</div>
                <div>
                  <h3 style={{ fontSize: 16, marginBottom: 4 }}>Right-click any image on any page</h3>
                  <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>The context menu shows "Change Shape of this Image." Click it and the editor opens with your image loaded.</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', padding: 20, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 14 }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--color-accent)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 700, flexShrink: 0 }}>2</div>
                <div>
                  <h3 style={{ fontSize: 16, marginBottom: 4 }}>Pick a shape and adjust</h3>
                  <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>Circle, heart, star, hexagon, or one of 45+ presets. Pan and zoom to frame the crop exactly how you want.</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', padding: 20, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 14 }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--color-accent)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 700, flexShrink: 0 }}>3</div>
                <div>
                  <h3 style={{ fontSize: 16, marginBottom: 4 }}>Download as PNG, JPEG, or WebP</h3>
                  <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>Choose your format and save the shaped image. All processing stays in your browser.</p>
                </div>
              </div>
            </div>

            <h2 style={{ fontSize: 22, marginBottom: 16 }}>What you get</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, marginBottom: 48 }}>
              {[
                { label: 'Right-click on images', desc: 'Context menu integration on any webpage. Click and edit.' },
                { label: 'Pick images from a page', desc: 'Click any image to load it into the editor.' },
                { label: 'Drag and drop', desc: 'Upload images from your computer directly.' },
                { label: '45+ shape presets', desc: 'Organized in 6 categories. Custom SVG paths too.' },
                { label: 'Zoom and pan', desc: 'Fine-tune the crop area with mouse drag and scroll.' },
                { label: 'Background options', desc: 'Transparent, solid, or custom hex color.' },
                { label: '3 formats', desc: 'PNG with transparency, JPEG, or WebP.' },
                { label: 'Privacy first', desc: 'Everything runs on your device. No data leaves.' },
              ].map(f => (
                <div key={f.label} style={{ padding: 18, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 12 }}>
                  <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>{f.label}</div>
                  <div className="text-muted" style={{ fontSize: 13, lineHeight: 1.5 }}>{f.desc}</div>
                </div>
              ))}
            </div>

            <div style={{ padding: 32, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 16, textAlign: 'center', maxWidth: 600, margin: '0 auto 32px' }}>
              <h2 style={{ fontSize: 20, marginBottom: 12 }}>The same engine, in your toolbar</h2>
              <p className="text-muted" style={{ fontSize: 15, lineHeight: 1.7, marginBottom: 24 }}>
                The extension uses the same shape masking code as the web editor. If you have used the web tool, the extension works the same way. Right-click any image and go.
              </p>
              <a
                href={CWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '14px 20px', fontSize: 15, fontWeight: 600, borderRadius: 12, textDecoration: 'none', maxWidth: '100%', boxSizing: 'border-box', whiteSpace: 'normal', textAlign: 'center' }}
              >
                <ChromeIcon />
                Download from Chrome Web Store
              </a>
            </div>

            <div style={{ padding: 24, border: '1px solid var(--color-border)', borderRadius: 12, maxWidth: 600, margin: '0 auto' }}>
              <h3 style={{ fontSize: 16, marginBottom: 8 }}>Questions?</h3>
              <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>
                The extension is free with a 3-edits-per-day limit on the free tier. Premium unlocks unlimited edits.
                All images are processed locally. The extension does not collect analytics, tracking data, or personal information beyond what you enter for premium access.
                Read the <a href="/privacy/" style={{ color: 'var(--color-accent)' }}>privacy policy</a> or <a href="/contact/" style={{ color: 'var(--color-accent)' }}>contact us</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
