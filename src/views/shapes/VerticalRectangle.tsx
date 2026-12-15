import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import { navigateTo } from '../../nav';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate?: (r: string) => void; }

const FAQS = [
  {
    "q": "What aspect ratio should I use for Instagram Stories with a vertical rectangle?",
    "a": "Instagram Stories use a 9:16 aspect ratio (1080Ã—1920 px). This fills the entire phone screen without black bars. The editor has this as a preset option."
  },
  {
    "q": "Can I crop a horizontal photo into a vertical rectangle?",
    "a": "Yes. Upload any photo and the vertical rectangle mask clips your image. Use the Scale and Position controls to choose which part of the image shows. For horizontal source images, you may want to add a background color or gradient to fill the empty areas."
  },
  {
    "q": "What size should I use for fashion product photos?",
    "a": "Fashion product photos on Etsy and Shopify typically use 4:5 aspect ratio (1000Ã—1250 px or 2000Ã—2500 px). This vertical format shows full outfits naturally and performs well on mobile shopping apps."
  },
  {
    "q": "Does the vertical rectangle crop work for TikTok thumbnails?",
    "a": "Yes. TikTok video covers use a 9:16 portrait format. Export at 1080Ã—1920 px for the best quality on all devices. The vertical rectangle mask keeps your subject centered."
  },
  {
    "q": "What's the best export format for vertical rectangle images?",
    "a": "PNG with transparency works well for mobile banners and app splash screens. JPEG at high quality is best for Instagram Stories and TikTok covers where file size matters. WebP offers the best compression for web-based portrait displays."
  },
  {
    "q": "What orientation works best for vertical rectangle photos?",
    "a": "Portrait-oriented source photos fit the vertical rectangle naturally. Full-body shots, fashion product photos, and mobile photography work best. For best results, match the subject orientation to the vertical frame so there is minimal empty space at the top and bottom."
  }
];

