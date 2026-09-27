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
      // Title — kept short (no brand suffix) to prevent SERP truncation
      document.title = `${found.title} | Change Image Shape`;
      const setAttr = (sel: string, attr: string, val: string) => {
        const el = document.querySelector(sel);
        if (el) el.setAttribute(attr, val);
      };
      const url = `https://changeimageshape.com/blog/${found.slug}`;
      setAttr('meta[name="description"]', 'content', found.desc);
      setAttr('link[rel="canonical"]', 'href', url);
      setAttr('meta[property="og:title"]', 'content', found.title);
      setAttr('meta[property="og:description"]', 'content', found.desc);
      setAttr('meta[property="og:url"]', 'content', url);
      setAttr('meta[name="twitter:title"]', 'content', found.title);
      setAttr('meta[name="twitter:description"]', 'content', found.desc);

      // Remove stale schema from previous post navigation
      document.getElementById('blogpost-schema')?.remove();
      document.getElementById('blogpost-breadcrumb-schema')?.remove();

      // BlogPosting schema
      const script = document.createElement('script');
      script.id = 'blogpost-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: found.title,
        description: found.desc,
        datePublished: found.date,
        dateModified: found.date,
        url,
        author: {
          '@type': 'Person',
          name: 'Gobinda Adhikari',
          url: 'https://changeimageshape.com/about',
          sameAs: ['https://github.com/gobinda3113', 'https://gobindaadhikari.com.np/'],
        },
        publisher: {
          '@type': 'Organization',
          name: 'Change Image Shape',
          url: 'https://changeimageshape.com',
          logo: { '@type': 'ImageObject', url: 'https://changeimageshape.com/favicon-192x192.png' },
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        image: 'https://changeimageshape.com/og-image.webp',
        inLanguage: 'en-US',
      });
      document.head.appendChild(script);

      // BreadcrumbList schema for blog posts
      const breadcrumbScript = document.createElement('script');
      breadcrumbScript.id = 'blogpost-breadcrumb-schema';
      breadcrumbScript.type = 'application/ld+json';
      breadcrumbScript.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://changeimageshape.com/' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://changeimageshape.com/blog' },
          { '@type': 'ListItem', position: 3, name: found.title, item: url },
        ],
      });
      document.head.appendChild(breadcrumbScript);
    }
    // Cleanup schemas on unmount / slug change
    return () => {
      document.getElementById('blogpost-schema')?.remove();
      document.getElementById('blogpost-breadcrumb-schema')?.remove();
    };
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
          {/* Breadcrumb nav */}
          <nav aria-label="Breadcrumb" style={{ marginBottom: 24 }}>
            <ol style={{ listStyle: 'none', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--color-text-muted)', flexWrap: 'wrap' }}>
              <li><a href="/" style={{ color: 'var(--color-text-muted)' }}>Home</a></li>
              <li style={{ margin: '0 2px', color: 'var(--color-text-subtle)' }}>/</li>
              <li><a href="/blog" style={{ color: 'var(--color-text-muted)' }}>Blog</a></li>
              <li style={{ margin: '0 2px', color: 'var(--color-text-subtle)' }}>/</li>
              <li aria-current="page" style={{ color: 'var(--color-text)', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 260 }}>{post.title}</li>
            </ol>
          </nav>

          <div className="meta" style={{ marginBottom: 12, fontSize: 13, color: 'var(--color-text-subtle)' }}>
            <span>{post.date}</span>
            <span style={{ margin: '0 8px' }}>·</span>
            <span>{post.readTime}</span>
            <span style={{ margin: '0 8px' }}>·</span>
            <span>By <a href="/about" style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>Gobinda Adhikari</a></span>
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
              Written by <a href="/about" style={{ color: 'var(--color-text)', fontWeight: 600 }}>Gobinda Adhikari</a>
            </div>
            <a href="/blog" style={{ fontSize: 14, color: 'var(--color-accent)', fontWeight: 500 }}>← All articles</a>
          </div>
        </div>
      </article>
    </main>
  );
}
