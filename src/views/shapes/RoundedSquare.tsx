import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import { navigateTo } from '../../nav';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate?: (r: string) => void; }

const FAQS = [
  {
    "q": "What corner radius does the rounded square use?",
    "a": "The rounded square mask uses a 20% corner radius, which matches Apple's iOS app icon guidelines. This gives soft, polished corners while keeping the square's clean structure."
  },
  {
    "q": "What's the difference between a rounded square and a squircle?",
    "a": "A rounded square has straight edges with quarter-circle corners. A squircle uses continuous curvature across the entire perimeter. The rounded square keeps more of the square's original shape while softening the corners."
  },
  {
    "q": "What size should I use for iOS app icons?",
    "a": "Export at 1024Ã—1024 px as a PNG with transparency. iOS applies its own rounded square mask overlay, so uploading at the full resolution gives you control over the final look on all device sizes."
  },
  {
    "q": "Can I use rounded square images for PWA icons?",
    "a": "Yes. Progressive web apps commonly use rounded square icons at 192Ã—192 px and 512Ã—512 px. Export with transparency and the platform will display the rounded corners correctly."
  },
  {
    "q": "What border style works best with rounded square crops?",
    "a": "A thin border (2-4 px) in a contrasting color defines the rounded square edges clearly. White borders on dark images and dark borders on light images both work well. For app icons, consider a gradient border that matches your brand colors."
  },
  {
    "q": "Can I use rounded square images for Android adaptive icons?",
    "a": "Yes. Android adaptive icons use a rounded square as the default mask shape. Export your image as a transparent PNG at 512x512 px with the subject centered. Android will apply its own masking layer on top, so the rounded corners will align with the platform standard."
  }
];

export function RoundedSquareShapePage({ onNavigate }: Props) {
  const go = onNavigate ?? navigateTo;
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); go(r); };
  useEffect(() => {
    document.title = 'Rounded Square Crop: Crop Photos into Soft-Corner Squares';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Crop photos into rounded squares with this free online tool. Soft-corner squares for app icons and profile pictures. Private browser-based processing.');

    const existing = document.getElementById('rounded-square-shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'rounded-square-shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Crop Image to Rounded Square",
        "description": "Free online tool to crop images into rounded squares with soft corners",
        "image": "https://changeimageshape.com/og-image.webp?v=3",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Rounded Square Cropper", "item": "https://changeimageshape.com/shapes/rounded-square" }
        ]}
      });
      document.head.appendChild(script);
    }
      // Author schema
      const authorId = 'rounded-square-author-schema';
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
    const faqId = 'rounded-square-faq-schema';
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
            <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>Rounded Square Crop</span>
          </nav>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Shape</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Rounded Square Crop: Crop Photos into Soft-Corner Squares</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Crop photos into rounded squares with this free online tool. Turn your images into
            soft-corner squares for app icons, iOS-style profile pictures, and social media graphics.
            All processing stays on your device.
          </p>

          <div className="meta" style={{ marginBottom: 28, fontSize: 13, color: 'var(--color-text-subtle)' }}>
            Updated October 2026 Â· By <a href="/about/" style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>Gobinda Adhikari</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-accent)', borderRadius: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src="/rounded-square-small.webp" srcSet="/rounded-square-small.webp 300w, /rounded-square.webp 2048w" sizes="140px" width="140" height="140" alt="Crop image into a rounded square shape - free online tool" style={{ objectFit: 'contain' }} />
            </div>
            <div>
              <a href="/editor/#shape=roundedSquare" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor/#shape=roundedSquare')}>
                Crop to Rounded Square <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Rounded Square Crop Tool: How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
             <li><strong>Upload any portrait, graphic, or app artwork</strong>. Standard square (1:1) assets align naturally within the soft-corner frame.</li>
             <li><strong>Center and set corner radius margins</strong>. Position subjects with 12â€“15% interior margin so the rounded corner curves do not clip key visual information.</li>
             <li><strong>Export at platform-compliant resolutions</strong>. Download at 1024Ã—1024 px for app store icon masters, or 512Ã—512 px for web launcher manifests.</li>
           </ol>

          <h2>Why Rounded Squares Form the Standard Container of Modern UI</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Sharp 90-degree corners create unnatural optical focal points that draw user gaze outward away from the
            center of an image. By contrast, convex rounded corners gently guide ocular attention inward toward the
            primary subject. Rounded squares retain over 95% of a square's usable surface area while eliminating
            aggressive visual boxiness, establishing the friendly, tactile design language utilized across modern
            mobile operating systems and web component libraries.
          </p>

          <h2>Everyday Applications for Rounded Square Media</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Mobile Application Launcher Icons</strong> â€” Google Play Store (512Ã—512 px) and Progressive Web App (PWA) manifest icons (192px and 512px)</li>
            <li><strong>SaaS Product &amp; Feature Cards</strong> â€” Clean software interface screenshots and feature highlights with contemporary corner curvature</li>
            <li><strong>Modern Corporate Headshots</strong> â€” Approachable employee profile photos for company Slack, Microsoft Teams, and internal intranets</li>
            <li><strong>Social Media Story &amp; Carousel Cards</strong> â€” Instagram and LinkedIn carousel graphics styled with uniform card radiuses</li>
          </ul>

          <h2>Corner Radius Specifications &amp; Inscribed Margins</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            The default 20% corner radius in this editor mirrors standard mobile app icon specifications. When
            cropping headshots or brand marks into rounded squares, maintain a minimum 12% safety margin between the
            outer boundaries and critical facial features or logo typography. This prevents the four circular corner
            arcs from clipping hairline edges, chins, or letter ascenders.
          </p>

          <h2>Export Guidelines for Anti-Aliased Curved Corners</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            To preserve smooth, anti-aliased corner curves without jagged pixel fringing, always export in <strong>PNG</strong>
            or <strong>WebP</strong> format with 32-bit alpha transparency enabled. This allows the soft-corner frame to
            overlay seamlessly across light mode, dark mode, or multi-colored gradient card backdrops. Export as <strong>SVG</strong>
            when integrating into Figma or Sketch design systems requiring editable vector clip paths.
          </p>

          <p style={{ marginBottom: 32 }}>
            Compare corner curvature in our{' '}
            <a href="/blog/squircle-vs-rounded-square/">squircle vs rounded square guide</a>, check{' '}
            <a href="/tools/avatar-dimensions-all-platforms/">platform avatar dimensions</a>, or format a clean icon in{' '}
            <a href="/tools/make-logo-circle/">the logo icon tool</a>.
          </p>

          <h2>Key Rounded Square Tool Features</h2>
          <ul style={{ lineHeight: 1.8, marginBottom: 32 }}>
            <li>Standardized 20% radius math: Perfectly balanced corner curvature without awkward flat spots</li>
            <li>High-resolution master export: Scale outputs cleanly up to 4000Ã—4000 px for print and retina displays</li>
            <li>Custom border stroke: Add a 1â€“3 px contrasting stroke to define cards against low-contrast backdrops</li>
            <li>100% client-side privacy: App icon prototypes and sensitive company headshots never leave your machine</li>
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

          <ShapeLinks exclude="/shapes/rounded-square" />
        </div>
      </section>
    </main>
  );
}
