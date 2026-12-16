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
  if (post.slug === 'batch-crop-multiple-images-into-shapes') {
    return (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="4" width="6.5" height="6.5" rx="1.2" />
        <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2" />
        <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2" />
        <polygon points="16.75,3.5 20.5,7.25 16.75,11 13,7.25" />
      </svg>
    );
  }
  if (post.slug === 'resize-image-online-free') {
    return (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <polyline points="14 8 16 8 16 10" />
        <polyline points="10 16 8 16 8 14" />
        <line x1="16" y1="8" x2="8" y2="16" />
      </svg>
    );
  }
  if (post.slug === 'compress-image-to-50kb') {
    return (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="4 14 10 14 10 20" />
        <polyline points="20 10 14 10 14 4" />
        <line x1="14" y1="10" x2="21" y2="3" />
        <line x1="3" y1="21" x2="10" y2="14" />
      </svg>
    );
  }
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
                <p className="text-muted">Turn any logo into a round icon. Export as transparent PNG at the perfect size.</p>
              </a>
              <a href="/tools/crop-image-circle-profile-picture/" className="feature-card" style={{ textDecoration: 'none', color: 'inherit' }}>
                <h3>Circle Profile Picture</h3>
                <p className="text-muted">Crop any photo into a circular avatar for Instagram, LinkedIn, Twitter, and more.</p>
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
