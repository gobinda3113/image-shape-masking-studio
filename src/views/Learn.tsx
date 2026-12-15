import { useState, useEffect, useCallback, useRef } from 'react';
import { CloseIcon } from '../Icons';

export * from './learn/data';
import { TUTORIALS, TUTORIAL_SLUGS, Tutorial } from './learn/data';


function renderLearnIcon(num: string) {
  switch (num) {
    case '01':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="7 5 19 12 7 19 7 5" />
        </svg>
      );
    case '02':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="8" cy="8" r="3.5" />
          <rect x="13.5" y="4.5" width="6.5" height="6.5" rx="1.2" />
          <polygon points="8,13.5 12,20 4,20" />
          <polygon points="16.75,13 20.5,16.75 16.75,20.5 13,16.75" />
        </svg>
      );
    case '03':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="4" y1="7" x2="20" y2="7" />
          <circle cx="9" cy="7" r="2" fill="var(--color-bg-elevated)" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <circle cx="15" cy="12" r="2" fill="var(--color-bg-elevated)" />
          <line x1="4" y1="17" x2="20" y2="17" />
          <circle cx="11" cy="17" r="2" fill="var(--color-bg-elevated)" />
        </svg>
      );
    case '04':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="4" />
          <rect x="8" y="8" width="8" height="8" rx="2" />
        </svg>
      );
    case '05':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3L3 8l9 5 9-5-9-5z" />
          <path d="M3 13l9 5 9-5" />
          <path d="M3 17.5l9 5 9-5" />
        </svg>
      );
    case '06':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <line x1="12" y1="3" x2="12" y2="5" />
          <line x1="12" y1="19" x2="12" y2="21" />
          <line x1="3" y1="12" x2="5" y2="12" />
          <line x1="19" y1="12" x2="21" y2="12" />
        </svg>
      );
    case '07':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="6" width="13" height="14" rx="2" />
          <path d="M8 6V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3" />
        </svg>
      );
    case '08':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 4v11" />
          <polyline points="7.5 10.5 12 15 16.5 10.5" />
          <path d="M4 19h16" />
        </svg>
      );
    default:
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7z" />
        </svg>
      );
  }
}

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
        "step": (t.content || []).map((s, i) => ({
          "@type": "HowToStep", "position": i + 1, "name": s.heading, "text": s.text,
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
                  href={slug ? `/learn/${slug}/` : '#'}
                  className="tutorial-card"
                  onClick={(e) => { if (slug) { e.preventDefault(); open(t); } }}
                  role="article"
                >
                  <div className="tutorial-card-top">
                    <span className="tutorial-card-pill">{t.num} · {t.level}</span>
                    <span className="tutorial-card-icon">{renderLearnIcon(t.num)}</span>
                  </div>
                  <h3>{t.shortTitle || t.title}</h3>
                  <p>{t.desc}</p>
                  <div className="meta">
                    <span>{t.time}</span>
                    <span className="card-read">Read →</span>
                  </div>
                </a>
              );
            })}
          </div>

          <div className="tools-section-band">
            <div className="learn-tools-head">
              <div className="eyebrow" style={{ marginBottom: 8 }}>Tools</div>
              <h2 className="display-md" style={{ marginBottom: 8 }}>Related Tools</h2>
              <p className="text-muted" style={{ fontSize: 15 }}>
                Jump straight into our free browser-based shape tools.
              </p>
            </div>
            <div className="tutorial-grid">
              {[
                {
                  href: '/tools/make-logo-circle/',
                  title: 'Circle Logo Maker',
                  desc: 'Turn any logo into a round icon. Export as transparent PNG at the perfect size.',
                  icon: (
                    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                      <circle cx="12" cy="12" r="8" />
                      <circle cx="12" cy="12" r="4" />
                    </svg>
                  ),
                },
                {
                  href: '/tools/crop-image-circle-profile-picture/',
                  title: 'Circle Profile Picture',
                  desc: 'Crop any photo into a circular avatar for Instagram, LinkedIn, Twitter, and more.',
                  icon: (
                    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <circle cx="12" cy="9.5" r="2.8" />
                      <path d="M7.5 18.2c1-2.1 2.7-3.2 4.5-3.2s3.5 1.1 4.5 3.2" />
                    </svg>
                  ),
                },
                {
                  href: '/tools/discord-avatar-size/',
                  title: 'Discord Avatar',
                  desc: 'Create a 512×512 px circle avatar ready for Discord. Transparent background included.',
                  icon: (
                    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M7.5 7.5A12 12 0 0 1 16.5 7.5l1.5 7.5a8 8 0 0 1-3.5 2l-1-1.8M7.5 7.5L6 15a8 8 0 0 0 3.5 2l1-1.8" />
                      <circle cx="9.5" cy="12" r="1" fill="currentColor" />
                      <circle cx="14.5" cy="12" r="1" fill="currentColor" />
                    </svg>
                  ),
                },
              ].map((tool) => (
                <a key={tool.href} href={tool.href} className="tutorial-card learn-tool-card">
                  <div className="tutorial-card-top">
                    <span className="tutorial-card-icon">{tool.icon}</span>
                  </div>
                  <h3>{tool.title}</h3>
                  <p>{tool.desc}</p>
                  <div className="meta">
                    <span className="card-read">Open tool →</span>
                  </div>
                </a>
              ))}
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
          <div className="tutorial-modal flex flex-col" ref={modalRef}>
            <div className="tutorial-modal-header shrink-0">
              <div className="tutorial-modal-header-main">
                <div className="num">{activeTutorial.num} · {activeTutorial.level} · {activeTutorial.time}</div>
                <h2>{activeTutorial.shortTitle || activeTutorial.title}</h2>
                <p className="desc">{activeTutorial.desc}</p>
              </div>
              <button className="tutorial-modal-close shrink-0" onClick={close} aria-label="Close tutorial">
                <CloseIcon size={18} />
              </button>
            </div>
            <div className="tutorial-modal-body flex-1 overflow-y-auto">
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
