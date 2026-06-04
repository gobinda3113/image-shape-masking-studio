export function PrivacyPage() {
  return (
    <main>
      <section className="page-section">
        <div className="container" style={{ maxWidth: 720 }}>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Privacy</div>
          <h1 className="display-lg" style={{ marginBottom: 24 }}>Your data stays yours.</h1>
          <div style={{ fontSize: 16, lineHeight: 1.8 }}>
            <p>
              Change Image Shape is a local-first application. All image processing happens in your browser
              using Canvas APIs. We never see, store, or transmit your images.
            </p>
            <h2 style={{ marginTop: 32 }}>What we collect</h2>
            <p>Nothing. There is no backend server, no database, and no analytics endpoint. The application is a static bundle of HTML, CSS, and JavaScript.</p>
            <h2 style={{ marginTop: 32 }}>Cookies</h2>
            <p>We do not use cookies. Your theme preference (light/dark) is stored in your browser's localStorage and never transmitted.</p>
            <h2 style={{ marginTop: 32 }}>Third-party services</h2>
            <p>Google Fonts is loaded from Google's servers. Your browser may connect to Google's servers to fetch font files. No other third-party resources are loaded.</p>
            <h2 style={{ marginTop: 32 }}>Contact</h2>
            <p>If you have questions about this policy, reach out via the feedback form on our About page.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
