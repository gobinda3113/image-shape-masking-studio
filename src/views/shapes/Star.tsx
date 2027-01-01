import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import { navigateTo } from '../../nav';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate?: (r: string) => void; }

export const FAQS = [
  {
    "q": "Can I choose how many points the star has?",
    "a": "Yes. The editor includes 8 star variations: 4, 5, 6, 7, 8, 10, 12, and 16 points. The 5-point star is the default. More points create a more detailed silhouette — 4-point stars look like diamonds while 16-point stars resemble starbursts."
  },
  {
    "q": "What's the best use for a star-shaped image?",
    "a": "Star crops work great for Instagram story highlights, award badges, achievement certificates, holiday content, and children's projects. The star shape naturally signals celebration and excellence."
  },
  {
    "q": "Can I export a star image with a transparent background?",
    "a": "Yes. Select the Transparent background and export as PNG or WebP. The areas between the star points will be fully transparent, which is essential for clean overlays on any background color."
  },
  {
    "q": "What border color works best with star crops?",
    "a": "Gold and yellow borders pair naturally with star crops. For award badges, metallic gold works well. For holiday content, red or silver borders complement the star shape. White borders create a clean, modern look."
  },
  {
    "q": "Can I use star images for Instagram story highlights?",
    "a": "Yes. Star-shaped images work well as Instagram story highlight covers. Export at 180x180 px as a PNG with transparency. Use a 5-point star for a classic icon look or a 4-point star for a more minimalist highlight cover."
  },
  {
    "q": "What file format should I use for star-shaped profile pictures?",
    "a": "PNG with transparency is best so the star points float over any background. For web use, WebP offers smaller file sizes with the same transparency. Avoid JPEG since it does not support transparency and will fill the area between star points with white."
  }
];

