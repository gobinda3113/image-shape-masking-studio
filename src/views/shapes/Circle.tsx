import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import { navigateTo } from '../../nav';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate?: (r: string) => void; }

const FAQS = [
  {
    "q": "What's the best way to crop a square photo into a circle?",
    "a": "Square photos fit perfectly inside a circle mask with no empty space. Upload your image, select Circle in the Shapes panel, and adjust the position with drag and scale controls. Export as PNG for a transparent background around the circle."
  },
  {
    "q": "Can I crop a rectangular photo into a circle without losing content?",
    "a": "Yes. Use the scale slider to zoom out until the important content fits inside the circle. Add a background color or gradient for the areas outside the circle to create a polished composition. The editor also has a background fill option."
  },
  {
    "q": "What size should I use for a circular profile picture?",
    "a": "Export at 400Ã—400 px to cover most platforms: Instagram and Twitter display at 320Ã—320 px, LinkedIn at 400Ã—400 px, and Discord at 128Ã—128 px (upload at 512Ã—512 px for Retina). The editor supports custom dimensions up to 4000 px."
  },
  {
    "q": "Does the circle crop work for YouTube channel icons?",
    "a": "Yes. YouTube channel icons are displayed as circles. Export at 800Ã—800 px for the best quality across all devices. Use a centered close-up portrait with a simple background for the most recognizable icon."
  },
  {
    "q": "Can I add a border to my circle crop?",
    "a": "Yes. The editor lets you add borders with adjustable width and any color. A thin white border around a circle creates a classic profile picture look. Dark borders work well for brand logos. Drop shadows add depth for overlaying on cover photos."
  },
  {
    "q": "Can I export a circle image with a solid background color?",
    "a": "Yes. Select the Background option in the editor and choose a solid color or gradient. This is useful when you need a circular image for a presentation slide, social media post, or thumbnail where transparency is not required."
  }
];

