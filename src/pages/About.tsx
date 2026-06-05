import { Link } from 'react-router-dom';

export function AboutPage() {
  return (
    <main>
      <section className="page-section">
        <div className="container">
          <div className="about-hero" style={{ maxWidth: 820 }}>
            <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: 12 }}>About Us</div>
            <h1 className="display-lg">
              A small tool with a <span style={{ color: 'var(--color-accent)', fontStyle: 'italic', fontWeight: 400 }}>big principle:</span> your images are yours.
            </h1>
          </div>

          <div className="about-content">
            <div>
              <h2>Mission</h2>
              <p>
                Change Image Shape exists because powerful <Link to="/editor">image editing</Link> shouldn't require uploading your photos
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