export function VerticalRectangleShapePage({ onNavigate }: Props) {
  const go = onNavigate ?? navigateTo;
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); go(r); };
  useEffect(() => {
    document.title = 'Vertical Rectangle Crop: Crop Photos into Tall Rectangles';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Crop photos into vertical rectangles online free for mobile banners, Pinterest pins, and portrait product shots. Client-side privacy, no signup.');

    const existing = document.getElementById('vertical-rectangle-shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'vertical-rectangle-shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Crop Image to Vertical Rectangle",
        "description": "Free online tool to crop images into tall vertical rectangles",
        "image": "https://changeimageshape.com/og-image.webp?v=3",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Vertical Rectangle Cropper", "item": "https://changeimageshape.com/shapes/vertical-rectangle" }
        ]}
      });
      document.head.appendChild(script);
    }
      // Author schema
      const authorId = 'vertical-rectangle-author-schema';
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
    const faqId = 'vertical-rectangle-faq-schema';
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
            <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>Vertical Rectangle Crop</span>
          </nav>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Shape</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Vertical Rectangle Crop: Crop Photos into Tall Rectangles</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Crop photos into vertical rectangles. Use this tool for portrait product shots, mobile
            banners, Instagram stories, and full-length portraits. All processing stays on your device.
          </p>

          <div className="meta" style={{ marginBottom: 28, fontSize: 13, color: 'var(--color-text-subtle)' }}>
            Updated October 2026 Â· By <a href="/about/" style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>Gobinda Adhikari</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 140, height: 200, background: 'var(--color-accent)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src="/vertical-rectangle-small.webp" srcSet="/vertical-rectangle-small.webp 300w, /vertical-rectangle.webp 2048w" sizes="140px" width="140" height="200" alt="Crop image into a vertical rectangle shape - free online tool" style={{ objectFit: 'contain' }} />
            </div>
            <div>
              <a href="/editor/#shape=vertical-rectangle" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor/#shape=vertical-rectangle')}>
                Crop to Vertical Rectangle <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Vertical Rectangle Cropper: How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
             <li><strong>Upload full-length or vertical photography</strong>. Import smartphone portraits, fashion lookbooks, or vertical video stills.</li>
             <li><strong>Align with mobile platform safe zones</strong>. Keep primary faces and logos inside the central 60% vertical safe zone, clear of top headers and bottom UI overlays.</li>
             <li><strong>Export calibrated mobile deliverables</strong>. Download in high-efficiency WebP or JPEG for instant mobile web rendering with zero compression artifacts.</li>
           </ol>

          <h2>Why the Vertical Rectangle Dominates Modern Mobile Screens</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Over 80% of global web traffic originates from handheld smartphones held in portrait orientation. While
            traditional 16:9 landscape rectangles occupy less than 35% of a mobile screenâ€”leaving the rest as dead spaceâ€”a
            vertical rectangle commands the user's entire visual field. From high-converting Pinterest pins to TikTok video
            backdrops, vertical framing stops the thumb scroll and drives engagement.
          </p>

          <h2>Mobile Platform Aspect Ratios &amp; Safe Zone Standards</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>9:16 Vertical Video &amp; Stories (1080Ã—1920 px)</strong> â€” Instagram Stories, Reels, TikTok, and YouTube Shorts. Keep key focal points 250 px below top bars and 380 px above bottom captions</li>
            <li><strong>2:3 Pinterest Viral Pins (1000Ã—1500 px)</strong> â€” The gold-standard aspect ratio for Pinterest discovery, generating higher click-through rates than square pins</li>
            <li><strong>4:5 Instagram Portrait Feed (1080Ã—1350 px)</strong> â€” Maximizes vertical feed real estate on iOS and Android feeds without triggering algorithmic auto-cropping</li>
            <li><strong>Apparel &amp; Fashion E-Commerce (1200Ã—1800 px)</strong> â€” Full-length garment framing displaying headwear, tailoring, and footwear in a single uninterrupted view</li>
          </ul>

          <h2>Composition Strategies for Portrait-Oriented Canvases</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Human eyesight naturally scans horizontally, but vertical framing forces a dramatic top-to-bottom cognitive
            journey. Position the primary focal hook (a facial expression, headline, or product detail) along the upper
            horizontal third line. Use leading vertical linesâ€”such as architectural pillars, roadway lanes, or full-length
            silhouettesâ€”to guide the viewer's gaze downward to your secondary branding elements.
          </p>

          <h2>Export Guidelines for Fast Mobile Page Delivery</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Because high-resolution vertical images (such as 1080Ã—1920 px) can exceed several megabytes, export in
            <strong>WebP</strong> format at 80â€“85% quality to reduce file sizes by 35% compared to standard JPEGs.
            This ensures rapid Largest Contentful Paint (LCP) scores on mobile cellular connections. If your design features
            rounded card corners or floating transparent stickers, export in 32-bit alpha <strong>PNG</strong>.
          </p>

          <p style={{ marginBottom: 32 }}>
            Need widescreen horizontal framing instead? Check out our{' '}
            <a href="/shapes/rectangle/">Landscape Rectangle Cropper</a> for desktop banners and YouTube thumbnails.
          </p>

          <h2>Key Vertical Rectangle Tool Features</h2>
          <ul style={{ lineHeight: 1.8, marginBottom: 32 }}>
             <li>Mobile aspect ratio presets: Instant 9:16, 4:5, 2:3, and 3:4 cropping presets</li>
             <li>Safe-zone margin guides: Visual alignment boundaries preventing overlay collisions on TikTok and Instagram</li>
             <li>Edge rounding &amp; card styling: Add custom corner radiuses for modern mobile app card UI layouts</li>
             <li>Completely private client execution: High-resolution lookbooks and personal photos process locally with zero server uploads</li>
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

          <ShapeLinks exclude="/shapes/vertical-rectangle" />
        </div>
      </section>
    </main>
  );
}
