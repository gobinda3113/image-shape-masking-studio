import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import ShapeLinks from '../../components/ShapeLinks';
import { starPath } from '../../shapes';

interface Props { onNavigate: (r: string) => void; }

const SHAPE_PATH = starPath(5);

export function StarShapePage({ onNavigate }: Props) {
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
  useEffect(() => {
    document.title = 'Change Image Shape to Star — Free Star Photo Editor';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Easily change image shape to star with our free online editor. Crop photos into beautiful star shapes for Instagram, badges, stickers, and more. 100% private.');

    const existing = document.getElementById('star-shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'star-shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Star Shape Image Editor",
        "description": "Free tool to crop images into star shapes",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Star Editor", "item": "https://changeimageshape.com/shapes/star" }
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
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Change Image Shape to Star — Free Star Photo Editor</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Want to change image shape to star? Our free tool crops your photos into beautiful star shapes. Ideal for highlights, badges, stickers, and standout social media content.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-warning)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 100 100" width="80%" height="80%" aria-hidden="true" focusable="false">
                <path d={SHAPE_PATH} fill="white" opacity="0.9" />
              </svg>
            </div>
            <div>
              <a href="/editor?shape=star" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor?shape=star')}>
                Crop to Star <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Star Shape Editor — Features &amp; Capabilities</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
             This star shape editor clips any photo into a perfect star outline instantly on upload.
             Choose from 8 star variations: 4, 5, 6, 7, 8, 10, 12, or 16 points. The star mask
             applies immediately — drag to position your subject at the center of the star, use the
             scale slider to control how much of the image fills the points, and rotate for the
             perfect angle. The preview updates in real time as you make adjustments.
           </p>
           <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
             Export as <strong>PNG</strong> with a transparent background so the star points float
             cleanly on any surface — essential for stickers and overlays. <strong>WebP</strong>
             offers the same transparency with smaller files for web use. <strong>SVG</strong>
             preserves the star mask as a vector for professional design tools. Add a gold or
             yellow border to enhance the award aesthetic, or use glow effects for a luminous
             look on dark backgrounds. All processing stays in your browser — no uploads, no signup.
           </p>

          <h2>Use Cases for Star Shaped Images</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Instagram Highlights</strong> — star-shaped cover icons for story highlights</li>
            <li><strong>Badges & Awards</strong> — achievement badges, certificates, and recognitions</li>
            <li><strong>Kids Content</strong> — fun star-shaped photos for children&apos;s projects</li>
            <li><strong>Stickers & Embellishments</strong> — digital stickers for messaging and design</li>
          </ul>

          <h2>Tips for Stunning Star Crop Results</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Star crops are naturally attention-grabbing, making them ideal for highlight reels, achievement badges,
            and celebratory content. Center your subject within the star — the points radiate outward and naturally
            frame the subject. For a more subtle look, try the 4-point or 6-point star variants which have softer
            silhouettes. The classic 5-point star works best for award badges and holiday content.
            A gold or yellow border enhances the star aesthetic, while a glow effect makes the star shape pop
            against dark backgrounds. For Instagram story highlights, export at 180×180 px with a transparent
            background to make the icon work on any surface.
          </p>

          <h2>Star Variations Available in the Editor</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            The editor includes 8 star variations beyond the classic 5-point star. Choose from 4-point, 6-point,
            7-point, 8-point, 10-point, 12-point, and 16-point starburst options. More points create a more
            detailed star silhouette — 4-point stars have a clean, diamond-like appearance while
            12-point stars resemble decorative compass shapes. The starburst variant with 16 points creates
            a dramatic, explosive frame effect ideal for awards and celebratory graphics.
          </p>

          <h2>Best Export Formats for Star Images</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            <strong>PNG</strong> with transparency is the top choice for star-shaped images — the transparent
            areas around the star points are essential for clean overlays. <strong>WebP</strong> offers the
            same transparency with smaller file sizes for web use. <strong>SVG</strong> export gives you a
            vector star mask for use in design software. For printed badges and stickers, export at maximum
            resolution (4000 px) as PNG for crisp, professional results.
          </p>

          <p style={{ marginBottom: 32 }}>
            For a dedicated step-by-step workflow, see the{' '}
            <a href="/tools/crop-image-star-shape">star shape crop guide</a>. Also check out our{' '}
            <a href="/blog/crop-image-to-star">How to Crop an Image into a Star</a> tutorial.
          </p>

          <h2>Features</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Free to use with no limits or watermarks</li>
            <li>Browser-based processing — nothing uploaded to any server</li>
            <li>High-resolution PNG and WebP export</li>
            <li>Borders, shadows, and glow effects supported</li>
            <li>Works on desktop and mobile</li>
          </ul>

          <ShapeLinks exclude="/shapes/star" />
        </div>
      </section>
    </main>
  );
}
