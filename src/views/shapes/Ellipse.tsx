import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import { navigateTo } from '../../nav';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate?: (r: string) => void; }

const FAQS = [
  {
    "q": "What's the difference between an ellipse and a circle crop?",
    "a": "An ellipse is a stretched circle â€” wider horizontally or taller vertically. A circle is perfectly symmetrical. Use an ellipse when you want to fit more of a landscape or group photo into the frame without cutting off edges. Use a circle for symmetrical profile pictures and logos."
  },
  {
    "q": "What aspect ratio does the ellipse crop use?",
    "a": "The default ellipse mask uses a 3:2 width-to-height ratio, which matches standard landscape photography proportions. You can adjust this with the scale slider to stretch or compress the oval to fit your image."
  },
  {
    "q": "Can I export an ellipse image with a transparent background?",
    "a": "Yes. Select the Transparent background option and export as PNG or WebP. The area outside the oval will be fully transparent, letting the ellipse float on any background color or image."
  },
  {
    "q": "Is the ellipse crop free to use?",
    "a": "Yes. The ellipse crop tool is completely free with no watermarks, no signups, and no usage limits. All processing happens in your browser."
  },
  {
    "q": "What are common uses for ellipse crop images?",
    "a": "Ellipse crops work well for Facebook cover photos, landscape profile pictures, wide product badges, award seals, and artistic photo frames. The oval shape creates a softer alternative to rectangles while fitting more content than a circle crop."
  },
  {
    "q": "Can I rotate the ellipse crop to create a diagonal oval?",
    "a": "Yes. Use the rotation slider to angle the oval crop. A slight rotation creates a dynamic, off-axis look for modern designs. For product badges and labels, a 45-degree rotated oval adds visual interest compared to a standard horizontal frame."
  }
];

export function EllipseShapePage({ onNavigate }: Props) {
  const go = onNavigate ?? navigateTo;
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); go(r); };
  useEffect(() => {
    document.title = 'Ellipse Crop: Crop Photos into Oval Shapes';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Crop photos into horizontal ellipse and oval shapes online free for banners, badges, and vignettes with transparent PNG export. No signup needed.');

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
        "image": "https://changeimageshape.com/og-image.webp?v=3",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Ellipse Cropper", "item": "https://changeimageshape.com/shapes/ellipse" }
        ]}
      });
      document.head.appendChild(script);
    }
      // Author schema
      const authorId = 'ellipse-author-schema';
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
    const faqId = 'ellipse-faq-schema';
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
            <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>Ellipse Crop</span>
          </nav>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Shape</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Ellipse Crop: Crop Photos into Oval Shapes</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Crop photos into ellipse (oval) shapes with this free online tool. The horizontal oval works well for wide banners, Facebook cover photos, landscape profile pictures, artistic frames, and product badges. Its 3:2 aspect ratio matches standard landscape photography proportions. All processing stays on your device.
          </p>

          <div className="meta" style={{ marginBottom: 28, fontSize: 13, color: 'var(--color-text-subtle)' }}>
            Updated October 2026 Â· By <a href="/about/" style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>Gobinda Adhikari</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 140, background: 'var(--color-accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src="/ellipse-small.webp" srcSet="/ellipse-small.webp 300w, /ellipse.webp 2048w" sizes="200px" width="200" height="140" alt="Crop image into an ellipse shape - free online tool" style={{ objectFit: 'contain' }} />
            </div>
            <div>
              <a href="/editor/#shape=ellipse" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor/#shape=ellipse')}>
                Crop to Ellipse <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Horizontal Ellipse Tool: How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
             <li><strong>Load your landscape photo</strong>. Drag &amp; drop standard 3:2, 4:3, or 16:9 images. Wide proportions align naturally with horizontal oval curves.</li>
             <li><strong>Position the horizontal meridian</strong>. Center subjects along the wide major axis, adjusting scale to give lateral subjects breathing room near curved ends.</li>
             <li><strong>Download with alpha transparency</strong>. Export as 32-bit PNG or WebP to allow the smooth oval curves to float on any website backdrop without white boxes.</li>
           </ol>

          <h2>Why Horizontal Oval Framing Outperforms Symmetrical Circles</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Human binocular field-of-view is wider than it is tall. While symmetrical circles force severe lateral
            cropping on panoramic shots and multi-person portraits, a horizontal ellipse accommodates side-by-side subjects,
            horizon expanses, and elongated automotive or travel badges without cutting off key context. The curved oval
            perimeter removes aggressive rectangular corner angles while preserving the natural horizontal narrative of
            landscape photography.
          </p>

          <h2>Creative &amp; Commercial Uses for Horizontal Ovals</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Dual-Subject &amp; Couple Cameos</strong> â€” Romantic anniversary portraits, wedding celebration cards, and family duo keepsakes</li>
            <li><strong>Automotive &amp; Travel Decals</strong> â€” Retro Euro-style oval country bumper stickers, classic car club badges, and rally plaques</li>
            <li><strong>Website Hero &amp; Feature Vignettes</strong> â€” Soft horizontal image pills bridging section transitions in modern landing page design</li>
            <li><strong>Vintage Seals &amp; Product Badges</strong> â€” Apothecary packaging, craft beer labels, and artisanal certified stamp graphics</li>
          </ul>

          <h2>Composition Strategies for Wide Oval Framing</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Maintain an eccentricity ratio near 3:2 or 16:10 to prevent the top and bottom arcs from flattening
            into industrial capsule shapes. Align primary eye-lines or horizon vistas strictly along the horizontal
            center line. Allow at least 12â€“15% lateral margin on the left and right extremities so the curving oval
            arcs do not bisect shoulders, companion subjects, or outer typography.
          </p>

          <h2>Export Formats for Smooth Oval Curves</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Always export oval graphics in <strong>PNG</strong> or <strong>WebP</strong> format. These deliver
            lossless 32-bit alpha transparency along the mathematically continuous curved perimeter, ensuring the
            smooth oval contour blends cleanly across dark mode themes and patterned surfaces. Use <strong>SVG</strong>
            export when generating vector clipping paths for responsive CSS <code>clip-path: ellipse()</code> layouts.
          </p>

          <p style={{ marginBottom: 32 }}>
            Looking for different geometric frames? Compare with our{' '}
            <a href="/shapes/circle/">circle shape editor</a>,{' '}
            <a href="/shapes/vertical-ellipse/">vertical oval portrait tool</a>, or explore{' '}
            <a href="/tools/social-media-profile-picture-sizes/">social media image dimensions</a>.
          </p>

          <h2>Key Ellipse Tool Features</h2>
          <ul style={{ lineHeight: 1.8, marginBottom: 32 }}>
            <li>Mathematical Bezier curvature: Zero raster stairstepping or jagged oval boundaries</li>
            <li>Proportional landscape framing: Optimized for 3:2 and 16:9 widescreen photography</li>
            <li>Custom stroke border ring: Highlight oval decals with gold, chrome, or solid color outlines</li>
            <li>Private browser rendering: All image resampling executes locally with zero cloud uploads</li>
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

          <ShapeLinks exclude="/shapes/ellipse" />
        </div>
      </section>
    </main>
  );
}
