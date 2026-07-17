import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate: (r: string) => void; }

export function EllipseShapePage({ onNavigate }: Props) {
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
  useEffect(() => {
    document.title = 'Ellipse Crop — Crop Photos into Oval Shapes Free | Change Image Shape';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Crop photo to ellipse online free. Use this oval shape cropper to make horizontal ellipse images for banners, badges, and artistic frames. No signup, 100% private.');

    const existing = document.getElementById('ellipse-shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'ellipse-shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Crop Image to Ellipse",
        "description": "Free online tool to crop images into horizontal ellipse (oval) shapes",
        "image": "https://changeimageshape.com/og-image.png?v=3",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Ellipse Cropper", "item": "https://changeimageshape.com/shapes/ellipse" }
        ]}
      });
      document.head.appendChild(script);
    }
    // FAQ schema
    const faqId = 'ellipse-faq-schema';
    if (!document.getElementById(faqId)) {
      const fScript = document.createElement('script');
      fScript.id = faqId;
      fScript.type = 'application/ld+json';
      fScript.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          { "@type": "Question", "name": "What's the difference between an ellipse and a circle crop?", "acceptedAnswer": { "@type": "Answer", "text": "An ellipse is a stretched circle — wider horizontally or taller vertically. A circle is perfectly symmetrical. Use an ellipse when you want to fit more of a landscape or group photo into the frame without cutting off edges. Use a circle for symmetrical profile pictures and logos." } },
          { "@type": "Question", "name": "What aspect ratio does the ellipse crop use?", "acceptedAnswer": { "@type": "Answer", "text": "The default ellipse mask uses a 3:2 width-to-height ratio, which matches standard landscape photography proportions. You can adjust this with the scale slider to stretch or compress the oval to fit your image." } },
          { "@type": "Question", "name": "Can I export an ellipse image with a transparent background?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Select the Transparent background option and export as PNG or WebP. The area outside the oval will be fully transparent, letting the ellipse float on any background color or image." } },
          { "@type": "Question", "name": "Is the ellipse crop free to use?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. The ellipse crop tool is completely free with no watermarks, no signups, and no usage limits. All processing happens in your browser." } },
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
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Ellipse Crop — Crop Photos into Oval Shapes Free</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Crop photo to ellipse online free. Use this oval shape cropper to make horizontal
            ellipse images for wide banners, badges, artistic frames, and landscape profile
            pictures. No signup, no uploads, 100% private.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 140, background: 'var(--color-accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src="/ellipse.webp" alt="Crop image into an ellipse shape - free online tool" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <div>
              <a href="/editor?shape=ellipse" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor?shape=ellipse')}>
                Crop to Ellipse <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Ellipse Crop Tool — How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
             <li><strong>Upload your image</strong> — drag & drop or click to browse; landscape photos fit the horizontal oval naturally</li>
             <li><strong>Position inside the oval</strong> — drag to center your subject, use the scale slider to zoom, and rotate for alignment — the preview updates live</li>
             <li><strong>Export with transparency</strong> — download as transparent PNG to overlay the oval on any background, or WebP for web use</li>
           </ol>

          <h2>Use Cases for Ellipse Images</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Banners & Headers</strong> — wide oval frames for website banners and blog headers</li>
            <li><strong>Photo Frames</strong> — artistic oval frames for portraits and landscape photography</li>
            <li><strong>Badges & Labels</strong> — oval name badges, price tags, and product labels</li>
            <li><strong>Profile Pictures</strong> — horizontal oval avatars for forums and creative platforms</li>
          </ul>

          <h2>Ellipse vs Circle — Key Differences</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            An ellipse is a stretched circle — wider horizontally (landscape) or taller vertically
            (portrait). The horizontal ellipse works best for landscape and wide-format images,
            fitting more of the scene into the frame than a circle would. Use a circle when you
            want a perfectly symmetrical frame, and use an ellipse when you need to match
            the proportions of a rectangular image without cropping as much of the edges.
            The horizontal ellipse is also called an "oval" and is a classic shape in
            portrait photography, particularly for vintage and formal portrait styles.
          </p>

          <h2>Tips for Ellipse Crops</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Start with a landscape-oriented photo for the best fit — the horizontal oval naturally
            matches wide images. For group photos, the ellipse frame captures more people than a
            circle. Center the subject horizontally and leave some space on the sides. For
            vintage-style portraits, pair the ellipse mask with a warm filter preset and a
            soft vignette effect. The ellipse also works well for product badges — export
            at a consistent size (like 300×200 px) for uniform badge placement across a
            product line. For social media cover images, an ellipse crop lets you fit more of
            the scene into the visible area compared to a circle, which is useful for
            Facebook banners and YouTube channel art where the full width matters.
          </p>

          <h2>Platform Sizes for Ellipse Images</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Ellipse images work well as wide-format social media graphics. For Facebook cover photos,
            export at 851×315 px and the ellipse frames the central area naturally. YouTube channel
            banners at 2560×1440 px benefit from the ellipse crop to draw focus to the center of
            the image while softening the edges. For product badges and labels, 300×200 px gives
            a consistent horizontal oval format that works across packaging and listings. LinkedIn
            banner images at 1584×396 px can use an ellipse crop to keep the subject centered and
            avoid important content getting cropped at the edges on mobile displays.
          </p>

          <h2>Best Export Formats for Ellipse Images</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            <strong>PNG</strong> with transparency is standard for oval images — the area outside
            the ellipse stays invisible on any background. <strong>WebP</strong> offers the same
            transparency with smaller file sizes. <strong>JPEG</strong> works when a solid
            background color is acceptable. <strong>SVG</strong> export preserves the ellipse
            as a vector clip-path for design software imports.
          </p>

          <h2>Features</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>100% free, no watermarks, no signups</li>
            <li>All processing in your browser — your images stay private</li>
            <li>High-quality PNG / WebP / JPEG export with transparency</li>
            <li>Custom dimensions up to 4000 px</li>
            <li>Add borders, shadows, and glow effects</li>
          </ul>

          <ShapeLinks exclude="/shapes/ellipse" />
        </div>
      </section>
    </main>
  );
}
