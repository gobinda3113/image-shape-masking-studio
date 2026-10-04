import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate: (r: string) => void; }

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
    "a": "Export at 400×400 px to cover most platforms: Instagram and Twitter display at 320×320 px, LinkedIn at 400×400 px, and Discord at 128×128 px (upload at 512×512 px for Retina). The editor supports custom dimensions up to 4000 px."
  },
  {
    "q": "Does the circle crop work for YouTube channel icons?",
    "a": "Yes. YouTube channel icons are displayed as circles. Export at 800×800 px for the best quality across all devices. Use a centered close-up portrait with a simple background for the most recognizable icon."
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
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
  useEffect(() => {
    document.title = 'Circle Image Online Free — Circle Crop & Round Photo Editor';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Circle image — crop any photo into a perfect circle online free. Use this round photo editor for avatars, logos, and profile pictures. No signup, 100% private.');

    const existing = document.getElementById('circle-shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'circle-shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Circle Image — Free Online Tool",
        "description": "Free online circle image tool — crop any photo into a perfect circle",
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
            "https://www.linkedin.com/in/gobinda-adhikari-1896b2247/"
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
            <a href="/shapes" onClick={(e) => nav(e, '/shapes')} style={{ color: 'var(--color-text-muted)' }}>Shapes</a>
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
            Updated July 2026 · By <a href="/about" style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>Gobinda Adhikari</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src="/circle-small.webp" srcSet="/circle-small.webp 300w, /circle.webp 2048w" sizes="140px" width="140" height="140" alt="Crop image into a circle shape - free online tool" style={{ objectFit: 'contain' }} />
            </div>
            <div>
              <a href="/editor?shape=circle" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor?shape=circle')}>
                Crop to Circle <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Circle Image Tool: How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
              <li><strong>Upload your image</strong>. Drag & drop or click to browse. JPG, PNG, WebP, and GIF all supported.</li>
              <li><strong>Position inside the circle</strong>. Drag to place your subject at center, use the scale slider to zoom, and rotate for alignment. The preview updates live.</li>
              <li><strong>Export with transparent background</strong>. Choose PNG to keep the area around the circle invisible. WebP for web-optimized transparency. JPEG for solid backgrounds.</li>
           </ol>

          <h2>Use Cases for Circular Images</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Profile Pictures</strong> — Instagram, Twitter, LinkedIn, and Discord avatars</li>
            <li><strong>Logos & Brand Marks</strong> — circular brand icons and badges</li>
            <li><strong>Stickers</strong> — round sticker designs for print and digital</li>
            <li><strong>Thumbnails</strong> — circular YouTube and social media thumbnails</li>
          </ul>

          <h2>Square to Circle: Turn Any Square Photo into a Round Image</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Need to turn a square photo into a circle? The circle crop tool works with any source
            aspect ratio — square images fill the circle naturally without empty space. Upload a square
            picture, select the circle mask, and crop into a round image in one click. For rectangular
            photos, use the Scale slider to zoom in or add a background color to fill the gaps. Common
            use cases include turning square profile pictures into circular avatars and converting
            square logos into round brand icons.
          </p>

          <p style={{ marginBottom: 32 }}>
            For a dedicated step-by-step workflow, see the{' '}
            <a href="/tools/crop-image-circle-profile-picture">circle profile picture guide</a>,{' '}
            <a href="/tools/make-logo-circle">round logo creator</a>,{' '}
            <a href="/tools/photoshop-circle-crop">Photoshop circle crop alternative</a>,{' '}
            <a href="/tools/discord-avatar-size">Discord avatar size guide</a>,{' '}
            <a href="/tools/instagram-profile-picture-size">Instagram profile picture size</a>,{' '}
            <a href="/tools/linkedin-profile-picture-size">LinkedIn profile picture size</a>,{' '}
            <a href="/tools/etsy-shop-icon-size">Etsy shop icon size</a>, or the{' '}
            <a href="/tools/avatar-dimensions-all-platforms">full avatar dimensions guide</a>.
          </p>

          <h2>Tips for Perfect Circle Crops &amp; Round Photo Edits</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            For the best circle crop results, start with a square source image — it fills the circle mask
            naturally without awkward empty spaces. When you crop a round photo, center your subject's face
            or focal point in the middle of the frame since the circle draws the eye inward. Turn a square
            picture into a circle by uploading it directly — the square-to-circle conversion is instant.
            Export with a transparent PNG background if you plan to overlay the circular image on colored
            backgrounds or social media banners. For print projects, set the export resolution to at least
            300 DPI by using a high source image and the custom dimensions up to 4000 px.
            A thin white or dark border around the circle edge works well
            for profile avatars and brand icons.
          </p>

          <h2>Best Export Formats for Circle Images &amp; Round Photos</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            <strong>PNG</strong> is the best choice for circle crop images — it preserves full transparency
            around the circle edge and delivers lossless quality. <strong>WebP</strong> offers the same transparency support
            with significantly smaller file sizes for web use. <strong>JPEG</strong> works for solid-background round image crops
            where file size matters most. <strong>SVG</strong> export creates a vector container with the circular mask,
            ideal for importing into design tools like Figma, Illustrator, or Photoshop for further editing.
            For a complete guide to circle photo editing, see our{' '}
            <a href="/tools/crop-photo-into-circle">crop photo into circle tool</a>.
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
            <li>Export at 400×400 px to cover Instagram, LinkedIn, and Twitter avatars in one go</li>
            <li>Square source images fill the circle naturally with no empty space</li>
            <li>Transparent PNG export for overlaying circular avatars on any banner or cover photo</li>
            <li>White or dark border around the circle edge for a polished profile picture look</li>
            <li>100% free, no signups, all processing stays in your browser</li>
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
                Built by <a href="/about" style={{ color: 'var(--color-text)', fontWeight: 600 }}>Gobinda Adhikari</a>. Fullstack developer, privacy advocate. <a href="/about" style={{ color: 'var(--color-accent)' }}>Learn more →</a>
              </p>
            </div>
          </div>

          <ShapeLinks exclude="/shapes/circle" />
        </div>
      </section>
    </main>
  );
}
