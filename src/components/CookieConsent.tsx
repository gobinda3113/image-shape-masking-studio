import { useEffect, useState } from 'react';
import { useConsent } from '../hooks';

function hasCertifiedCmp(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window as unknown as { __tcfapi?: unknown; googlefc?: unknown };
  return Boolean(w.__tcfapi || w.googlefc);
}

export function CookieConsent() {
  const { consent, grantAll, rejectAll } = useConsent();
  const [showFallback, setShowFallback] = useState(false);

  useEffect(() => {
    if (consent !== null || hasCertifiedCmp()) {
      setShowFallback(false);
      return;
    }
    const timer = window.setTimeout(() => {
      if (!hasCertifiedCmp()) {
        setShowFallback(true);
      }
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [consent]);

  if (consent !== null || !showFallback) return null;

  return (
    <div
      className="cookie-consent-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Cookie consent"
    >
      <div className="cookie-consent-banner">
        <div className="cookie-consent-content">
          <strong style={{ fontSize: 15 }}>We value your privacy</strong>
          <p>
            We use cookies and similar technologies to provide and improve our service, personalize content and ads, and analyze traffic. You can choose to accept all or reject non-essential cookies.{' '}
            <a href="/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
          </p>
        </div>
        <div className="cookie-consent-actions">
          <button className="btn btn-outline btn-sm" onClick={rejectAll}>
            Reject All
          </button>
          <button className="btn btn-primary btn-sm" onClick={grantAll}>
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
