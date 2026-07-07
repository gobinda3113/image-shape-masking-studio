import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate: (r: string) => void; }

const SHAPE_PATH = 'M50,5 C77,5 95,23 95,50 C95,77 77,95 50,95 C23,95 5,77 5,50 C5,23 23,5 50,5 Z';

export function SquircleShapePage({ onNavigate }: Props) {
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
  useEffect(() => {
    document.title = 'Change Image Shape to Squircle — Free Squircle Cropper';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Easily change image shape to squircle with our free online cropper. Create modern squircle-shaped profile pictures, app icons, and badges. No signup, 100% private.');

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
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Squircle Cropper", "item": "https://changeimageshape.com/shapes/squircle" }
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
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Change Image Shape to Squircle — Free Squircle Cropper</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Need to change image shape to squircle? Our free tool creates modern squircle-shaped images — the perfect blend of square and circle. 100% private.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-accent)', borderRadius: 40, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 100 100" width="80%" height="80%" aria-hidden="true" focusable="false">
                <path d={SHAPE_PATH} fill="white" opacity="0.9" />
              </svg>
            </div>
            <div>
              <a href="/editor?shape=squircle" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor?shape=squircle')}>
                Crop to Squircle <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Squircle Editor — Features &amp; Capabilities</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
             The squircle editor applies a super-ellipse mask with continuous curvature —
             unlike a rounded square, the entire perimeter is a single smooth curve with no
             visible corner joints. This gives a softer, more premium appearance that Apple
             popularized with iOS 7. Upload your image and the squircle mask clips it instantly.
             Drag to position your subject, use the scale slider to control the fill, and
             rotate for the perfect composition within the organic curved frame.
           </p>
           <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
             For app store submissions, export as <strong>PNG</strong> at 1024x1024 px for iOS
             and 512x512 px for Google Play. <strong>WebP</strong> is suitable for web and
             in-app use where file size matters. <strong>SVG</strong> export preserves the
             squircle mask as a vector for design systems and responsive web applications.
             The transparent background around the continuous curve is essential for the
             squircle to blend seamlessly with any interface. Runs entirely in your browser.
           </p>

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
            more organic appearance that feels more modern and refined. Apple popularized the squircle with iOS 7
 and it has since become the standard shape for app icons across major platforms. The squircle's
continuous curve also has no visible corner joints — a clean look for high-end
brand identities and premium UI elements.
          </p>

          <h2>Squircle vs Rounded Square: Key Differences</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            The main difference is mathematical. A rounded square has straight edges connected by quarter-circle
            corners — you can see where the straight section ends and the curve begins. A squircle's curvature
            is continuous across the entire perimeter, transitioning seamlessly from edge to corner without any
            inflection points. This makes the squircle appear softer and more premium. For iOS app icons,
            Apple specifically requires a squircle mask. For Android adaptive icons, a squircle provides the
            most modern appearance. The editor supports both shapes so you can choose based on your platform
            requirements and design preferences.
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
            <li>100% free, no watermarks, no signups</li>
            <li>All processing in your browser — your images stay private</li>
            <li>High-quality PNG / WebP / JPEG export</li>
            <li>Transparent background support</li>
            <li>Add borders, shadows, and glow effects</li>
          </ul>

          <ShapeLinks exclude="/shapes/squircle" />
        </div>
      </section>
    </main>
  );
}
