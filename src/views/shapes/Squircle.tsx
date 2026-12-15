import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import { navigateTo } from '../../nav';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate?: (r: string) => void; }

const FAQS = [
  {
    "q": "What's the difference between a squircle and a rounded square?",
    "a": "A rounded square has straight edges with quarter-circle corners â€” you can see where the straight section ends. A squircle uses continuous curvature across the entire perimeter. The squircle looks softer and more organic, while a rounded square keeps more of the square's original structure."
  },
  {
    "q": "What size should I export a squircle for iOS app icons?",
    "a": "Export at 1024Ã—1024 px as a transparent PNG. Apple applies its own squircle mask overlay, so uploading a pre-masked squircle at the right resolution gives you full control over the final appearance."
  },
  {
    "q": "Can I use a squircle for Android adaptive icons?",
    "a": "Yes. Android adaptive icons use a squircle-like shape as one of the available mask options. Export at 512Ã—512 px with transparency and the platform will apply its own masking layer."
  },
  {
    "q": "Does the squircle shape work for web profile pictures?",
    "a": "Yes. Many modern websites and web apps use squircle-shaped profile pictures for a contemporary look. Export as a 400Ã—400 px PNG with transparency and apply CSS border-radius: 30% for a similar effect on the web."
  },
  {
    "q": "What's the best way to export a squircle for web use?",
    "a": "Export as WebP at 400Ã—400 px for the best balance of quality and file size. WebP compression handles the continuous squircle curve efficiently. For maximum compatibility, export as PNG with transparency."
  },
  {
    "q": "What is the best resolution for squircle app icons?",
    "a": "For iOS App Store, export at 1024x1024 px. For Android, export at 512x512 px for adaptive icons. For web PWA icons, 192x192 px and 512x512 px cover all device sizes. Always export as PNG with transparency for maximum compatibility."
  }
];

