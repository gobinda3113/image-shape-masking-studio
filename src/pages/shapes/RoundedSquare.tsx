import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate: (r: string) => void; }

const SHAPE_PATH = 'M20,5 H80 Q95,5 95,20 V80 Q95,95 80,95 H20 Q5,95 5,80 V20 Q5,5 20,5 Z';

export function RoundedSquareShapePage({ onNavigate }: Props) {
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
  useEffect(() => {
    document.title = 'Rounded Square Crop — Crop Photos into Soft-Corner Squares Free';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Free online rounded square crop tool. Crop photos into soft-corner squares for app icons, profile pictures, and social media graphics. No signup, 100% private.');

    const existing = document.getElementById('rounded-square-shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'rounded-square-shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Rounded Square Crop — Crop Photos into Soft-Corner Squares Free",
        "description": "Free online rounded square crop tool — crop photos into soft-corner squares",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Rounded Square Cropper", "item": "https://changeimageshape.com/shapes/rounded-square" }
        ]}
      });
      document.head.appendChild(script);
    }
  }, []);

  return (
    <main>
      <section className="page-section">
        <div className="container">
          <div className="eyebrow" style={{ marginBottom: 12 }}>Shape</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Rounded Square Crop — Crop Photos into Soft-Corner Squares Free</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Use our free rounded square crop tool to crop image to rounded square online. Turn your photos into soft-corner squares for app icons, iOS-style profile pictures, and modern social media graphics. 100% private.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-accent)', borderRadius: 32, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 100 100" width="80%" height="80%" aria-hidden="true" focusable="false">
                <path d={SHAPE_PATH} fill="white" opacity="0.9" />
              </svg>
            </div>
            <div>
              <a href="/editor?shape=roundedSquare" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor?shape=roundedSquare')}>
                Crop to Rounded Square <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Rounded Square Editor — Features &amp; Capabilities</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
             The rounded square editor uses a 20% corner radius that closely matches iOS app icon
             guidelines — creating soft, approachable corners while maintaining the square's
             structural clarity. Upload your photo and the mask applies instantly. Drag to
             reposition, use the scale slider to zoom, and rotate for perfect alignment.
             The rounded square works beautifully for app icons, modern profile pictures, and
             social media graphics where a polished look matters.
           </p>
           <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
             For app store submissions, export as <strong>PNG</strong> at 1024x1024 px for iOS
             and 512x512 px for Android. <strong>WebP</strong> offers faster loading for web
             and in-app use. <strong>SVG</strong> preserves the rounded square as a vector for
             design systems. The transparent background around the corners is essential for
             the shape to blend seamlessly with different colored interfaces. No uploads,
             no signup — everything runs in your browser.
           </p>

          <h2>Use Cases for Rounded Square Images</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>App Icons</strong> — iOS and Android app icon shapes</li>
            <li><strong>Profile Photos</strong> — modern rounded avatars for websites and apps</li>
            <li><strong>Social Media Graphics</strong> — soft-corner story highlights and thumbnails</li>
            <li><strong>UI Elements</strong> — rounded cards, badges, and buttons for web design</li>
          </ul>

          <h2>Why Rounded Squares Work in Modern Design</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Rounded squares are the dominant shape in modern UI design. iOS uses rounded squares for app icons,
            Android uses rounded squares for adaptive icons, and most modern web frameworks default to rounded
            corners on cards and buttons. The rounded square combines the structural clarity of a square with
            the approachability of a circle — a shape that feels both professional and friendly.
            For app icon design, the rounded square mask ensures your image will display correctly within
            the platform's icon container guidelines. Export at 1024×1024 px for iOS App Store and 512×512 px
            for Google Play Store requirements.
          </p>

          <h2>Corner Radius Details</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            The rounded square mask uses a 20% corner radius relative to the shape size, closely matching
            Apple's iOS app icon guidelines. This creates soft, approachable corners that still maintain
            the square's structural integrity. For a more rounded look, try the Squircle shape which uses
            continuous curves. For a sharper appearance, the standard Square mask has perfect 90-degree corners.
            The rounded square offers the best middle ground for most modern design applications.
          </p>

          <h2>Best Export Formats for Rounded Square Images</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            For app icons and UI elements, <strong>PNG</strong> with transparency is the standard format —
            the rounded corners need transparency to blend seamlessly with different backgrounds.
            <strong>WebP</strong> is increasingly supported across platforms and offers better compression.
            For iOS and Android app store submissions, upload PNG files at the platform's specified
            dimensions to avoid rejection during review.
          </p>

          <h2>Features</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>100% free, no watermarks, no signups</li>
            <li>All processing in your browser — your images stay private</li>
            <li>High-quality PNG / WebP / JPEG export</li>
            <li>Transparent background support</li>
            <li>Add borders, shadows, and glow effects</li>
          </ul>

          <ShapeLinks exclude="/shapes/rounded-square" />
        </div>
      </section>
    </main>
  );
}
