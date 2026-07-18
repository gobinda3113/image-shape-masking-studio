import { useConsent } from '../hooks';

export function CookieConsent() {
  const { consent, grantAll, rejectAll } = useConsent();
  if (consent !== null) return null;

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
