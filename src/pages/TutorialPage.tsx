import { useEffect } from 'react';
import { getTutorialBySlug, TutorialContent } from './Learn';

interface Props {
  slug: string;
}

export function TutorialPage({ slug }: Props) {
  const tutorial = getTutorialBySlug(slug);

  useEffect(() => {
    if (tutorial) {
      document.title = `${tutorial.title} — Change Image Shape`;
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl) descEl.setAttribute('content', tutorial.desc);

      const existing = document.getElementById('tutorial-schema');
      if (!existing) {
        const script = document.createElement('script');
        script.id = 'tutorial-schema';
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TechArticle",
          "headline": tutorial.title,
          "description": tutorial.desc,
          "image": "https://changeimageshape.com/og-image.webp?v=3",
          "proficiencyLevel": tutorial.level,
          "timeRequired": tutorial.time,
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
            "@id": `https://changeimageshape.com/learn/${slug}`
          }
        });
        document.head.appendChild(script);
      }
    }
  }, [tutorial]);

  if (!tutorial) {
    return (
      <main>
        <section className="page-section" style={{ textAlign: 'center', paddingTop: 80 }}>
          <h1>Tutorial not found</h1>
          <p className="text-muted" style={{ marginTop: 8 }}>
            <a href="/learn">Back to tutorials →</a>
          </p>
        </section>
      </main>
    );
  }

  return (
    <main>
      <section className="page-section">
        <div className="container" style={{ maxWidth: 720 }}>
          <a href="/learn" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 24, fontSize: 15, color: 'var(--color-accent)', textDecoration: 'none', fontWeight: 500 }}>← Back to tutorials</a>
          <div className="eyebrow" style={{ marginBottom: 12 }}>{tutorial.num} · {tutorial.level} · {tutorial.time}</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>{tutorial.title}</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, marginBottom: 32 }}>{tutorial.desc}</p>
          <TutorialContent tutorial={tutorial} />
        </div>
      </section>
    </main>
  );
}
