import { useEffect } from 'react';

const POSTS = [
  {
    slug: 'crop-image-to-circle',
    title: 'How to Crop an Image into a Circle — Free Online Tool',
    desc: 'Learn how to crop any photo into a perfect circle using our free browser-based tool. No uploads, no signups, completely private.',
    date: 'June 3, 2026',
    readTime: '3 min read',
  },
  {
    slug: 'transparent-background',
    title: 'How to Make an Image Background Transparent — Free Guide',
    desc: 'A complete guide to creating transparent background images. Export PNG and WebP with alpha channels using Image Shape Changer.',
    date: 'June 3, 2026',
    readTime: '4 min read',
  },
  {
    slug: 'free-image-shape-editor',
    title: 'Best Free Image Shape Editors — A Complete Comparison',
    desc: 'Compare the top free tools for cropping images into shapes. Circle, heart, star, hexagon, and custom SVG support compared.',
    date: 'June 3, 2026',
    readTime: '4 min read',
  },
];

export function BlogIndex() {
  useEffect(() => {
    document.title = 'Blog — Image Shape Changer';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Learn how to crop images into shapes, create transparent backgrounds, and master image masking with our free guides and tutorials.');
  }, []);

  return (
    <main>
      <section className="page-section">
        <div className="container">
          <div style={{ maxWidth: 720, marginBottom: 48 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Blog</div>
            <h1 className="display-lg" style={{ marginBottom: 16 }}>Guides & resources.</h1>
            <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6 }}>
              Tutorials, comparisons, and tips for getting the most out of image shape masking.
            </p>
          </div>

          <div className="tutorial-grid">
            {POSTS.map(p => (
              <article key={p.slug} className="tutorial-card" style={{ cursor: 'pointer' }} onClick={() => window.location.href = `/blog/${p.slug}`}>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="meta">
                  <span>{p.date}</span>
                  <span>{p.readTime}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export function BlogPostLayout({ title, desc, date, readTime, children }: { title: string; desc: string; date: string; readTime: string; children: React.ReactNode }) {
  useEffect(() => {
    document.title = `${title} — Image Shape Changer`;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', desc);
  }, [title, desc]);

  return (
    <main>
      <article className="page-section">
        <div className="container" style={{ maxWidth: 720 }}>
          <div style={{ marginBottom: 32 }}>
            <a href="/blog" style={{ color: 'var(--color-text-muted)', fontSize: 14, textDecoration: 'underline', marginBottom: 8, display: 'inline-block' }}>← Back to Blog</a>
            <h1 className="display-md" style={{ marginBottom: 12 }}>{title}</h1>
            <div className="meta" style={{ fontSize: 14 }}>
              <span>{date}</span>
              <span>{readTime}</span>
            </div>
          </div>
          <div style={{ fontSize: 16, lineHeight: 1.8 }}>
            {children}
          </div>
        </div>
      </article>
    </main>
  );
}
