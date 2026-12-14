import { useEffect } from 'react';

export function LegalPage() {
  useEffect(() => {
    // Set canonical to /legal and mark noindex to avoid near-duplicate content with /privacy and /terms
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', 'https://changeimageshape.com/legal');
    const robotsMeta = document.querySelector('meta[name="robots"]');
    if (robotsMeta) robotsMeta.setAttribute('content', 'noindex, follow');
  }, []);

  return (
    <main>
      <section className="page-section">
        <div className="container" style={{ maxWidth: 720 }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Legal</div>
            <h1 className="display-lg" style={{ marginBottom: 12 }}>Privacy & Terms</h1>
            <p className="text-muted" style={{ fontSize: 16, lineHeight: 1.6 }}>
              Your data stays yours. We keep things simple.
            </p>
          </div>

          <div className="blog-content">
            <p style={{ fontSize: 15, lineHeight: 1.7, marginBottom: 32 }}>
              Change Image Shape is a local-first application. All image processing happens in your browser
              using Canvas APIs. We never see, store, or transmit your images.
            </p>

            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <a
                href="/privacy"
                onClick={(e) => { e.preventDefault(); window.history.pushState({}, '', '/privacy'); window.dispatchEvent(new Event('popstate')); }}
                style={{ flex: 1, minWidth: 200, padding: '24px', borderRadius: 12, border: '1px solid var(--color-border)', background: 'var(--color-bg-elevated)', textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', gap: 8 }}
              >
                <strong style={{ fontSize: 18 }}>Privacy Policy</strong>
                <span style={{ fontSize: 14, color: 'var(--color-text-muted)', lineHeight: 1.5 }}>How photos stay local in your browser, plus analytics, advertising, and your privacy rights.</span>
                <span style={{ fontSize: 13, color: 'var(--color-accent)', fontWeight: 600, marginTop: 4 }}>Read Privacy Policy →</span>
              </a>
              <a
                href="/terms"
                onClick={(e) => { e.preventDefault(); window.history.pushState({}, '', '/terms'); window.dispatchEvent(new Event('popstate')); }}
                style={{ flex: 1, minWidth: 200, padding: '24px', borderRadius: 12, border: '1px solid var(--color-border)', background: 'var(--color-bg-elevated)', textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', gap: 8 }}
              >
                <strong style={{ fontSize: 18 }}>Terms and Conditions</strong>
                <span style={{ fontSize: 14, color: 'var(--color-text-muted)', lineHeight: 1.5 }}>Rules, disclaimers, and your rights when using Change Image Shape.</span>
                <span style={{ fontSize: 13, color: 'var(--color-accent)', fontWeight: 600, marginTop: 4 }}>Read Terms and Conditions →</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
