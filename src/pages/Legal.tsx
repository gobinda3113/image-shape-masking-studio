export function LegalPage() {
  return (
    <main>
      <section className="page-section">
        <div className="container" style={{ maxWidth: 720, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Legal</div>
            <h1 className="display-lg" style={{ marginBottom: 8 }}>Privacy & terms.</h1>
            <p className="text-muted" style={{ fontSize: 16, lineHeight: 1.6 }}>
              Your data stays yours. We keep things simple.
            </p>
          </div>

          <div className="tutorial-card" style={{ marginBottom: 24, cursor: 'default' }}>
            <h3 style={{ marginBottom: 16 }}>Privacy</h3>
            <div style={{ fontSize: 15, lineHeight: 1.8, color: 'var(--color-text-muted)' }}>
              <p style={{ marginBottom: 16 }}>
                Change Image Shape is a local-first application. All image processing happens in your browser
                using Canvas APIs. We never see, store, or transmit your images.
              </p>
              <h4 style={{ margin: '20px 0 8px', color: 'var(--color-text)' }}>What we collect</h4>
              <p style={{ marginBottom: 16 }}>Nothing. There is no backend server, no database, and no analytics endpoint. The application is a static bundle of HTML, CSS, and JavaScript.</p>
              <h4 style={{ margin: '20px 0 8px', color: 'var(--color-text)' }}>Cookies</h4>
              <p style={{ marginBottom: 16 }}>We do not use cookies. Your theme preference (light/dark) is stored in your browser's localStorage and never transmitted.</p>
              <h4 style={{ margin: '20px 0 8px', color: 'var(--color-text)' }}>Third-party services</h4>
              <p style={{ marginBottom: 16 }}>Google Fonts is loaded from Google's servers. Your browser may connect to Google's servers to fetch font files. No other third-party resources are loaded.</p>
              <h4 style={{ margin: '20px 0 8px', color: 'var(--color-text)' }}>Contact</h4>
              <p>If you have questions about this policy, reach out via the feedback form on our About page.</p>
            </div>
          </div>

          <div className="tutorial-card" style={{ cursor: 'default' }}>
            <h3 style={{ marginBottom: 16 }}>Terms</h3>
            <div style={{ fontSize: 15, lineHeight: 1.8, color: 'var(--color-text-muted)' }}>
              <h4 style={{ margin: '20px 0 8px', color: 'var(--color-text)' }}>Use of service</h4>
              <p style={{ marginBottom: 16 }}>Change Image Shape is provided as a free, browser-based tool. You may use it for personal and commercial purposes.</p>
              <h4 style={{ margin: '20px 0 8px', color: 'var(--color-text)' }}>No warranties</h4>
              <p style={{ marginBottom: 16 }}>This tool is provided "as is" without warranty of any kind. We make no guarantees about uptime, accuracy, or suitability for any purpose.</p>
              <h4 style={{ margin: '20px 0 8px', color: 'var(--color-text)' }}>Limitation of liability</h4>
              <p style={{ marginBottom: 16 }}>We are not liable for any damages arising from your use of this tool. All image processing is performed client-side and we have no access to your data.</p>
              <h4 style={{ margin: '20px 0 8px', color: 'var(--color-text)' }}>Intellectual property</h4>
              <p style={{ marginBottom: 16 }}>You retain all rights to your images. The tool's source code and design are protected under applicable law.</p>
              <h4 style={{ margin: '20px 0 8px', color: 'var(--color-text)' }}>Changes</h4>
              <p>These terms may be updated at any time. Continued use after changes constitutes acceptance of the new terms.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
