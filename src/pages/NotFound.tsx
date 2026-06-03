import { useEffect } from 'react';

export function NotFoundPage({ onNavigate }: { onNavigate: (r: string) => void }) {
  useEffect(() => {
    document.title = '404 — Image Shape Changer';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Page not found. Image Shape Changer is a free image shape changer and masking studio that runs 100% in your browser.');
  }, []);

  return (
    <main>
      <section className="page-section">
        <div className="container" style={{ textAlign: 'center', paddingTop: 80 }}>
          <div style={{ fontSize: 96, fontWeight: 900, lineHeight: 1, color: 'var(--color-accent)', marginBottom: 16 }}>404</div>
          <h1 className="display-lg" style={{ marginBottom: 12 }}>Page not found.</h1>
          <p className="text-muted" style={{ fontSize: 18, maxWidth: 480, margin: '0 auto 32px' }}>
            The page you're looking for doesn't exist or has been moved.
          </p>
          <button className="btn btn-primary" onClick={() => onNavigate('/')}>
            Go home
          </button>
        </div>
      </section>
    </main>
  );
}
