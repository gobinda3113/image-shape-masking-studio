import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { LockIcon } from '../Icons';

const TECH_STACK = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'Tailwind CSS', 'Cloudflare'];

function GitHubMark({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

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
                  "https://gobindaadhikari.com.np/",
                  "https://www.linkedin.com/in/gobinda-adhikari-33bbb2213"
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
                  <GitHubMark size={15} />
                  <span>GitHub</span>
                </a>
                <a href="https://www.linkedin.com/in/gobinda-adhikari-33bbb2213" target="_blank" rel="noopener noreferrer" className="about-social-btn">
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
                  <GitHubMark size={18} />
                  <h3>Open Source Project</h3>
                </div>
                <p>
                  Spotted a bug or have a shape idea? Feedback drives the roadmap. Built openly on GitHub for everyone.
                </p>
              </div>
              <a
                href="https://github.com/gobinda3113/image-shape-masking-studio"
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
