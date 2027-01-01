import { useEffect } from 'react';
import { POSTS, BlogPost } from './data';
import { getShapeById } from '../../shapes';

const MONTH_ABBR: Record<string, string> = {
  January: 'Jan',
  February: 'Feb',
  August: 'Aug',
  September: 'Sep',
  October: 'Oct',
  November: 'Nov',
  December: 'Dec',
};

function formatShortDate(date: string): string {
  return date.replace(/^[A-Za-z]+/, (m) => MONTH_ABBR[m] || m);
}

function getBlogBadge(slug: string): string {
  if (
    slug.includes('-vs-') ||
    slug.includes('without-cutting') ||
    slug.includes('free-image-shape-editor') ||
    slug.includes('best-image-shape')
  ) {
    return 'Comparison';
  }
  if (
    slug.startsWith('batch-') ||
    slug.includes('passport') ||
    slug === 'geometric-shapes' ||
    slug === 'image-shape-changer'
  ) {
    return 'Guide';
  }
  return 'Tutorial';
}

function renderCardIcon(post: BlogPost) {
  const shape = post.shapeId ? getShapeById(post.shapeId) : null;
  if (shape) {
    return (
      <svg viewBox="0 0 100 100" width="20" height="20" aria-hidden="true">
        <path
          d={shape.path}
          fill="none"
          stroke="currentColor"
          strokeWidth="7.5"
          strokeLinejoin="round"
          fillRule={post.shapeId === 'ring' ? 'evenodd' : undefined}
        />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="3" />
    </svg>
  );
}

export function BlogIndex() {
  useEffect(() => {
    document.title = 'Free Image Cropping & Shape Masking Tutorials';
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
              <a key={p.slug} href={`/blog/${p.slug}/`} className="tutorial-card">
                <img className="tutorial-card-thumb" src={p.image} alt="" width="960" height="540" loading="lazy" decoding="async" />
                <div className="tutorial-card-top">
                  <span className="tutorial-card-pill">{getBlogBadge(p.slug)}</span>
                  <span className="tutorial-card-icon">{renderCardIcon(p)}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="meta">
                  <span>{formatShortDate(p.date)} · {p.readTime}</span>
                  <span className="card-read">Read →</span>
                </div>
              </a>
            ))}
          </div>

          <div style={{ marginTop: 56, borderTop: '1px solid var(--color-border)', paddingTop: 40 }}>
            <h2 className="display-md" style={{ marginBottom: 20, textAlign: 'center' }}>Popular Tools</h2>
            <div className="feature-grid" style={{ maxWidth: 640, marginInline: 'auto' }}>
              <a href="/tools/make-logo-circle/" className="feature-card" style={{ textDecoration: 'none', color: 'inherit' }}>
                <h3>Circle Logo Maker</h3>
                <p className="text-muted">Turn any logo into a round icon. Export as transparent PNG or SVG at the perfect size.</p>
              </a>
              <a href="/tools/cut-out-shape-from-image/" className="feature-card" style={{ textDecoration: 'none', color: 'inherit' }}>
                <h3>Cut Out Shape Tool</h3>
                <p className="text-muted">Cut photos into circles, hearts, stars, and custom shapes with transparent backgrounds.</p>
              </a>
              <a href="/tools/discord-avatar-size/" className="feature-card" style={{ textDecoration: 'none', color: 'inherit' }}>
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
