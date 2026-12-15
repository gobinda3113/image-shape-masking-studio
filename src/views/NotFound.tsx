import { useEffect } from 'react';
import { navigateTo } from '../nav';

export function NotFoundPage({ onNavigate }: { onNavigate?: (r: string) => void }) {
  const go = onNavigate ?? navigateTo;
  useEffect(() => {
    document.title = '404 — Change Image Shape';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Page not found. Change Image Shape is a free image shape changer and masking studio that runs 100% in your browser.');
  }, []);

  return (
    <main>
      <section className="page-section">
        <div className="container" style={{ textAlign: 'center', paddingTop: 80 }}>
          <div style={{ fontSize: 96, fontWeight: 800, lineHeight: 1, color: 'var(--color-accent)', marginBottom: 16 }}>404</div>
          <h1 className="display-lg" style={{ marginBottom: 12 }}>Page not found.</h1>
          <p className="text-muted" style={{ fontSize: 18, maxWidth: 480, margin: '0 auto 32px' }}>
            The page you're looking for doesn't exist or has been moved.
          </p>
          <a href="/" className="btn btn-primary" onClick={(e) => { e.preventDefault(); go('/'); }}>
            Go home
          </a>
        </div>
      </section>
    </main>
  );
}
