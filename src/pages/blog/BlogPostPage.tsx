import { useEffect, useState } from 'react';
import { POSTS, BlogPost } from './data';
import { getShapeById } from '../../shapes';

interface Props {
  slug: string;
}

export function BlogPostPage({ slug }: Props) {
  const [post, setPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    const found = POSTS.find(p => p.slug === slug);
    setPost(found || null);
    if (found) {
      document.title = `${found.title} — Change Image Shape`;
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl) descEl.setAttribute('content', found.desc);

      // BlogPosting schema
      const existing = document.getElementById('blogpost-schema');
      if (!existing) {
        const script = document.createElement('script');
        script.id = 'blogpost-schema';
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": found.title,
          "description": found.desc,
          "datePublished": found.date,
          "author": {
            "@type": "Person",
            "name": "Gobinda",
            "url": "https://changeimageshape.com/about"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Change Image Shape",
            "url": "https://changeimageshape.com"
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": `https://changeimageshape.com/blog/${found.slug}`
          }
        });
        document.head.appendChild(script);
      }
    }
  }, [slug]);

  if (!post) {
    return (
      <main>
        <section className="page-section" style={{ textAlign: 'center', paddingTop: 80 }}>
          <h1>Post not found</h1>
          <p className="text-muted" style={{ marginTop: 8 }}>
            <a href="/blog">Back to blog →</a>
          </p>
        </section>
      </main>
    );
  }

  return (
    <main>
      <article className="page-section">
        <div className="container" style={{ maxWidth: 720 }}>
          <a href="/blog" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 24, fontSize: 15, color: 'var(--color-accent)', textDecoration: 'none', fontWeight: 500 }}>← Back to blog</a>
          <div className="meta" style={{ marginBottom: 12, fontSize: 13, color: 'var(--color-text-subtle)' }}>
            <span>{post.date}</span>
            <span style={{ margin: '0 8px' }}>·</span>
            <span>{post.readTime}</span>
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
        </div>
      </article>
    </main>
  );
}
