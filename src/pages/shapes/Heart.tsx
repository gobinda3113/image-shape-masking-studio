import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate: (r: string) => void; }

const SHAPE_PATH = 'M50,85 C50,85 10,55 10,30 C10,15 22,8 32,8 C40,8 47,12 50,20 C53,12 60,8 68,8 C78,8 90,15 90,30 C90,55 50,85 50,85 Z';

export function HeartShapePage({ onNavigate }: Props) {
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
  useEffect(() => {
    document.title = 'Make Photo Heart Shaped — Free Heart Cutter Photo Tool | Change Image Shape';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Make photo heart shaped online free — heart cutter photo tool. Make a photo heart shaped or turn any image into a heart shape. Perfect for Valentine\'s and weddings. No signup.');

    const existing = document.getElementById('heart-shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'heart-shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Crop Photo into Heart",
        "description": "Free tool to crop images into heart shapes",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Heart", "item": "https://changeimageshape.com/shapes/heart" }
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
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Make Photo Heart Shaped — Free Heart Cutter Photo &amp; Heart Shape Editor</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Make photo heart shaped online free. Make a photo heart shaped or make photo into heart shape
            with this heart cutter photo tool. Perfect for Valentine&apos;s Day, weddings, and romantic social media posts.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-danger)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 100 100" width="80%" height="80%" aria-hidden="true" focusable="false">
                <path d={SHAPE_PATH} fill="white" opacity="0.9" />
              </svg>
            </div>
            <div>
              <a href="/editor?shape=heart" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor?shape=heart')}>
                Crop to Heart <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Heart Shape Editor — Key Features &amp; How It Works</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
             The heart shape editor clips your photo into a romantic heart outline as soon as you
             upload it — no manual tracing or selection needed. Once your image is loaded, drag
             to position the subject within the heart's upper lobes, where it naturally frames
             faces and focal points. The scale slider controls how much of the image fills the
             heart, and the rotation dial lets you tilt the image for the perfect composition.
           </p>
           <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
             Add a pink, red, or rose-gold border to enhance the romantic feel, apply a drop
             shadow for depth, or use the glow effect for a soft, dreamy look. Export as
             <strong> PNG</strong> with a transparent background so the heart floats on any
             colored card or background, or use <strong>WebP</strong> for smaller web-optimized
             files. <strong>SVG</strong> export preserves the heart mask as a vector for use
             in professional design software. All processing is client-side — your photos never
             leave your device.
           </p>

          <h2>Use Cases for Heart Shaped Images</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Valentine&apos;s Day Cards</strong> — romantic photo collages and gifts</li>
            <li><strong>Wedding Decor</strong> — heart-shaped guest photos and signage</li>
            <li><strong>Social Media</strong> — Instagram stories and profile pictures for personal brands</li>
            <li><strong>Photography</strong> — artistic heart-shaped prints and albums</li>
          </ul>

          <h2>Tips for Beautiful Heart Crop Results</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Heart-shaped crops work best with close-up portraits and centered subjects. Position the face in the
            upper-center area of the heart where the shape is widest — the two upper lobes naturally frame eyes
            and facial features. Use a pink, red, or rose-gold border around the heart edge to enhance the
            romantic aesthetic. For Valentine's or wedding content, try pairing the heart mask with a warm
            filter preset and a soft glow effect. Export as PNG with transparency to float the heart image
            over colored card backgrounds for printable greeting cards or digital invitations.
          </p>

          <h2>Best Export Formats for Heart Images</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            <strong>PNG</strong> is ideal for heart-shaped images — the transparent background around the heart
            lets it sit naturally on any colored surface. <strong>WebP</strong> delivers excellent quality at
            smaller file sizes for web and social media use. <strong>SVG</strong> export preserves the heart
            mask as a vector, useful for professional design software. For printed materials like cards and
            invitations, always use PNG at the highest resolution setting (up to 4000 px).
          </p>

          <h2>Occasion-Based Design Ideas</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            For <strong>Valentine's Day</strong>, use a red gradient background with a thin gold border and warm
            filter preset. For <strong>weddings</strong>, a white border with soft glow creates elegant save-the-date
            imagery. For <strong>Mother's Day</strong>, pastel pink backgrounds with flower-toned borders work
            beautifully. For <strong>anniversary posts</strong>, combine the heart mask with the vintage filter
            preset for a timeless, nostalgic feel. Each occasion benefits from different background and border
            color combinations that you can preview in real time before exporting.
          </p>

          <p style={{ marginBottom: 32 }}>
            For a dedicated step-by-step workflow, see the{' '}
            <a href="/tools/crop-image-heart-shape">heart shape crop guide</a>. Also check out our{' '}
            <a href="/blog/crop-image-to-heart">How to Crop an Image into a Heart</a> tutorial.
          </p>

          <h2>Features</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Completely free with no watermarks</li>
            <li>100% client-side processing — your photos stay private</li>
            <li>Export with transparent or colored backgrounds</li>
            <li>Add borders, glow effects, and drop shadows</li>
            <li>Batch process multiple images</li>
          </ul>

          <ShapeLinks exclude="/shapes/heart" />
        </div>
      </section>
    </main>
  );
}
