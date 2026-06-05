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
        </div>
      </section>
    </main>
  );
}
