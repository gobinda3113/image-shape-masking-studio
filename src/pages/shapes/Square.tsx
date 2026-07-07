import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate: (r: string) => void; }

const SHAPE_PATH = 'M5,5 H95 V95 H5 Z';

export function SquareShapePage({ onNavigate }: Props) {
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
  useEffect(() => {
    document.title = 'Change Image Shape to Square — Free Square Photo Cropper | Change Image Shape';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Easily change image shape to square with our free online cropper. Create perfect square profile pictures, product photos, social media images, and Etsy listings. No signup, 100% private.');

    const existing = document.getElementById('square-shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'square-shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Change Image Shape to Square",
        "description": "Free online tool to crop images into perfect squares",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Square Cropper", "item": "https://changeimageshape.com/shapes/square" }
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
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Change Image Shape to Square — Free Square Photo Cropper</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Need to change image shape to square for product listings, profile photos, or social media posts?
            Our free square photo cropper creates a perfect 1:1 crop in seconds. Set exact pixel dimensions for
            any platform — Instagram, Etsy, LinkedIn, Amazon, and more. 100% private, no uploads required.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-accent)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 100 100" width="80%" height="80%" aria-hidden="true" focusable="false">
                <path d={SHAPE_PATH} fill="white" opacity="0.9" />
              </svg>
            </div>
            <div>
              <a href="/editor?shape=square" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor?shape=square')}>
                Crop to Square <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>How to Crop an Image into a Square</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Upload your image</strong> — click the upload button or drag & drop onto the canvas</li>
            <li><strong>Frame your shot</strong> — drag to adjust placement within the square bounds</li>
            <li><strong>Download</strong> — export as PNG, WebP, or JPEG</li>
          </ol>

          <h2>Use Cases for Square Images</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Product Photos</strong> — consistent square shots for Etsy, eBay, and Amazon</li>
            <li><strong>Profile Pictures</strong> — square avatars for LinkedIn, Facebook, and Slack</li>
            <li><strong>Social Media Posts</strong> — Instagram feed posts and carousels</li>
            <li><strong>Thumbnails</strong> — square YouTube video thumbnails</li>
          </ul>

          <h2>Tips for Perfect Square Crops</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Square images are the standard format for social media and e-commerce. For product photography,
            keep your product centered in the frame at 70–80% scale for consistent listing thumbnails.
            For LinkedIn and Facebook profile pictures, position your face in the center
            with some headroom above. Instagram feed posts perform best at 1080×1080 px when the main subject
            fills the frame. The square crop also works well for YouTube video thumbnails.
          </p>

          <h2>Square Shape Variations</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Beyond the standard square, the editor offers related variations. The <strong>Rounded Square</strong>
            softens the corners for a polished, modern look that works well for app icons and social media
            avatars. The <strong>Squircle</strong> blends square and circle aesthetics with continuously
            curved edges — popular for iOS-style app icons and modern UI elements. Each variation keeps the
            balanced 1:1 aspect ratio of a square but with a different visual personality.
          </p>

          <h2>Recommended Sizes for Different Platforms</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Each platform has specific square image requirements. Instagram feed posts display at
            1080×1080 px. Etsy listing photos need at least 1000×1000 px for zoom capability. Amazon
            product images require 1000×1000 px minimum for the zoom feature. eBay listing photos work
            well at 1600×1600 px. For Slack and Microsoft Teams avatars, 512×512 px is sufficient. The
            editor's custom dimension controls let you set any size up to 4000 px for perfect platform
            compliance.
          </p>

          <h2>Best Export Formats for Square Images</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            <strong>JPEG</strong> is the most practical format for square social media posts — small file size
            with good quality at 80% compression. <strong>PNG</strong> is better when you need a transparent
            background or maximum quality for product photos. <strong>WebP</strong> offers the best balance
            of quality and file size for web use. For e-commerce listings where image quality directly impacts
            sales, export as JPEG at maximum resolution and 90%+ quality.
          </p>

          <p style={{ marginBottom: 32 }}>
            For a dedicated step-by-step workflow, see the{' '}
            <a href="/tools/crop-image-square-instagram">square crop guide for Instagram</a> or the{' '}
            <a href="/tools/etsy-product-photo-tips">Etsy product photo guide</a>.
          </p>

          <h2>Features</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>100% free, no watermarks, no signups</li>
            <li>All processing in your browser — your images stay private</li>
            <li>High-quality PNG / WebP / JPEG export</li>
            <li>Transparent background support</li>
            <li>Add borders, shadows, and glow effects</li>
          </ul>

          <ShapeLinks exclude="/shapes/square" />
        </div>
      </section>
    </main>
  );
}
