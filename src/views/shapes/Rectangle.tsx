import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import { navigateTo } from '../../nav';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate?: (r: string) => void; }

const FAQS = [
  {
    "q": "What's the best rectangle aspect ratio for social media?",
    "a": "16:9 is the most versatile â€” it works for YouTube thumbnails, Facebook cover photos, Twitter headers, and blog featured images. The editor includes 16:9, 4:3, and 3:2 as preset options."
  },
  {
    "q": "Can I crop a portrait photo into a landscape rectangle?",
    "a": "Yes. Upload any photo and use the Scale and Position controls to choose which part of the image fills the rectangle frame. Add a background color or gradient for portrait source images that don't fill the 16:9 width naturally."
  },
  {
    "q": "What size should I use for a YouTube banner?",
    "a": "YouTube channel art requires 2560Ã—1440 px. The safe area where text and logos won't be cropped is 1546Ã—423 px centered. Export at the full resolution and let YouTube handle the responsive scaling."
  },
  {
    "q": "Is there a recommended resolution for print rectangles?",
    "a": "For print, export at 300 DPI. A 6Ã—4 inch print needs 1800Ã—1200 px. The editor supports custom dimensions up to 4000 px, which covers most standard print sizes."
  },
  {
    "q": "Can I add a background color to fill empty space in a rectangle crop?",
    "a": "Yes. The editor includes solid and gradient background options. When your source image doesn't fill the full rectangle dimensions, a matching background color ties the image together. This is useful for product banners and social media headers."
  },
  {
    "q": "Can I resize a rectangle image to a different aspect ratio?",
    "a": "Yes. The editor lets you set custom width and height values. Switch from 16:9 to 4:3 or any custom ratio. Use the aspect ratio lock to maintain proportions, or unlock it to crop freely. Common sizes like 1200x630 px for Open Graph are available as presets."
  }
];

export function RectangleShapePage({ onNavigate }: Props) {
  const go = onNavigate ?? navigateTo;
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); go(r); };
  useEffect(() => {
    document.title = 'Rectangle Crop: Free Rectangle Image Cropper';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Crop photos into landscape rectangles online free for YouTube thumbnails, banners, Open Graph cards, and product photos. Private browser processing.');

    const existing = document.getElementById('rectangle-shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'rectangle-shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Crop Image to Rectangle",
        "description": "Free online tool to crop images into horizontal rectangles",
        "image": "https://changeimageshape.com/og-image.webp?v=3",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Rectangle Cropper", "item": "https://changeimageshape.com/shapes/rectangle" }
        ]}
      });
      document.head.appendChild(script);
    }
      // Author schema
      const authorId = 'rectangle-author-schema';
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
    const faqId = 'rectangle-faq-schema';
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
            <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>Rectangle Crop</span>
          </nav>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Shape</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Rectangle Crop: Free Rectangle Image Cropper</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Crop photos into landscape rectangles. Use this rectangle cropper for product banners,
            social media headers, and print layouts. All processing stays on your device.
          </p>

          <div className="meta" style={{ marginBottom: 28, fontSize: 13, color: 'var(--color-text-subtle)' }}>
            Updated October 2026 Â· By <a href="/about/" style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>Gobinda Adhikari</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 140, background: 'var(--color-accent)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src="/rectangle-small.webp" srcSet="/rectangle-small.webp 300w, /rectangle.webp 2048w" sizes="200px" width="200" height="140" alt="Crop image into a rectangle shape - free online tool" style={{ objectFit: 'contain' }} />
            </div>
            <div>
              <a href="/editor/#shape=rectangle" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor/#shape=rectangle')}>
                Crop to Rectangle <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Landscape Rectangle Tool: How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
             <li><strong>Upload any camera or digital image</strong>. Drag &amp; drop RAW, JPEG, PNG, or WebP captures onto the browser surface.</li>
             <li><strong>Lock your target aspect ratio</strong>. Select standard 16:9 widescreen, 3:2 camera native, or 4:3 display presets, then reposition your focal subject.</li>
             <li><strong>Download high-speed web or print assets</strong>. Export directly as optimized JPEG for lightning-fast web delivery, or lossless PNG for presentation graphics.</li>
           </ol>

          <h2>Why the Landscape Rectangle Remains the Foundation of Digital Media</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Despite the popularity of vertical smartphone video, landscape rectangles remain the dominant format for
            desktop web navigation, cinematic video streaming, and corporate presentations. The human ocular field is
            horizontally expansive, allowing landscape rectangles to present subjects within rich environmental contexts
            without sacrificing horizon breadth or rule-of-thirds compositional depth.
          </p>

          <h2>Core Digital Channels for Rectangular Imagery</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>YouTube HD Video Thumbnails (16:9 Â· 1280Ã—720 px)</strong> â€” The critical click-through driver for video search feeds</li>
            <li><strong>Social Open Graph Previews (1.91:1 Â· 1200Ã—630 px)</strong> â€” Rich preview metadata cards for Twitter, Facebook, and LinkedIn links</li>
            <li><strong>Website Hero &amp; Feature Banners (2:1 to 16:9)</strong> â€” Wide desktop banners establishing brand storytelling</li>
            <li><strong>Keynote &amp; Slide Decks (16:9 Â· 1920Ã—1080 px)</strong> â€” Professional presentation imagery formatted for conference projectors</li>
          </ul>

          <h2>Safe-Zone Guidelines &amp; Composition Tactics</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            When designing wide rectangular headers (such as LinkedIn company banners at 1128Ã—191 px or YouTube channel
            art at 2560Ã—1440 px), different devices crop peripheral edges unpredictably. Keep focal subjects, text,
            and logos within the central 70% safe zone. Position faces along the left or right vertical third lines,
            leaving generous negative space for marketing copy and search-friendly visual hierarchy.
          </p>

          <h2>Export Formats for Rectangular Web Assets</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            For expansive web headers and photography, <strong>JPEG</strong> encoded at 82â€“85% quality provides the
            ideal balance between crisp gradient fidelity and minimal kilobyte weight. For modern web architectures,
            <strong>WebP</strong> cuts payload sizes by an additional 25â€“30%, directly improving Google Core Web Vitals
            and Largest Contentful Paint (LCP) benchmarks. Use <strong>PNG</strong> when graphics contain sharp text overlays.
          </p>

          <p style={{ marginBottom: 32 }}>
            Need exact pixel presets or responsive layouts? Open the{' '}
            <a href="/tools/resize/">image resize tool</a>, browse{' '}
            <a href="/tools/social-media-profile-picture-sizes/">social media image dimensions</a>, or jump straight into the{' '}
            <a href="/editor/#shape=rectangle">rectangle shape editor</a>.
          </p>

          <h2>Key Rectangle Cropping Features</h2>
          <ul style={{ lineHeight: 1.8, marginBottom: 32 }}>
            <li>Rigid aspect ratio locking: 16:9, 4:3, 3:2, and custom widescreen proportions without distortion</li>
            <li>Lossless bicubic resampling: Smooth downscaling preserving fine hair and text sharpness</li>
            <li>Preset platform dimensions: Instant output scaling for YouTube, LinkedIn, and Open Graph cards</li>
            <li>In-memory canvas operations: Zero server uploads, guaranteeing total commercial confidentiality</li>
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

          <ShapeLinks exclude="/shapes/rectangle" />
        </div>
      </section>
    </main>
  );
}
