import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate: (r: string) => void; }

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
    "a": "Export at 1024×1024 px as a PNG with transparency. iOS applies its own rounded square mask overlay, so uploading at the full resolution gives you control over the final look on all device sizes."
  },
  {
    "q": "Can I use rounded square images for PWA icons?",
    "a": "Yes. Progressive web apps commonly use rounded square icons at 192×192 px and 512×512 px. Export with transparency and the platform will display the rounded corners correctly."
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
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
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
            "https://www.linkedin.com/in/gobinda-adhikari-1896b2247/"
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
            <a href="/shapes" onClick={(e) => nav(e, '/shapes')} style={{ color: 'var(--color-text-muted)' }}>Shapes</a>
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
            Updated July 2026 · By <a href="/about" style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>Gobinda Adhikari</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-accent)', borderRadius: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src="/rounded-square-small.webp" srcSet="/rounded-square-small.webp 300w, /rounded-square.webp 2048w" sizes="140px" width="140" height="140" alt="Crop image into a rounded square shape - free online tool" style={{ objectFit: 'contain' }} />
            </div>
            <div>
              <a href="/editor?shape=roundedSquare" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor?shape=roundedSquare')}>
                Crop to Rounded Square <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Rounded Square Crop Tool: How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
             <li><strong>Upload your photo</strong>. Drag & drop or click to browse. JPG, PNG, WebP, and GIF all supported.</li>
             <li><strong>Position in the soft-corner frame</strong>. The mask uses a 20% corner radius matching iOS guidelines. Drag to center your subject, use the scale slider to zoom, and rotate for alignment. The preview updates live.</li>
             <li><strong>Export at platform sizes</strong>. Download as transparent PNG at 1024×1024 px for iOS App Store or 512×512 px for Google Play. WebP for web-optimized delivery. SVG for design system imports.</li>
           </ol>

          <h2>Use Cases for Rounded Square Images</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>App Icons</strong> — iOS, Android, and progressive web app icon masks</li>
            <li><strong>Profile Photos</strong> — modern rounded avatars for websites, apps, and forums</li>
            <li><strong>Social Media Graphics</strong> — Instagram story highlights, YouTube thumbnails, and branded tiles</li>
            <li><strong>UI Elements</strong> — rounded cards, badges, notification icons, and design system components</li>
          </ul>

          <h2>Why Rounded Squares Work in Modern Design</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            iOS uses rounded squares for app icons, Android uses them for adaptive icons, and most web
            frameworks default to rounded corners on cards and buttons. The rounded square keeps the
            structural clarity of a square and adds the softness of a circle — professional but
            approachable. In app icon design, the rounded square mask means your image displays correctly
            inside the platform's icon container without awkward cropping or forced scaling.
          </p>

          <h2>Tips for Perfect Rounded Square Crops</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Start with a square source image for the best rounded square crop — it fills the frame naturally
            without empty corners. Center your subject because the rounded corners draw the eye inward toward
            the middle of the image. For app icons, leave some padding around the edges (10–15% margin) so
            important content doesn't get clipped by the corner radius. iOS automatically applies a masked
            rounded square overlay to app icons, so uploading an already-rounded image at 1024×1024 px
            gives you full control over the final look. For web UI elements like profile pictures and badges,
            a 20% corner radius (matching this tool) is the standard recommendation. Add a thin border or
            drop shadow to make the rounded square stand out against busy backgrounds. See the{' '}
            <a href="/tools/crop-image-rounded-square">rounded square crop guide</a>
            for a step-by-step walkthrough.
          </p>

          <h2>Corner Radius: Rounded Square vs Squircle vs Square</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            The rounded square in this tool uses a 20% corner radius, matching Apple's iOS app icon
            guidelines. This gives you soft, polished corners that still keep the square's clean
            structure. For comparison, the <a href="/shapes/squircle">Squircle</a> uses continuous curve
            mathematics (super-ellipse) for a smoother, more organic rounded shape — popular in modern
            Android and iOS design. The standard <a href="/shapes/square">Square</a> has perfect 90-degree
            corners for a crisp, sharp look. The rounded square offers the best middle ground:
            professional enough for corporate branding, soft enough for consumer apps.
          </p>

          <h2>Platform Sizes for Rounded Square Images</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Each platform has specific size requirements for rounded square app icons and images. iOS App Store
            requires 1024×1024 px PNG with no transparency. Google Play Store uses 512×512 px adaptive icons.
            For PWA icons, the recommended sizes are 192×192 px and 512×512 px. For social media profile
            pictures with rounded corners, export at 400×400 px for LinkedIn, 320×320 px for most forums,
            and 512×512 px for Discord and Slack. The editor's custom dimensions go up to 4000 px, so
            you can hit any platform spec.
          </p>

          <h2>Best Export Formats for Rounded Square Images</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            For app icons and UI elements, <strong>PNG</strong> with transparency is the standard —
            the rounded corners rely on transparency to layer cleanly over different background colors.
            <strong>WebP</strong> delivers the same transparency support with significantly smaller file
            sizes for web delivery. <strong>JPEG</strong> works for social media thumbnails where a solid
            background is acceptable. <strong>SVG</strong> export wraps your image in a vector clip-path
            container — ideal for importing into Figma, Sketch, or Adobe XD design systems where the
            rounded square mask needs to remain editable.
          </p>

          <p style={{ marginBottom: 32 }}>
            See the <a href="/tools/crop-image-rounded-square">rounded square crop guide</a> for a
            step-by-step walkthrough, or check the{' '}
            <a href="/tools/app-icon-size-guide">app icon size guide</a>,{' '}
            <a href="/tools/ios-app-icon-sizes">iOS app icon dimensions</a>, and{' '}
            <a href="/tools/android-adaptive-icon-guide">Android adaptive icon guide</a>.
          </p>

          <h2>Features</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>20% corner radius matching iOS app icon guidelines for a polished, platform-ready look</li>
            <li>Upload at 1024×1024 px for App Store, 512×512 px for Google Play adaptive icons</li>
            <li>Leave 10-15% padding around edges so important content isn't clipped by the corner radius</li>
            <li>Transparent PNG export for app icon submissions where the platform applies its own background</li>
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

          <ShapeLinks exclude="/shapes/rounded-square" />
        </div>
      </section>
    </main>
  );
}
