import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate: (r: string) => void; }

const FAQS = [
  {
    "q": "What's the difference between a squircle and a rounded square?",
    "a": "A rounded square has straight edges with quarter-circle corners — you can see where the straight section ends. A squircle uses continuous curvature across the entire perimeter. The squircle looks softer and more organic, while a rounded square keeps more of the square's original structure."
  },
  {
    "q": "What size should I export a squircle for iOS app icons?",
    "a": "Export at 1024×1024 px as a transparent PNG. Apple applies its own squircle mask overlay, so uploading a pre-masked squircle at the right resolution gives you full control over the final appearance."
  },
  {
    "q": "Can I use a squircle for Android adaptive icons?",
    "a": "Yes. Android adaptive icons use a squircle-like shape as one of the available mask options. Export at 512×512 px with transparency and the platform will apply its own masking layer."
  },
  {
    "q": "Does the squircle shape work for web profile pictures?",
    "a": "Yes. Many modern websites and web apps use squircle-shaped profile pictures for a contemporary look. Export as a 400×400 px PNG with transparency and apply CSS border-radius: 30% for a similar effect on the web."
  },
  {
    "q": "What's the best way to export a squircle for web use?",
    "a": "Export as WebP at 400×400 px for the best balance of quality and file size. WebP compression handles the continuous squircle curve efficiently. For maximum compatibility, export as PNG with transparency."
  },
  {
    "q": "What is the best resolution for squircle app icons?",
    "a": "For iOS App Store, export at 1024x1024 px. For Android, export at 512x512 px for adaptive icons. For web PWA icons, 192x192 px and 512x512 px cover all device sizes. Always export as PNG with transparency for maximum compatibility."
  }
];

export function SquircleShapePage({ onNavigate }: Props) {
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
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
            "https://www.linkedin.com/in/gobinda-adhikari-1896b2247/"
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
            <a href="/shapes" onClick={(e) => nav(e, '/shapes')} style={{ color: 'var(--color-text-muted)' }}>Shapes</a>
            {' / '}
            <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>Squircle Shape</span>
          </nav>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Shape</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Squircle Shape: Free Squircle Image Cropper</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Crop photos into squircle shapes with this free online tool. The squircle blends the structure of a square with the softness of a circle. All processing stays on your device.
          </p>

          <div className="meta" style={{ marginBottom: 28, fontSize: 13, color: 'var(--color-text-subtle)' }}>
            Updated July 2026 · By <a href="/about" style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>Gobinda Adhikari</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-accent)', borderRadius: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src="/squircle-small.webp" srcSet="/squircle-small.webp 300w, /squircle.webp 2048w" sizes="140px" width="140" height="140" alt="Crop image into a squircle shape - free online tool" style={{ objectFit: 'contain' }} />
            </div>
            <div>
              <a href="/editor?shape=squircle" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor?shape=squircle')}>
                Crop to Squircle <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Squircle Editor: How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
             <li><strong>Upload your image</strong>. Drag & drop any photo onto the canvas. All standard image formats supported.</li>
             <li><strong>Position within the continuous curve</strong>. The squircle uses a super-ellipse with no visible corner joints. Drag to center your subject, scale to control the fill, and rotate for the perfect composition.</li>
             <li><strong>Export for app stores</strong>. Download as transparent PNG at 1024×1024 px (iOS) or 512×512 px (Google Play). WebP for web use. SVG preserves the squircle as a vector for design systems.</li>
           </ol>

          <h2>Use Cases for Squircle Images</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>App Icons</strong> — modern iOS-style squircle app icons</li>
            <li><strong>Profile Pictures</strong> — contemporary avatars for websites and platforms</li>
            <li><strong>Badges & Labels</strong> — sleek badges for products and branding</li>
            <li><strong>UI Design</strong> — modern interface elements with soft continuous curves</li>
          </ul>

          <h2>What Is a Squircle?</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            A squircle (square + circle) is a super-ellipse shape that smoothly transitions between a square and
            a circle. Unlike a rounded square which has distinct straight edges with circular corners, a squircle
            uses continuous curvature — the entire perimeter is a single smooth curve. This gives it a softer,
            more organic appearance. Apple popularized the squircle with iOS 7
  and it has since become the standard shape for app icons across major platforms. The squircle's
continuous curve also has no visible corner joints — a clean look for brand
identities and UI elements.
          </p>

          <h2>Squircle vs Rounded Square: Key Differences</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            The main difference is mathematical. A rounded square has straight edges connected by quarter-circle
            corners — you can see where the straight section ends and the curve begins. A squircle's curvature
            is continuous across the entire perimeter, transitioning seamlessly from edge to corner without any
            inflection points. This makes the squircle appear softer. For iOS app icons,
            Apple specifically requires a squircle mask. For Android adaptive icons, a squircle fits the
            platform's modern design language. The editor supports both shapes so you can choose based on your platform
            requirements and design preferences. For web UI profile pictures, a squircle
            with border-radius: 30% in CSS closely approximates the shape. For app icon
            templates in Figma or Sketch, the squircle is typically defined as a super-ellipse
            with a corner radius of about 22-25% of the icon size.
          </p>

          <h2>Best Export Formats for Squircle Images</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            For app store submissions, <strong>PNG</strong> is required — export at 1024×1024 px for iOS App Store
            and 512×512 px for Google Play. <strong>WebP</strong> is suitable for web and in-app icon usage where
            file size matters. <strong>SVG</strong> export preserves the squircle mask as a vector, which is
            useful for design systems and responsive web applications. For any platform-specific submission,
            always verify the latest icon guidelines and export at the recommended resolution.
          </p>

          <h2>Features</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Continuous super-ellipse curve — no visible corner joints for a smooth, organic silhouette</li>
            <li>iOS-style squircle shape for app icons, matching Apple's standard since iOS 7</li>
            <li>Export at 1024×1024 px for iOS App Store submissions with full control over the final look</li>
            <li>CSS border-radius: 30% approximates the squircle shape for web UI implementations</li>
            <li>100% free, no signups, all processing stays in your browser</li>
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
                Built by <a href="/about" style={{ color: 'var(--color-text)', fontWeight: 600 }}>Gobinda Adhikari</a>. Fullstack developer, privacy advocate. <a href="/about" style={{ color: 'var(--color-accent)' }}>Learn more →</a>
              </p>
            </div>
          </div>

          <ShapeLinks exclude="/shapes/squircle" />
        </div>
      </section>
    </main>
  );
}
