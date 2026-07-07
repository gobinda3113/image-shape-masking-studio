import { useEffect } from 'react';
import { POSTS } from './data';

export function BlogIndex() {
  useEffect(() => {
    document.title = 'Free Image Cropping & Shape Masking Tutorials | Change Image Shape';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Learn how to crop images into shapes, create transparent backgrounds, and master image masking with our free guides and tutorials.');
  }, []);

  return (
    <main>
      <section className="page-section">
        <div className="container">
          <div style={{ maxWidth: 720, marginBottom: 48 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Blog</div>
            <h1 className="display-lg" style={{ marginBottom: 16 }}>Image Shape Masking & Cropping Guides</h1>
            <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6 }}>
              Tutorials, comparisons, and tips for getting the most out of image shape masking.
            </p>
          </div>

          <div className="tutorial-grid">
            {POSTS.map(p => (
              <a key={p.slug} href={`/blog/${p.slug}`} className="tutorial-card">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="meta">
                  <span>{p.date}</span>
                  <span>{p.readTime}</span>
                </div>
              </a>
            ))}
          </div>

          <div style={{ marginTop: 56, borderTop: '1px solid var(--color-border)', paddingTop: 40 }}>
            <h2 className="display-md" style={{ marginBottom: 20, textAlign: 'center' }}>Popular Tools</h2>
            <div className="feature-grid" style={{ maxWidth: 640, marginInline: 'auto' }}>
              <a href="/tools/make-logo-circle" className="feature-card" style={{ textDecoration: 'none', color: 'inherit' }}>
                <h3>Circle Logo Maker</h3>
                <p className="text-muted">Turn any logo into a round icon. Export as transparent PNG at the perfect size.</p>
              </a>
              <a href="/tools/crop-image-circle-profile-picture" className="feature-card" style={{ textDecoration: 'none', color: 'inherit' }}>
                <h3>Circle Profile Picture</h3>
                <p className="text-muted">Crop any photo into a circular avatar for Instagram, LinkedIn, Twitter, and more.</p>
              </a>
              <a href="/tools/discord-avatar-size" className="feature-card" style={{ textDecoration: 'none', color: 'inherit' }}>
                <h3>Discord Avatar</h3>
                <p className="text-muted">Create a 512×512 px circle avatar ready for Discord. Transparent background included.</p>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
