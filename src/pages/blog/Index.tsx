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
              <a key={p.slug} href={`/blog/${p.slug}`} className="tutorial-card" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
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

export function BlogPostLayout({ title, desc, date, readTime, slug, children }: { title: string; desc: string; date: string; readTime: string; slug?: string; children: React.ReactNode }) {
  useEffect(() => {
    document.title = `${title} — Image Shape Changer`;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', desc);

    // Inject BlogPosting + BreadcrumbList schemas
    const existing = document.getElementById('blog-schema');
    if (existing) existing.remove();

    const script = document.createElement('script');
    script.id = 'blog-schema';
    script.type = 'application/ld+json';
    const url = slug
      ? `https://imageshapechanger.com/blog/${slug}`
      : 'https://imageshapechanger.com/blog';
    script.textContent = JSON.stringify([
      {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": title,
        "description": desc,
        "datePublished": new Date(date).toISOString(),
        "dateModified": new Date(date).toISOString(),
        "author": {
          "@type": "Organization",
          "name": "Image Shape Changer",
          "url": "https://imageshapechanger.com"
        },
        "publisher": {
          "@type": "Organization",
          "name": "Image Shape Changer",
          "logo": {
            "@type": "ImageObject",
            "url": "https://imageshapechanger.com/og-image.png"
          }
        },
        "image": "https://imageshapechanger.com/og-image.png",
        "mainEntityOfPage": { "@type": "WebPage", "@id": url },
        "url": url
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://imageshapechanger.com/" },
          { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://imageshapechanger.com/blog" },
          { "@type": "ListItem", "position": 3, "name": title, "item": url }
        ]
      }
    ]);
    document.head.appendChild(script);

    return () => {
      const el = document.getElementById('blog-schema');
      if (el) el.remove();
    };
  }, [title, desc, date, slug]);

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
