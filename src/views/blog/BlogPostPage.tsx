import { useEffect } from 'react';
import { POSTS } from './data';
import { getShapeById } from '../../shapes';

interface Props {
  slug: string;
}

export function BlogPostPage({ slug }: Props) {
  const post = POSTS.find(p => p.slug === slug) ?? null;

  useEffect(() => {
    if (post) {
      document.title = post.title;
    }
  }, [post]);

  if (!post) {
    return (
      <main>
        <section className="page-section" style={{ textAlign: 'center', paddingTop: 80 }}>
          <h1>Post not found</h1>
          <p className="text-muted" style={{ marginTop: 8 }}>
            <a href="/blog/">Back to blog →</a>
          </p>
        </section>
      </main>
    );
  }

  return (
    <main>
      <article className="page-section">
        <div className="container" style={{ maxWidth: 720 }}>
          {/* Breadcrumb nav */}
          <nav aria-label="Breadcrumb" style={{ marginBottom: 24 }}>
            <ol style={{ listStyle: 'none', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--color-text-muted)', flexWrap: 'wrap' }}>
              <li><a href="/" style={{ color: 'var(--color-text-muted)' }}>Home</a></li>
              <li style={{ margin: '0 2px', color: 'var(--color-text-subtle)' }}>/</li>
              <li><a href="/blog/" style={{ color: 'var(--color-text-muted)' }}>Blog</a></li>
              <li style={{ margin: '0 2px', color: 'var(--color-text-subtle)' }}>/</li>
              <li aria-current="page" style={{ color: 'var(--color-text)', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 260 }}>{post.title}</li>
            </ol>
          </nav>

          <div className="meta" style={{ marginBottom: 12, fontSize: 13, color: 'var(--color-text-subtle)' }}>
            <span>{post.date}</span>
            <span style={{ margin: '0 8px' }}>·</span>
            <span>{post.readTime}</span>
            <span style={{ margin: '0 8px' }}>·</span>
            <span>By <a href="/about/" style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>Gobinda Adhikari</a></span>
          </div>
          <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap', marginBottom: 40 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <h1 className="display-lg">{post.title}</h1>
              <p className="text-muted" style={{ fontSize: 17, marginTop: 12 }}>{post.desc}</p>
            </div>
            {post.shapeId && (() => {
              const shape = getShapeById(post.shapeId!);
              return shape ? (
                <svg viewBox="0 0 100 100" aria-hidden="true" style={{ width: 80, height: 80, flexShrink: 0, color: 'var(--color-accent)', opacity: 0.7, marginTop: 4 }}>
                  <path d={shape.path} fill="currentColor" />
                </svg>
              ) : null;
            })()}
          </div>
          <div className="blog-content">
            {post.content}
          </div>

          {post.related && post.related.length > 0 && (
            <div style={{ marginTop: 40, padding: 24, background: 'var(--color-bg-elevated)', borderRadius: 12 }}>
              <h3 style={{ fontSize: 16, marginBottom: 14 }}>Related tools & shapes</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {post.related.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    className="btn btn-secondary btn-sm"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Post footer */}
          <div style={{ marginTop: 48, paddingTop: 32, borderTop: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
            <div style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>
              Written by <a href="/about/" style={{ color: 'var(--color-text)', fontWeight: 600 }}>Gobinda Adhikari</a>
            </div>
            <a href="/blog/" style={{ fontSize: 14, color: 'var(--color-accent)', fontWeight: 500 }}>← All articles</a>
          </div>
        </div>
      </article>
    </main>
  );
}
