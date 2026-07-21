import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate: (r: string) => void; }

export function VerticalEllipseShapePage({ onNavigate }: Props) {
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
  useEffect(() => {
    document.title = 'Vertical Ellipse Crop: Crop Photos into Tall Oval Shapes | Change Image Shape';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Crop photos into vertical ellipse (tall oval) shapes with this free online tool. Use for profile badges, portrait avatars, and artistic designs. Private browser-based processing.');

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
        "image": "https://changeimageshape.com/og-image.webp?v=3",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Vertical Ellipse Cropper", "item": "https://changeimageshape.com/shapes/vertical-ellipse" }
        ]}
      });
      document.head.appendChild(script);
    }
    // FAQ schema
    const faqId = 'vertical-ellipse-faq-schema';
    if (!document.getElementById(faqId)) {
      const fScript = document.createElement('script');
      fScript.id = faqId;
      fScript.type = 'application/ld+json';
      fScript.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          { "@type": "Question", "name": "What's the difference between a vertical ellipse and a regular ellipse?", "acceptedAnswer": { "@type": "Answer", "text": "A vertical ellipse is taller than it is wide (portrait orientation), while a regular ellipse is wider than it is tall (landscape). Use vertical ellipse for portrait photos, profile badges, and full-body shots. Use horizontal ellipse for landscape photos, banners, and wide group shots." } },
          { "@type": "Question", "name": "What size should I export a vertical ellipse for a profile badge?", "acceptedAnswer": { "@type": "Answer", "text": "For profile badges and forum avatars, 400×500 px or 200×250 px work well. For gaming profiles and membership badges where the oval format is standard, export at 512×640 px for crisp rendering on Retina displays." } },
          { "@type": "Question", "name": "Can I add a border to my vertical ellipse crop?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. The editor lets you add borders with adjustable width (1-30 px) and any color. A thin dark border helps define the oval edge against light backgrounds, while a gold or white border adds an elegant frame for profile badges." } },
          { "@type": "Question", "name": "Does the vertical ellipse crop work for printed invitations?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Export at 300 DPI equivalent resolution using the custom dimensions up to 4000 px. The vertical oval is a classic shape for wedding invitations, save-the-date cards, and formal announcement framing." } },
        ]
      });
      document.head.appendChild(fScript);
    }
  }, []);

  return (
    <main>
      <section className="page-section">
        <div className="container">
          <div className="eyebrow" style={{ marginBottom: 12 }}>Shape</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Vertical Ellipse Crop: Crop Photos into Tall Oval Shapes</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Crop photos into vertical ellipse (tall oval) shapes. Use this tool for portrait-oval
            profile badges, artistic avatars, and elegant design elements. All processing stays on your device.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 140, height: 200, background: 'var(--color-accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src="/vertical-ellipse-small.webp" srcSet="/vertical-ellipse-small.webp 300w, /vertical-ellipse.webp 2048w" sizes="140px" width="140" height="200" alt="Crop image into a vertical ellipse shape - free online tool" style={{ objectFit: 'contain' }} />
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
            200×250 px depending on the platform.             Add a thin border around the oval edge to define
            the shape against light or busy backgrounds. The vertical ellipse pairs well with
            vintage design themes — try it with a warm filter preset and a soft
            shadow effect for a classic portrait look. For full-body fashion shots, position the
            subject so their head falls in the upper third and the body extends through the
            wider middle section of the oval. The tall proportions also work for
            smartphone wallpapers — export at 1080×1920 px for a full-screen oval crop
            with the subject centered.
          </p>

          <h2>Platform Sizes for Vertical Ellipse Images</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            For Discord and gaming profile badges, 512×640 px gives a tall oval that stands out
            in circular avatar grids. For forum profile pictures that use oval frames,
            400×500 px is a common size. Instagram story highlights can use the tall oval
            as a custom cover icon at 180×320 px. For membership cards and
            digital ID badges, 300×400 px at 300 DPI gives a clean oval badge
            layout. Academic institutions and professional organizations often use the
            vertical oval for official profile badges — export at the highest available
            resolution (up to 4000 px) for print-ready quality.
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
            <li>Tall oval format mirrors portrait photo proportions for natural subject framing</li>
            <li>Discord and gaming badges at 512×640 px, forum profiles at 400×500 px</li>
            <li>Academic and professional organizations use the vertical oval for official profile badges</li>
            <li>Export at 300 DPI for print-ready membership cards and official identification badges</li>
            <li>100% free, no signups, all processing stays in your browser</li>
          </ul>

          <ShapeLinks exclude="/shapes/vertical-ellipse" />
        </div>
      </section>
    </main>
  );
}
