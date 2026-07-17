import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate: (r: string) => void; }

export function VerticalEllipseShapePage({ onNavigate }: Props) {
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
  useEffect(() => {
    document.title = 'Vertical Ellipse Crop — Crop Photos into Tall Oval Shapes Free | Change Image Shape';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Crop photos into a vertical ellipse online free. Use this tall oval shape cropper for profile badges, portrait avatars, and artistic designs. No signup, 100% private.');

    const existing = document.getElementById('vertical-ellipse-shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'vertical-ellipse-shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Vertical Ellipse Crop",
        "description": "Free online tool to crop images into vertical ellipse (tall oval) shapes",
        "image": "https://changeimageshape.com/og-image.png?v=3",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Vertical Ellipse Cropper", "item": "https://changeimageshape.com/shapes/vertical-ellipse" }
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
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Vertical Ellipse Crop — Crop Photos into Tall Oval Shapes Free</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Crop photos into a vertical ellipse free online — use this tall oval cropper to make
            portrait-oval images for profile badges, artistic avatars, and elegant design elements.
            No signup, no uploads, 100% private.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 140, height: 200, background: 'var(--color-accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src="/vertical-ellipse.webp" alt="Crop image into a vertical ellipse shape - free online tool" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <div>
              <a href="/editor?shape=vertical-ellipse" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor?shape=vertical-ellipse')}>
                Crop to Vertical Ellipse <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Vertical Ellipse Crop Tool — How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
             <li><strong>Upload your photo</strong> — drag & drop or click to browse; portrait-oriented photos work best for the tall oval frame</li>
             <li><strong>Position inside the oval</strong> — drag to center your subject, use the scale slider to zoom, and rotate for alignment — the preview updates live</li>
             <li><strong>Export with transparency</strong> — download as transparent PNG to overlay the oval image on any background, or WebP for web use</li>
           </ol>

          <h2>Use Cases for Vertical Ellipse Images</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Profile Badges</strong> — tall oval avatars for forums, gaming profiles, and membership badges</li>
            <li><strong>Artistic Portraits</strong> — creative portrait crops with an elegant, elongated frame</li>
            <li><strong>Design Elements</strong> — decorative oval shapes for invitations, certificates, and branding</li>
            <li><strong>Product Badges</strong> — oval stickers and labels for product packaging and merchandise</li>
          </ul>

          <h2>Ellipse Shapes — Vertical vs Horizontal</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            The vertical ellipse (tall oval) is ideal for portrait-oriented images — it frames faces
            and full-body shots naturally since it mirrors the proportions of a portrait photograph.
            A horizontal ellipse works better for landscape photos, group shots, and wide banners.
            Both are available in the full editor. The vertical ellipse is sometimes called a
            "portrait oval" and is commonly used in vintage-inspired portrait framing, academic
            profile badges, and ornamental design work.
          </p>

          <h2>Tips for Vertical Ellipse Crops</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Start with a portrait-oriented photo for the best fit — the tall oval naturally matches
            the proportions of vertical images. Center the subject's face in the upper-middle area
            of the oval where the shape is widest. For profile badges, export at 400×500 px or
            200×250 px depending on the platform. Add a thin border around the oval edge to define
            the shape against light or busy backgrounds. The vertical ellipse pairs well with
            vintage and elegant design themes — try it with a warm filter preset and a soft
            shadow effect for a classic portrait look.
          </p>

          <h2>Best Export Formats for Vertical Ellipse Images</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            <strong>PNG</strong> with transparency is the standard for oval images — the transparent
            area outside the ellipse lets it sit cleanly on any background. <strong>WebP</strong>
            offers the same transparency with smaller file sizes for web use. <strong>JPEG</strong>
            works for solid-background uses like badges on white cards. <strong>SVG</strong> export
            preserves the ellipse as a vector clip-path for design software imports.
          </p>

          <h2>Features</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>100% free, no watermarks, no signups</li>
            <li>All processing in your browser — your images stay private</li>
            <li>High-quality PNG / WebP / JPEG export with transparency</li>
            <li>Custom dimensions up to 4000 px</li>
            <li>Add borders, shadows, and glow effects</li>
          </ul>

          <ShapeLinks exclude="/shapes/vertical-ellipse" />
        </div>
      </section>
    </main>
  );
}