export function StarShapePage({ onNavigate }: Props) {
  const go = onNavigate ?? navigateTo;
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); go(r); };
  useEffect(() => {
    document.title = 'Star Image Cropper — Crop Photos Into 8 Star Shapes Free';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Crop photos into 4 to 16-point stars and starburst badges online free. Add borders, export transparent PNG or SVG, with 100% browser privacy.');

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
        "image": "https://changeimageshape.com/og-image.webp?v=3",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Star Editor", "item": "https://changeimageshape.com/shapes/star" }
        ]}
      });
      document.head.appendChild(script);
    }
      // Author schema
      const authorId = 'star-author-schema';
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
    const faqId = 'star-faq-schema';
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
            <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>Star Shaped Photo</span>
          </nav>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Shape</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Star Shaped Photo: Free Star Crop Tool</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Crop your photos into star shapes with 8 point variations. Use star crops for award badges, achievement certificates, Instagram story highlights, and holiday content. The 5-point star is the classic choice for recognition graphics, while 4-point and 6-point stars create subtler decorative frames. Everything runs in your browser.
          </p>

          <div className="meta" style={{ marginBottom: 28, fontSize: 13, color: 'var(--color-text-subtle)' }}>
            Updated October 2026 · By <a href="/about/" style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>Gobinda Adhikari</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-warning)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src="/star-small.webp" srcSet="/star-small.webp 300w, /star.webp 2048w" sizes="140px" width="140" height="140" alt="Crop image into a star shape - free online tool" style={{ objectFit: 'contain' }} />
            </div>
            <div>
              <a href="/editor/#shape=star" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor/#shape=star')}>
                Crop to Star <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Star Photo Masking Tool: How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
             <li><strong>Upload your image or graphic</strong>. Drag &amp; drop portraits, award graphics, holiday snapshots, or promotional banners.</li>
             <li><strong>Select star geometry &amp; center subject</strong>. Choose 5-point classic, 4-point compass, or multi-point bursts. Cluster the focal subject strictly within the circular core.</li>
             <li><strong>Export transparent vector or raster assets</strong>. Download in 32-bit PNG format for seamless graphic overlays, or export SVG cut paths for Cricut machines.</li>
           </ol>

          <h2>The Visual Psychology of Star Framing: Why Points Command Attention</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Star silhouettes break standard web grids through alternating acute radial peaks and inward valleys. In visual
            psychology, radiating vertices act as optical directional pointers, naturally drawing peripheral attention
            straight into the center. Stars carry universal connotations of supreme quality (5-star ratings), celebration,
            official authority, and festive magic, making them the most dynamic shape mask for promotional and reward graphics.
          </p>

          <h2>High-Impact Design Applications for Star Framing</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Customer Testimonial &amp; 5-Star Review Badges</strong> — Highlighting client success quotes and verified buyer ratings on e-commerce storefronts</li>
            <li><strong>Flash-Sale &amp; Promotional Burst Stickers</strong> — "Limited Deal", "Best Value", and seasonal discount callouts on retail landing pages</li>
            <li><strong>Employee of the Month &amp; Reward Insignias</strong> — Academic honor rolls, gamified mobile app milestones, and club achievements</li>
            <li><strong>Holiday &amp; Festival Digital Collages</strong> — Christmas tree photo ornaments, New Year celebration cards, and July 4th patriotic graphics</li>
          </ul>

          <h2>Choosing the Right Star Point Count (4 to 16 Points)</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Higher point counts open up the center safe area, preserving twice as much room for faces and portraits
            compared to a narrow 4- or 5-point core (an 8-point star or 16-point starburst acts almost like a serrated
            circle):
          </p>
          <div className="table-wrap">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>Star Mask</th>
                  <th>Center Safe Area</th>
                  <th>Best Use Case</th>
                  <th>Recommended Border</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>4-Point Star</strong></td>
                  <td>Narrow diamond core</td>
                  <td>Minimalist icons, dark-mode sparkles, tech highlights</td>
                  <td>2–3 px crisp white or cyan</td>
                </tr>
                <tr>
                  <td><strong>5-Point Star</strong></td>
                  <td>Balanced pentagon core</td>
                  <td>Classic certificates, student prizes, holiday ornaments</td>
                  <td>3–4 px gold (<code>#d97706</code>)</td>
                </tr>
                <tr>
                  <td><strong>6-Point Star</strong></td>
                  <td>Wide symmetrical center</td>
                  <td>Bakery labels, handmade tags, decorative portraits</td>
                  <td>2–4 px warm cream</td>
                </tr>
                <tr>
                  <td><strong>7 &amp; 8-Point Stars</strong></td>
                  <td>Broad medallion core</td>
                  <td>Course badges, podcast crests, civic seals</td>
                  <td>3 px metallic border + outer glow</td>
                </tr>
                <tr>
                  <td><strong>10 &amp; 12-Point Stars</strong></td>
                  <td>High circular retention</td>
                  <td>Compass roses, product guarantee stamps, decals</td>
                  <td>4 px dark stroke</td>
                </tr>
                <tr>
                  <td><strong>16-Point Starburst</strong></td>
                  <td>Widest usable frame</td>
                  <td>Sale callouts, limited-drop thumbnails, employee awards</td>
                  <td>5–8 px contrasting sticker halo</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Export Formats for Cricut Cutters &amp; Web Stickers</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            For web stickers and e-commerce badges, export in <strong>PNG</strong> or <strong>WebP</strong> with 32-bit
            alpha transparency so the space between points remains completely invisible. For Cricut Design Space and
            Silhouette Studio vinyl plotters, export directly as <strong>SVG</strong> for razor-sharp cut paths, or set
            Export Width to <strong>3000 px transparent PNG</strong> with a 6–8 px solid white offset border for Print
            Then Cut sticker sheets.
          </p>

          <p style={{ marginBottom: 32 }}>
            Create{' '}
            <a href="/tools/svg-cut-file-cricut/">Cricut SVG cut files</a> from any star cutout, or explore our{' '}
            <a href="/blog/geometric-shapes/">Geometric Shape Designs</a> guide.
          </p>

          <h2>Key Star Masking Features</h2>
          <ul style={{ lineHeight: 1.8, marginBottom: 32 }}>
            <li>Multiple point configurations: 5-point classic, 4-point diamond, 8-point compass, and 16-point burst</li>
            <li>Metallic border styling: Add gold, bronze, or neon yellow outlines to elevate achievement seals</li>
            <li>Cricut &amp; vinyl cutter ready: Export clean vector SVG clipping paths for physical sticker cutting</li>
            <li>Client-side browser processing: Zero image uploads, zero telemetry, 100% private execution</li>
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
                Built by <a href="/about/" style={{ color: 'var(--color-text)', fontWeight: 600 }}>Gobinda Adhikari</a>. Fullstack developer, privacy advocate. <a href="/about/" style={{ color: 'var(--color-accent)' }}>Learn more →</a>
              </p>
            </div>
          </div>

          <ShapeLinks exclude="/shapes/star" />
        </div>
      </section>
    </main>
  );
}