export function SquircleShapePage({ onNavigate }: Props) {
  const go = onNavigate ?? navigateTo;
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); go(r); };
  useEffect(() => {
    document.title = 'Squircle Shape: Free Squircle Image Cropper';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Crop photos into squircle shapes with this free online tool. Create squircle-shaped profile pictures, app icons, and badges. Private browser-based processing.');

    const existing = document.getElementById('squircle-shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'squircle-shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Squircle Image Cropper",
        "description": "Free online tool to crop images into squircle shapes",
        "image": "https://changeimageshape.com/og-image.webp?v=3",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Squircle Cropper", "item": "https://changeimageshape.com/shapes/squircle" }
        ]}
      });
      document.head.appendChild(script);
    }
      // Author schema
      const authorId = 'squircle-author-schema';
      if (!document.getElementById(authorId)) {
        const aScript = document.createElement('script');
        aScript.id = authorId;
        aScript.type = 'application/ld+json';
        aScript.textContent = JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          "name": "Gobinda Adhikari",
          "url": "https://changeimageshape.com/about",
          "sameAs": [
            "https://github.com/gobinda3113",
            "https://gobindaadhikari.com.np/",
            "https://www.linkedin.com/in/gobinda-adhikari-33bbb2213/"
          ]
        });
        document.head.appendChild(aScript);
      }
    // FAQ schema
    const faqId = 'squircle-faq-schema';
    if (!document.getElementById(faqId)) {
      const fScript = document.createElement('script');
      fScript.id = faqId;
      fScript.type = 'application/ld+json';
      fScript.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": FAQS.map(f => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a }
        }))
      });
      document.head.appendChild(fScript);
    }
  }, []);

  return (
    <main>
      <section className="page-section">
        <div className="container">
          <nav aria-label="Breadcrumb" style={{ fontSize: 13, marginBottom: 20, color: 'var(--color-text-muted)' }}>
            <a href="/" onClick={(e) => nav(e, '/')} style={{ color: 'var(--color-text-muted)' }}>Home</a>
            {' / '}
            <a href="/shapes/" onClick={(e) => nav(e, '/shapes/')} style={{ color: 'var(--color-text-muted)' }}>Shapes</a>
            {' / '}
            <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>Squircle Shape</span>
          </nav>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Shape</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Squircle Shape: Free Squircle Image Cropper</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Crop photos into squircle shapes with this free online tool. The squircle blends the structure of a square with the softness of a circle. All processing stays on your device.
          </p>

          <div className="meta" style={{ marginBottom: 28, fontSize: 13, color: 'var(--color-text-subtle)' }}>
            Updated October 2026 Â· By <a href="/about/" style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>Gobinda Adhikari</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-accent)', borderRadius: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src="/squircle-small.webp" srcSet="/squircle-small.webp 300w, /squircle.webp 2048w" sizes="140px" width="140" height="140" alt="Crop image into a squircle shape - free online tool" style={{ objectFit: 'contain' }} />
            </div>
            <div>
              <a href="/editor/#shape=squircle" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor/#shape=squircle')}>
                Crop to Squircle <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Squircle Image Cropper: How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
             <li><strong>Upload your master asset</strong>. Drag &amp; drop app iconography, vector branding, or portrait graphics onto the canvas.</li>
             <li><strong>Align with continuous curvature</strong>. The superellipse formula bows outwards from the center. Position focal artwork with ~18% interior breathing space.</li>
             <li><strong>Download high-DPI asset masters</strong>. Export crisp 1024Ã—1024 px PNG files for Apple Store submissions, or scalable SVG vector masks for UI development.</li>
           </ol>

          <h2>The Mathematical Superiority of the LamÃ© Superellipse</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            While a common rounded rectangle simply welds straight tangent lines to circular arcs (producing an abrupt
            change in curvature derivative where lines meet), a true squircle is governed by Gabriel LamÃ©'s continuous
            formula: <code>|x/a|^n + |y/b|^n = 1</code> (typically with an exponent <code>n â‰ˆ 4.5</code>). Curvature
            initiates subtly from the exact midpoint of each side and flows uninterrupted into the corners. This absence
            of optical tangent seams is why Apple made the squircle the foundational design token of iOS and macOS Big Sur.
          </p>

          <h2>Where Squircles Excel in High-End Interface Design</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Apple Ecosystem App Launcher Icons</strong> â€” High-definition 1024Ã—1024 px icon deliverables for iOS, iPadOS, and watchOS</li>
            <li><strong>Premium Tech &amp; Fintech Brand Marks</strong> â€” Sophisticated visual identities for developer tools, cryptocurrency wallets, and modern SaaS</li>
            <li><strong>Executive Portfolio Avatars</strong> â€” Distinctive personal branding for product designers and software architects seeking a refined alternative to circles</li>
            <li><strong>Automotive Cockpit UI Touchpoints</strong> â€” Digital instrument cluster widgets and touchscreen infotainment buttons</li>
          </ul>

          <h2>Composition Tactics for Superellipse Containers</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Because the perimeter curves outward earlier along its edges than a traditional rounded box, keep internal
            focal elements centered with generous breathing room (roughly 18% interior padding). Avoid adding thin
            perimeter border strokes around squircles; high-contrast strokes can exaggerate minute raster rounding
            variances. Instead, let the continuous organic curve float cleanly against solid or multi-stop gradient surfaces.
          </p>

          <h2>Best Export Formats for Superellipse Geometry</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Export in <strong>PNG</strong> format with 32-bit alpha transparency for official App Store bundles and
            Figma UI component assets. When styling responsive websites, export as <strong>SVG</strong> to capture
            the exact cubic Bezier path control points for seamless CSS <code>mask-image</code> implementation across
            desktop and mobile browsers.
          </p>

          <p style={{ marginBottom: 32 }}>
            Curious how squircles compare to other soft shapes? Read our in-depth{' '}
            <a href="/blog/squircle-vs-rounded-square/">Squircle vs Rounded Square guide</a>, or explore the{' '}
            <a href="/shapes/rounded-square/">rounded square crop tool</a> and{' '}
            <a href="/shapes/circle/">circle image cropper</a>.
          </p>

          <h2>Key Squircle Studio Features</h2>
          <ul style={{ lineHeight: 1.8, marginBottom: 32 }}>
            <li>True LamÃ© curve modeling: Mathematically continuous G2 curvature with zero tangent seams</li>
            <li>Apple App Store ready: Direct 1024Ã—1024 px master export with lossless alpha transparency</li>
            <li>Sub-pixel anti-aliasing: Razor-sharp perimeter rendering on high-DPI Retina screens</li>
            <li>100% in-browser security: Confidential app concepts and prototype icons never touch cloud servers</li>
          </ul>

          <h2>Frequently Asked Questions</h2>
          <div className="faq-list" style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 32 }}>
            {FAQS.map((faq, i) => (
              <div key={i} style={{ padding: '18px 22px', background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 10 }}>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{faq.q}</h3>
                <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>{faq.a}</p>
              </div>
            ))}
          </div>

<div className="author-card" style={{ marginTop: 48, padding: '24px 28px', background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 12, display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--color-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 18, fontWeight: 700, flexShrink: 0 }}>GA</div>
            <div style={{ flex: 1, minWidth: 180 }}>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: 'var(--color-text-muted)' }}>
                Built by <a href="/about/" style={{ color: 'var(--color-text)', fontWeight: 600 }}>Gobinda Adhikari</a>. Fullstack developer, privacy advocate. <a href="/about/" style={{ color: 'var(--color-accent)' }}>Learn more â†’</a>
              </p>
            </div>
          </div>

          <ShapeLinks exclude="/shapes/squircle" />
        </div>
      </section>
    </main>
  );
}
