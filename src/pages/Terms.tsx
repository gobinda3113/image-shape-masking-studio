export function TermsPage() {
  return (
    <main>
      <section className="page-section">
        <div className="container" style={{ maxWidth: 720 }}>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Terms</div>
          <h1 className="display-lg" style={{ marginBottom: 24 }}>Simple terms for a simple tool.</h1>
          <div style={{ fontSize: 16, lineHeight: 1.8 }}>
            <h2 style={{ marginTop: 32 }}>Use of service</h2>
            <p>Change Image Shape is provided as a free, browser-based tool. You may use it for personal and commercial purposes.</p>
            <h2 style={{ marginTop: 32 }}>No warranties</h2>
            <p>This tool is provided "as is" without warranty of any kind. We make no guarantees about uptime, accuracy, or suitability for any purpose.</p>
            <h2 style={{ marginTop: 32 }}>Limitation of liability</h2>
            <p>We are not liable for any damages arising from your use of this tool. All image processing is performed client-side and we have no access to your data.</p>
            <h2 style={{ marginTop: 32 }}>Intellectual property</h2>
            <p>You retain all rights to your images. The tool's source code and design are protected under applicable law.</p>
            <h2 style={{ marginTop: 32 }}>Changes</h2>
            <p>These terms may be updated at any time. Continued use after changes constitutes acceptance of the new terms.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
