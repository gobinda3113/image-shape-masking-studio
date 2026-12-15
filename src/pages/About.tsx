import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { LockIcon } from '../Icons';

const TECH_STACK = ['React', 'TypeScript', 'Node.js', 'Python', 'HTML5 Canvas', 'WebAssembly'];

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
        <div className="container" style={{ maxWidth: 1120 }}>
          <div className="about-hero">
            <div className="eyebrow" style={{ marginBottom: 12 }}>About Us</div>
            <h1 className="display-lg">
              A small tool with a big principle: your images are yours.
            </h1>
            <p className="about-lead text-muted">
              Change Image Shape runs 100% in your browser. No server uploads, no accounts, and zero image tracking — your photos never leave your device.
            </p>
          </div>

          <div className="about-bento">
            <div className="about-left-stack">
              <div className="about-card">
                <div className="about-card-head">
                  <span className="about-badge-icon">
                    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <circle cx="12" cy="12" r="5" />
                      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                    </svg>
                  </span>
                  <h2>Our Mission</h2>
                </div>
                <p>
                  <Link to="/editor">Image editing</Link> should not require uploading your photos to a server you do not control. We follow a <strong>local-first</strong> approach where processing happens inside your browser, serving creators who value speed and privacy.
                </p>
                <p>
                  Every shape mask, border adjustment, and export runs directly inside HTML5 Canvas and WebAssembly on your device.
                </p>
                <Link to="/learn" className="about-inline-link">Learn how it works →</Link>
              </div>

              <div className="about-card">
                <div className="about-card-head">
                  <span className="about-badge-icon">
                    <LockIcon size={18} />
                  </span>
                  <h2>Privacy &amp; Architecture</h2>
                </div>
                <p>
                  There is no image-upload server or media database — your source files stay strictly on your device. Once loaded, you can disconnect from the internet and keep cropping. Aggregate site analytics and ads follow our <Link to="/privacy">Privacy Policy</Link> and consent settings.
                </p>
                <div className="about-meta-pills">
                  <span>100% Client-Side</span>
                  <span>·</span>
                  <span>Works Offline</span>
                  <span>·</span>
                  <span>No Account Needed</span>
                </div>
              </div>
            </div>

            <div className="about-card about-creator-card">
              <div className="about-avatar">GA</div>
              <h2>Built by Gobinda</h2>
              <p className="about-role">Gobinda Adhikari · Fullstack Developer based in Nepal</p>
              <p>
                A fullstack developer with over 3 years of experience building production web applications and browser-based privacy tools. Created Change Image Shape to offer fast, secure image masking for client and personal projects without cloud dependencies.
              </p>
              <p>
                It started as a simple circle cropper for sensitive client photos I did not want uploaded anywhere, and grew into 50+ shape masks, visual effects, and local batch export driven directly by user feedback.
              </p>

              <div className="about-stack-block">
                <div className="about-stack-label">Tech Stack</div>
                <div className="about-stack-pills">
                  {TECH_STACK.map((tech) => (
                    <span key={tech} className="about-chip">{tech}</span>
                  ))}
                </div>
              </div>

              <div className="about-social-row">
                <a href="https://gobindaadhikari.com.np/" target="_blank" rel="noopener noreferrer" className="about-social-btn">
                  <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                  </svg>
                  <span>Website</span>
                </a>
                <a href="https://github.com/gobinda3113" target="_blank" rel="noopener noreferrer" className="about-social-btn">
                  <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                  <span>GitHub</span>
                </a>
                <a href="https://www.linkedin.com/in/gobinda-adhikari-1896b2247/" target="_blank" rel="noopener noreferrer" className="about-social-btn">
                  <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="3" />
                    <path d="M8 11v5M8 8v.4M12 16v-3.5a2 2 0 0 1 4-.5V16" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          <div className="about-bottom-strip">
            <div className="about-card about-stat-card">
              <div className="about-stat-val">50+</div>
              <div className="about-stat-title">Built-in Shapes</div>
              <div className="about-stat-sub">Ready-to-use cropping masks</div>
            </div>
            <div className="about-card about-stat-card">
              <div className="about-stat-val">100%</div>
              <div className="about-stat-title">Client-Side Processing</div>
              <div className="about-stat-sub">Processing directly on your device</div>
            </div>
            <div className="about-card about-oss-card">
              <div className="about-oss-copy">
                <div className="about-oss-head">
                  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" />
                  </svg>
                  <h3>Open Source Project</h3>
                </div>
                <p>
                  Spotted a bug or have a shape idea? Feedback drives the roadmap. Built openly on GitHub for everyone.
                </p>
              </div>
              <a
                href="https://github.com/gobinda3113/change-image-shape"
                target="_blank"
                rel="noopener noreferrer"
                className="about-github-btn"
              >
                View on GitHub →
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
