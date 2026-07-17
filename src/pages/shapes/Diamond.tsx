import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate: (r: string) => void; }

const SHAPE_PATH = 'M50,5 L95,50 L50,95 L5,50 Z';

export function DiamondShapePage({ onNavigate }: Props) {
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
  useEffect(() => {
    document.title = 'Change Image Shape to Diamond — Free Diamond Cropper';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Easily change image shape to diamond with our free online cropper. Create diamond-shaped profile pictures, logos, and elegant designs. No signup, 100% private.');

    const existing = document.getElementById('diamond-shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'diamond-shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Diamond Image Cropper",
        "description": "Free tool to crop images into diamond shapes",
        "image": "https://changeimageshape.com/og-image.png?v=3",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Diamond Cropper", "item": "https://changeimageshape.com/shapes/diamond" }
        ]}
      });
      document.head.appendChild(script);
    }
    // FAQ schema
    const faqId = 'diamond-faq-schema';
    if (!document.getElementById(faqId)) {
      const fScript = document.createElement('script');
      fScript.id = faqId;
      fScript.type = 'application/ld+json';
      fScript.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          { "@type": "Question", "name": "What kind of photos work best with a diamond crop?", "acceptedAnswer": { "@type": "Answer", "text": "Portraits with centered subjects work best since the diamond is narrow at the top and bottom points. Square source images fit naturally inside the diamond. Jewelry and luxury product photos pair well with the diamond shape." } },
          { "@type": "Question", "name": "What border color complements diamond-shaped images?", "acceptedAnswer": { "@type": "Answer", "text": "Gold and silver borders enhance the luxury diamond aesthetic. A thin metallic border (2-4 px) combined with a subtle drop shadow creates a premium, gem-like presentation that works well for jewelry branding and wedding content." } },
          { "@type": "Question", "name": "Can I create different diamond variations?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Beyond the classic diamond (rotated square), the editor offers Rhombus, Kite, and Parallelogram variations in the Geometric category. Each creates a slightly different diamond-like shape with unique proportions." } },
          { "@type": "Question", "name": "What's the best export format for diamond images?", "acceptedAnswer": { "@type": "Answer", "text": "PNG with transparency is essential — the diamond needs to float cleanly without visible bounding boxes. For luxury branding and wedding content, export at the highest available resolution for print-ready quality." } },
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
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Change Image Shape to Diamond — Free Diamond Cropper</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Need to change image shape to diamond? Our free tool crops your photos into elegant diamond shapes. Perfect for jewelry branding, wedding content, and premium designs.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-accent)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 100 100" width="80%" height="80%" aria-hidden="true" focusable="false">
                <path d={SHAPE_PATH} fill="white" opacity="0.9" />
              </svg>
            </div>
            <div>
              <a href="/editor?shape=diamond" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor?shape=diamond')}>
                Crop to Diamond <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Diamond Shape Editor — How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
             <li><strong>Upload your image</strong> — drag & drop onto the canvas; square source images fit the diamond naturally</li>
             <li><strong>Center in the middle section</strong> — the diamond is narrow at the top and bottom points, so position faces or key elements in the wider center; use scale and drag for precise framing</li>
             <li><strong>Add a gold or silver border and export</strong> — thin metallic borders enhance the luxury aesthetic; export as transparent PNG for floating on any background, WebP for web, or SVG for vector masking</li>
           </ol>

          <h2>Use Cases for Diamond Images</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Jewelry Branding</strong> — diamond-shaped product photos and logos</li>
            <li><strong>Wedding Content</strong> — elegant diamond frames for save-the-dates and invites</li>
            <li><strong>Premium Badges</strong> — diamond-shaped award badges and recognition marks</li>
            <li><strong>Fashion</strong> — stylish diamond crop for lookbooks and portfolios</li>
          </ul>

          <h2>Tips for Elegant Diamond Crops</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            The diamond shape conveys luxury, precision, and elegance. Center your subject carefully — the diamond
            is narrow at the top and bottom points, so key elements like faces should sit in the wider middle
            section. For jewelry and luxury product photography, pair the diamond mask with a thin gold or silver
            border and a subtle drop shadow for a premium, gem-like presentation. The diamond shape works
            exceptionally well for engagement announcements and wedding content. For brand logos, the diamond
            crop creates a distinctive, memorable silhouette that stands out from common circle and square icons.
          </p>

          <h2>Diamond Shape Variations</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Beyond the classic diamond (rotated square), the editor offers related geometric variations in the
            Geometric category. The <strong>Rhombus</strong> is a diamond with sharper angles and perfect symmetry,
            ideal for modern, edgy designs. The <strong>Kite</strong> shape has one longer axis, creating an
            elegant, flowing silhouette that works well for premium product displays. The <strong>Parallelogram</strong>
            offers a slanted diamond-like shape that conveys motion and direction. Each variation gives you
            a slightly different diamond aesthetic while maintaining the same premium feel.
          </p>

          <h2>Best Export Formats for Diamond Images</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            For luxury branding and wedding content, <strong>PNG</strong> with transparency is essential — the
            diamond shape needs to float cleanly on any background without visible bounding boxes.
            <strong>WebP</strong> offers excellent compression for web-based portfolios and social media.
            <strong>SVG</strong> export preserves the diamond mask as a precise vector for print and
            professional design use. For high-end print materials, always use PNG at maximum resolution.
          </p>

          <p style={{ marginBottom: 32 }}>
            For a dedicated step-by-step workflow, see the{' '}
            <a href="/tools/crop-image-to-diamond">diamond crop guide</a>. Also check out our{' '}
            <a href="/blog/crop-image-to-diamond">How to Crop an Image into a Diamond</a> tutorial.
          </p>

          <h2>Features</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Narrow top and bottom points require careful centering — position faces in the wider middle</li>
            <li>Gold and silver borders enhance the luxury diamond aesthetic for jewelry branding</li>
            <li>Creates distinctive brand silhouettes that stand out from common circle and square icons</li>
            <li>Pair with drop shadow for a gem-like, premium presentation</li>
            <li>100% free, no hidden costs, all processing stays in your browser</li>
          </ul>

          <ShapeLinks exclude="/shapes/diamond" />
        </div>
      </section>
    </main>
  );
}
