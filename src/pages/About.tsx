const STACK = [
  { name: 'React 19', desc: 'UI framework' },
  { name: 'TypeScript', desc: 'Type safety' },
  { name: 'Canvas 2D API', desc: 'Rendering' },
  { name: 'Canvas API', desc: 'Downloads' },
  { name: 'JSZip', desc: 'Batch exports' },
  { name: 'Tailwind CSS', desc: 'Styling' },
];

export function AboutPage() {
  return (
    <main>
      <section className="page-section">
        <div className="container">
          <div className="about-hero" style={{ maxWidth: 820 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>About</div>
            <h1 className="display-lg">
              A small tool with a <span style={{ color: 'var(--color-accent)', fontStyle: 'italic', fontWeight: 400 }}>big principle:</span> your images are yours.
            </h1>
          </div>

          <div className="about-content">
            <div>
              <h2>Mission</h2>
              <p>
                Image Shape Changer exists because powerful image editing shouldn't require uploading your photos
                to a stranger's server. We believe in <strong>local-first software</strong> — the kind that
                works fast, works offline, and works without watching you.
              </p>
              <p>
                Every shape mask, every adjustment, every export — all happens in your browser, between you
                and your device. Nothing leaves. No analytics. No tracking. No accounts.
              </p>

              <h2 style={{ marginTop: 32 }}>Privacy</h2>
              <p>
                We collect no data. There is no backend. There is no analytics endpoint. The application
                is a static bundle of HTML, CSS, and JavaScript that runs in your browser. Once loaded,
                you could turn off your internet and most features would still work.
              </p>
            </div>

            <div>
              <h2>Built with</h2>
              <p>An intentionally minimal stack — favoring web standards over heavy abstractions.</p>
              <div className="stack-grid">
                {STACK.map(s => (
                  <div key={s.name} className="stack-item">
                    <div className="name">{s.name}</div>
                    <div className="desc">{s.desc}</div>
                  </div>
                ))}
              </div>

              <h2 style={{ marginTop: 32 }}>Design</h2>
              <p>
                The visual language draws from editorial publishing and Awwwards-honored portfolios:
                generous whitespace, restrained color, confident typography. Every element should feel
                deliberate — never decorative.
              </p>
            </div>
          </div>

          <div style={{ marginTop: 60, padding: 32, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 16, maxWidth: 720 }}>
            <h2 style={{ fontSize: 20, marginBottom: 12 }}>Open & honest</h2>
            <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>
              If you spot a bug, have an idea, or want to suggest a shape — feedback shapes (pun intended)
              the roadmap. This is a tool built for makers, by makers.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
