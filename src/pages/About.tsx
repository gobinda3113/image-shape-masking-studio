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
            "image": "https://changeimageshape.com/og-image.webp?v=3",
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
                Change Image Shape exists because <Link to="/editor">image editing</Link> should not require uploading your photos
                to a server you do not control. This tool follows a <strong>local-first</strong> approach:
                processing happens in your browser, works offline after the initial load, and never uploads your images.
              </p>
              <p>
                Every shape mask, every adjustment, and every export happens locally on your device inside HTML5 Canvas
                and WebAssembly. Your photos never leave your device, and no user account is required.
              </p>

              <h2 style={{ marginTop: 32 }}>Privacy &amp; Architecture</h2>
              <p>
                There is no image-upload server or media database—your source files never leave your browser. Once loaded,
                you could disconnect from the internet and continue cropping and exporting images. Basic, aggregate site
                analytics and advertising are governed by our <Link to="/privacy">Privacy Policy</Link> and your cookie consent choices.
              </p>
            </div>
          </div>

          <div style={{ marginTop: 60, padding: 32, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 16, maxWidth: 720 }}>
            <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap' }}>
              <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--color-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 28, fontWeight: 700, flexShrink: 0 }}>
                GA
              </div>
              <div style={{ flex: 1, minWidth: 200 }}>
                <h2 style={{ fontSize: 22, marginBottom: 12 }}>Built by Gobinda</h2>
                <p className="text-muted" style={{ fontSize: 15, lineHeight: 1.7, margin: 0 }}>
                  Change Image Shape was built by <strong>Gobinda Adhikari</strong>, a fullstack developer based in Nepal with over 3 years of experience building production web applications. He focuses on creating tools that respect user privacy and work entirely in the browser.
                </p>
                <p className="text-muted" style={{ fontSize: 15, lineHeight: 1.7, marginTop: 12, marginBottom: 0 }}>
                  Gobinda works across the full stack: React, TypeScript, Node.js, and Python. He has built e-commerce platforms and real-time collaboration tools. Change Image Shape is his most popular open-source project, serving thousands of monthly users who need browser-based image masking.
                </p>
                <p className="text-muted" style={{ fontSize: 15, lineHeight: 1.7, marginTop: 12, marginBottom: 0 }}>
                  This tool crops images into shapes while keeping user data private.
                  The entire application is open source and available on
                  <a href="https://github.com/gobinda3113/change-image-shape" target="_blank" rel="noopener noreferrer"> GitHub</a>.
                  Contributions, bug reports, and feature suggestions are welcome.
                </p>
                <p className="text-muted" style={{ fontSize: 15, lineHeight: 1.7, marginTop: 12, marginBottom: 0 }}>
                  More of Gobinda's work at
                  <a href="https://gobindaadhikari.com.np/" target="_blank" rel="noopener noreferrer"> gobindaadhikari.com.np</a>.
                  Connect on <a href="https://github.com/gobinda3113" target="_blank" rel="noopener noreferrer">GitHub</a>
                  {' or '}
                  <a href="https://www.linkedin.com/in/gobinda-adhikari-1896b2247/" target="_blank" rel="noopener noreferrer">LinkedIn</a>.
                </p>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 32, padding: 32, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 16, maxWidth: 720 }}>
            <h2 style={{ fontSize: 22, marginBottom: 12 }}>Why I Built This</h2>
            <p className="text-muted" style={{ fontSize: 15, lineHeight: 1.7, margin: 0 }}>
              I needed a way to crop photos into shapes without uploading them to a third-party server. Every online image editor I found sent my files to a cloud server, which meant I could not use them for client work with sensitive content. So I built a shape masking tool that runs entirely in the browser using the Canvas API. No uploads, no accounts, and no data leaves your device.
            </p>
            <p className="text-muted" style={{ fontSize: 15, lineHeight: 1.7, marginTop: 12, marginBottom: 0 }}>
              The project started as a simple circle crop tool and grew into a library of 50+ shape masks with effects and batch export. Every feature was added because someone asked for it or because I needed it myself. That is still how the roadmap works today.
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
            <h2 style={{ fontSize: 22, marginBottom: 12 }}>Open source</h2>
            <p className="text-muted" style={{ fontSize: 15, lineHeight: 1.7, margin: 0 }}>
              Spotted a bug? Have an idea? Want to suggest a new shape? Feedback drives the roadmap. This project is open source and welcomes contributions.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
