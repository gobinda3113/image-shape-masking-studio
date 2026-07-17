import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export function AboutPage() {
  useEffect(() => {
    const existing = document.getElementById('about-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'about-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "AboutPage",
            "name": "About — Change Image Shape",
            "description": "Local-first image editor for shape masking. 100% client-side, no uploads, complete privacy. Built by Gobinda Adhikari.",
            "image": "https://changeimageshape.com/og-image.png?v=3",
            "mainEntity": {
              "@type": "SoftwareApplication",
              "name": "Change Image Shape",
              "url": "https://changeimageshape.com",
              "applicationCategory": "DesignApplication",
              "author": {
                "@type": "Person",
                "name": "Gobinda Adhikari",
                "url": "https://changeimageshape.com/about",
                "sameAs": [
                  "https://github.com/gobinda3113",
                  "https://gobindaadhikari.com.np/"
                ]
              },
              "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }
            }
          },
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
              { "@type": "ListItem", "position": 2, "name": "About Us", "item": "https://changeimageshape.com/about" },
            ]
          }
        ]
      });
      document.head.appendChild(script);
    }
  }, []);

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
            <h2 style={{ fontSize: 22, marginBottom: 12 }}>Built by Gobinda</h2>
            <p className="text-muted" style={{ fontSize: 15, lineHeight: 1.7, margin: 0 }}>
              Change Image Shape was built by <strong>Gobinda</strong>, a fullstack developer with expertise in
              frontend, backend, authentication, SEO, API integration, and API creation. He is passionate about building
              complete, privacy-first web applications from the ground up.
            </p>
            <p className="text-muted" style={{ fontSize: 15, lineHeight: 1.7, marginTop: 12, marginBottom: 0 }}>
              This tool solves a common problem — cropping images into shapes without compromising user privacy.
              The entire application is open source and available on
              <a href="https://github.com/gobinda3113" target="_blank" rel="noopener noreferrer"> GitHub</a>.
              Contributions, bug reports, and feature suggestions are always welcome.
            </p>
            <p className="text-muted" style={{ fontSize: 15, lineHeight: 1.7, marginTop: 12, marginBottom: 0 }}>
              Check out more of Gobinda's work at
              <a href="https://gobindaadhikari.com.np/" target="_blank" rel="noopener noreferrer"> gobindaadhikari.com.np</a>.
            </p>
          </div>

          <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, maxWidth: 720 }}>
            <div style={{ padding: 24, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 12, textAlign: 'center' }}>
              <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--color-accent)' }}>50+</div>
              <div style={{ fontSize: 14, color: 'var(--color-text-muted)', marginTop: 4 }}>Built-in Shapes</div>
            </div>
            <div style={{ padding: 24, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 12, textAlign: 'center' }}>
              <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--color-accent)' }}>100%</div>
              <div style={{ fontSize: 14, color: 'var(--color-text-muted)', marginTop: 4 }}>Client-Side Processing</div>
            </div>
          </div>

          <div style={{ marginTop: 32, padding: 32, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 16, maxWidth: 720 }}>
            <h2 style={{ fontSize: 22, marginBottom: 12 }}>Open & honest</h2>
            <p className="text-muted" style={{ fontSize: 15, lineHeight: 1.7, margin: 0 }}>
              Spotted a bug? Have an idea? Want to suggest a new shape? Feedback shapes the roadmap — this is a tool built for makers, by makers.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
