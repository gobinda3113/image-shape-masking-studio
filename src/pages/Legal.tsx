export function LegalPage() {
  return (
    <main>
      <section className="page-section">
        <div className="container" style={{ maxWidth: 720 }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Legal</div>
            <h1 className="display-lg" style={{ marginBottom: 12 }}>Privacy & terms.</h1>
            <p className="text-muted" style={{ fontSize: 16, lineHeight: 1.6 }}>
              Your data stays yours. We keep things simple.
            </p>
          </div>

          <div className="blog-content">
            <h2>Privacy</h2>
            <p>
              Change Image Shape is a local-first application. All image processing happens in your browser
              using Canvas APIs. We never see, store, or transmit your images.
            </p>

            <h3>What we collect</h3>
            <p>Nothing. There is no backend server, no database, and no analytics endpoint. The application is a static bundle of HTML, CSS, and JavaScript.</p>

            <h3>Cookies</h3>
            <p>We do not use cookies. Your theme preference (light/dark) is stored in your browser's localStorage and never transmitted.</p>

            <h3>Third-party services</h3>
            <p>Google Fonts is loaded from Google's servers. Your browser may connect to Google's servers to fetch font files. No other third-party resources are loaded.</p>

            <h3>Contact</h3>
            <p>If you have questions about this policy, reach out via the feedback form on our About page.</p>

            <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '48px 0' }} />

            <h2>Terms</h2>

            <h3>Use of service</h3>
            <p>Change Image Shape is provided as a free, browser-based tool. You may use it for personal and commercial purposes.</p>

            <h3>No warranties</h3>
            <p>This tool is provided "as is" without warranty of any kind. We make no guarantees about uptime, accuracy, or suitability for any purpose.</p>

            <h3>Limitation of liability</h3>
            <p>We are not liable for any damages arising from your use of this tool. All image processing is performed client-side and we have no access to your data.</p>

            <h3>Intellectual property</h3>
            <p>You retain all rights to your images. The tool's source code and design are protected under applicable law.</p>

            <h3>Changes</h3>
            <p>These terms may be updated at any time. Continued use after changes constitutes acceptance of the new terms.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
