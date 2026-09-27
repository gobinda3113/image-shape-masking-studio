import { useState, useEffect, useCallback, useRef } from 'react';
import { CloseIcon } from '../Icons';

export * from './learn/data';
import { TUTORIALS, TUTORIAL_SLUGS, Tutorial } from './learn/data';


export function TutorialContent({ tutorial }: { tutorial: Tutorial }) {
  return (
    <div className="blog-content">
      {tutorial.content.map((step, i) => (
        <div key={i}>
          <h4>{step.heading}</h4>
          <p>{step.text}</p>
        </div>
      ))}
      {tutorial.tip && (
        <div className="tip">{tutorial.tip}</div>
      )}
    </div>
  );
}

export function LearnPage() {
  const [activeTutorial, setActiveTutorial] = useState<Tutorial | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const open = useCallback((t: Tutorial) => {
    setActiveTutorial(t);
  }, []);

  const close = useCallback(() => {
    setActiveTutorial(null);
  }, []);

  useEffect(() => {
    if (activeTutorial) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = `${scrollbarWidth}px`;
      document.documentElement.style.overflow = 'hidden';
      const handleKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') close();
      };
      document.addEventListener('keydown', handleKey);
      return () => {
        document.removeEventListener('keydown', handleKey);
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
        document.documentElement.style.overflow = '';
      };
    }
  }, [activeTutorial, close]);

  useEffect(() => {
    const existing = document.getElementById('howto-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'howto-schema';
      script.type = 'application/ld+json';
      const schemas = TUTORIALS.map(t => ({
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": t.title,
        "description": t.desc,
        "tool": { "@type": "HowToTool", "name": "Change Image Shape" },
        "step": (STEPS_BY_TUTORIAL[t.num] || []).map((s, i) => ({
          "@type": "HowToStep", "position": i + 1, "name": s.name, "text": s.text,
        })),
      }));
      script.textContent = JSON.stringify(schemas);
      document.head.appendChild(script);
    }
  }, []);

  return (
    <main>
      <section className="page-section">
        <div className="container">
          <div style={{ maxWidth: 720, marginBottom: 48 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Learn</div>
            <h1 className="display-lg" style={{ marginBottom: 16 }}>Tutorials & guides.</h1>
            <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6 }}>
              Short, focused lessons to help you go from upload to export. No fluff.
            </p>
          </div>

          <div className="tutorial-grid">
            {TUTORIALS.map(t => {
              const slug = Object.entries(TUTORIAL_SLUGS).find(([, v]) => v === t)?.[0] ?? '';
              return (
                <a
                  key={t.num}
                  href={slug ? `/learn/${slug}` : '#'}
                  className="tutorial-card"
                  onClick={(e) => { if (slug) { e.preventDefault(); open(t); } }}
                  role="article"
                >
                  <div className="num">{t.num} · {t.level}</div>
                  <h3>{t.shortTitle || t.title}</h3>
                  <p>{t.desc}</p>
                  <div className="meta">
                    <span>{t.time}</span>
                  </div>
                </a>
              );
            })}
          </div>

          <div style={{ marginTop: 56, borderTop: '1px solid var(--color-border)', paddingTop: 40 }}>
            <h2 className="display-md" style={{ marginBottom: 20, textAlign: 'center' }}>Related Tools</h2>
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

      {activeTutorial && (
        <div
          className="tutorial-overlay"
          onClick={(e) => { if (e.target === e.currentTarget) close(); }}
          role="dialog"
          aria-modal="true"
          aria-label={activeTutorial.shortTitle || activeTutorial.title}
        >
          <div className="tutorial-modal" ref={modalRef}>
            <button className="tutorial-modal-close" onClick={close} aria-label="Close tutorial">
              <CloseIcon size={18} />
            </button>
            <div className="tutorial-modal-header">
              <div className="num">{activeTutorial.num} · {activeTutorial.level} · {activeTutorial.time}</div>
              <h2>{activeTutorial.shortTitle || activeTutorial.title}</h2>
              <p className="desc">{activeTutorial.desc}</p>
            </div>
            <div className="tutorial-modal-body">
              {activeTutorial.content.map((step, i) => (
                <div key={i}>
                  <h4>{step.heading}</h4>
                  <p>{step.text}</p>
                </div>
              ))}
              {activeTutorial.tip && (
                <div className="tip">💡 {activeTutorial.tip}</div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
