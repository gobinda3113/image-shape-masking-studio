import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate: (r: string) => void; }

const SHAPE_PATH = 'M50,2 A48,48 0 1,1 49.99,2 Z';

export function CircleShapePage({ onNavigate }: Props) {
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
  useEffect(() => {
    document.title = 'Crop Image into Circle — Photo Shape Circle Editor Free | Change Image Shape';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Image shape changer to circle — free photo shape circle editor online. Crop image into circle free online — create perfect circular profile pictures, round logos, and avatars. No signup, no watermarks, 100% private.');

    const existing = document.getElementById('circle-shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'circle-shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Crop Image into Circle",
        "description": "Free online tool to crop images into perfect circles",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Circle", "item": "https://changeimageshape.com/shapes/circle" }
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
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Crop Image into Circle — Photo Shape Circle Editor</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            The best image shape changer to circle — use this free photo shape circle editor online
            without signup or uploads. Perfect for profile pictures, logos, stickers, and more.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 100 100" width="80%" height="80%" aria-hidden="true" focusable="false">
                <path d={SHAPE_PATH} fill="white" opacity="0.9" />
              </svg>
            </div>
            <div>
              <a href="/editor?shape=circle" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor?shape=circle')}>
                Crop to Circle <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Free Circle Crop Tool — How to Crop an Image into a Circle</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Upload your image</strong> — click the upload button or drag & drop onto the canvas</li>
            <li><strong>Position within the circle</strong> — drag to adjust placement, use zoom for precision</li>
            <li><strong>Download</strong> — export as PNG with transparent background, WebP, or JPEG</li>
          </ol>

          <h2>Use Cases for Circular Images</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Profile Pictures</strong> — Instagram, Twitter, LinkedIn, and Discord avatars</li>
            <li><strong>Logos & Brand Marks</strong> — circular brand icons and badges</li>
            <li><strong>Stickers</strong> — round sticker designs for print and digital</li>
            <li><strong>Thumbnails</strong> — circular YouTube and social media thumbnails</li>
          </ul>

          <p style={{ marginBottom: 32 }}>
            For a dedicated step-by-step workflow, see the{' '}
            <a href="/tools/crop-image-circle-profile-picture">circle profile picture guide</a> or the{' '}
            <a href="/tools/make-logo-circle">round logo creator guide</a>.
          </p>

          <h2>Tips for Perfect Circle Crops</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            For the best circular crop results, start with a square source image — it fills the circle mask naturally
            without awkward empty spaces. Center your subject's face or focal point in the middle of the frame,
            since the circle draws the eye inward. Export with a transparent PNG background if you plan to overlay
            the circular image on colored backgrounds or social media banners. For print projects, set the export
            resolution to at least 300 DPI by using a high source image and the custom dimensions up to 4000 px.
            A thin white or dark border around the circle edge gives a polished, finished look that works well
            for profile avatars and brand icons.
          </p>

          <h2>Best Export Formats for Circle Images</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            <strong>PNG</strong> is the best choice for circular profile pictures and logos — it preserves full transparency
            around the circle edge and delivers lossless quality. <strong>WebP</strong> offers the same transparency support
            with significantly smaller file sizes for web use. <strong>JPEG</strong> works for solid-background circle images
            where file size matters most. <strong>SVG</strong> export creates a vector container with the circular mask,
            ideal for importing into design tools like Figma, Illustrator, or Photoshop for further editing.
          </p>

          <h2>Platform-Size Guide for Circular Profile Photos</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Different platforms display circular avatars at different resolutions. Instagram and Twitter display
            profile photos at 320×320 px and 400×400 px respectively — exporting at 400×400 px covers both.
            LinkedIn uses 400×400 px for profile photos. Discord avatars display at 128×128 px but uploading
            at 512×512 px ensures crisp rendering on Retina displays. For YouTube channel icons, export at
            800×800 px for the best quality across all devices.
          </p>

          <h2>Features</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>100% free, no watermarks, no signups</li>
            <li>All processing in your browser — your images stay private</li>
            <li>High-quality PNG / WebP / JPEG export</li>
            <li>Transparent background support</li>
            <li>Add borders, shadows, and glow effects</li>
          </ul>

          <ShapeLinks exclude="/shapes/circle" />
        </div>
      </section>
    </main>
  );
}