export function CircleShapePage({ onNavigate }: Props) {
  const go = onNavigate ?? navigateTo;
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); go(r); };
  useEffect(() => {
    document.title = 'Circle Image Online Free â€” Circle Crop & Round Photo Editor';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Crop any photo into a perfect circle online free. Create round profile pictures, avatars, and logos with transparent PNG export. No signup needed.');

    const existing = document.getElementById('circle-shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'circle-shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Circle Image â€” Free Online Tool",
        "description": "Free online circle image tool â€” crop any photo into a perfect circle",
        "image": "https://changeimageshape.com/og-image.webp?v=3",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Circle", "item": "https://changeimageshape.com/shapes/circle" }
        ]}
      });
      document.head.appendChild(script);
    }
      // Author schema
      const authorId = 'circle-author-schema';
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
    const faqId = 'circle-faq-schema';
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
            <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>Circle</span>
          </nav>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Shape</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Circle Image: Free Circle Crop Online</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Generate a circle image from any photo with this circle cropper and round photo editor.
            Cut any photo into a circle, turn square pictures into round images, and create
            circular profile pictures, logos, and avatars. Processing stays on your device.
          </p>

          <div className="meta" style={{ marginBottom: 28, fontSize: 13, color: 'var(--color-text-subtle)' }}>
            Updated October 2026 Â· By <a href="/about/" style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>Gobinda Adhikari</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src="/circle-small.webp" srcSet="/circle-small.webp 300w, /circle.webp 2048w" sizes="140px" width="140" height="140" alt="Crop image into a circle shape - free online tool" style={{ objectFit: 'contain' }} />
            </div>
            <div>
              <a href="/editor/#shape=circle" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor/#shape=circle')}>
                Crop to Circle <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Circle Image Tool: How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
              <li><strong>Upload your source image</strong>. Drag &amp; drop any portrait or logo file. JPG, PNG, WebP, and GIF formats are processed locally in your browser memory.</li>
              <li><strong>Center the radial focal point</strong>. Pan the canvas to align eyes along the upper third, use the zoom slider to fill 60â€“70% of the circle, and verify hairline clearance.</li>
              <li><strong>Export with alpha transparency</strong>. Download as a 32-bit PNG to keep the area outside the circle completely transparent, or choose WebP for lightweight site delivery.</li>
           </ol>

          <h2>Why the Circle Beats Other Shapes for Avatars &amp; Badges</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            The circle is the undisputed standard for modern user identity across the web. While squares and
            polygons introduce harsh 90-degree or faceted corners that compete with facial contours, radial symmetry
            naturally pulls human visual attention directly inward toward eyes and smiles. Furthermore, circular
            masks eliminate awkward peripheral backgrounds (like cluttered office walls or uneven horizons) while
            maintaining identical visual weight regardless of device orientation.
          </p>

          <h2>Square to Circle: Framing Guidelines &amp; Platform Nuances</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Most smartphones capture rectangular 4:3 or 16:9 shots. Converting a photo into a circular frame
            discards roughly 21.5% of a 1:1 bounding box area at the corners. When positioning your photo, keep
            the subject's chin well above the lower curve and leave 10â€“15% headroom above the hair to prevent
            accidental clipping. If you are converting a square corporate logo into a circular emblem, add 12â€“15%
            interior padding so brand lettering does not collide with the curved boundary.
          </p>

          <p style={{ marginBottom: 32 }}>
            For a dedicated step-by-step workflow, see the{' '}
            <a href="/tools/crop-image-circle-profile-picture/">circle profile picture guide</a>,{' '}
            <a href="/tools/make-logo-circle/">round logo creator</a>,{' '}
            <a href="/tools/photoshop-circle-crop/">Photoshop circle crop alternative</a>,{' '}
            <a href="/tools/discord-avatar-size/">Discord avatar size guide</a>,{' '}
            <a href="/tools/instagram-profile-picture-size/">Instagram profile picture size</a>,{' '}
            <a href="/tools/linkedin-profile-picture-size/">LinkedIn profile picture size</a>,{' '}
            <a href="/tools/etsy-shop-icon-size/">Etsy shop icon size</a>, or the{' '}
            <a href="/tools/avatar-dimensions-all-platforms/">full avatar dimensions guide</a>.
          </p>

          <h2>Platform-Specific Sizing &amp; Composition Rules</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Every social network processes circular profile graphics differently. Follow these target export dimensions:
          </p>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>LinkedIn Profile (400Ã—400 px)</strong>: Keep formal attire visible in the lower arc; maintain neutral backdrops.</li>
            <li><strong>Instagram Avatar (320Ã—320 px)</strong>: Mobile feeds render small (110Ã—110 px); zoom tightly on facial features.</li>
            <li><strong>Discord Server &amp; User Avatar (512Ã—512 px)</strong>: Retina upload ensures sharpness at 128Ã—128 px in dense chat lists.</li>
            <li><strong>YouTube Channel Icon (800Ã—800 px)</strong>: High-resolution raster ensures crisp rendering on 4K smart TV apps.</li>
          </ul>

          <h2>Best Export Formats for Circular Assets</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Always export circular headshots and badges as <strong>PNG</strong> or <strong>WebP</strong>. These
            two formats support true 32-bit alpha channel transparency, ensuring the outer pixel perimeter is
            completely invisible. This prevents unsightly white or black rectangular corner artifacts when your
            circular avatar is rendered on dark mode themes or colored profile banners. Use SVG export when you
            require vector path wrappers for CSS <code>clip-path</code> styling in web applications.
          </p>

          <h2>Key Circle Tool Capabilities</h2>
          <ul style={{ lineHeight: 1.8, marginBottom: 32 }}>
            <li>Zero corner fringing: Crisp mathematical anti-aliased radial boundary clipping</li>
            <li>Custom border stroke: Add a 2â€“4 px solid ring to contrast dark hair against dark mode interfaces</li>
            <li>Native platform presets: One-click dimension scaling for LinkedIn, Instagram, Discord, and YouTube</li>
            <li>Local browser processing: Zero image uploads, zero server storage, total privacy</li>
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

          <ShapeLinks exclude="/shapes/circle" />
        </div>
      </section>
    </main>
  );
}
