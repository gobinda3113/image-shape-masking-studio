import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import { navigateTo } from '../../nav';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate?: (r: string) => void; }

export const FAQS = [
  {
    "q": "What kind of photos work best with a diamond crop?",
    "a": "Portraits with centered subjects work best since the diamond is narrow at the top and bottom points. Square source images fit naturally inside the diamond. Jewelry and luxury product photos pair well with the diamond shape."
  },
  {
    "q": "What border color complements diamond-shaped images?",
    "a": "Gold and silver borders give diamond-shaped images a premium, gem-like finish. A thin metallic border (2-4 px) combined with a subtle drop shadow creates a polished presentation that works well for jewelry branding and wedding content."
  },
  {
    "q": "Can I create different diamond variations?",
    "a": "Yes. Beyond the classic diamond (rotated square), the editor offers Rhombus, Kite, and Parallelogram variations in the Geometric category. Each creates a slightly different diamond-like shape with unique proportions."
  },
  {
    "q": "What's the best export format for diamond images?",
    "a": "PNG with transparency is essential — the diamond needs to float cleanly without visible bounding boxes. For luxury branding and wedding content, export at the highest available resolution for print-ready quality."
  },
  {
    "q": "Can I use diamond crops for social media profile pictures?",
    "a": "Yes. A diamond crop makes your profile stand out from standard circles and squares. Export at 400×400 px for LinkedIn and Twitter, or 1080×1080 px for Instagram. Use a thin gold border for a premium look on luxury brand profiles."
  },
  {
    "q": "What type of photos look best in a diamond crop?",
    "a": "Portraits with centered subjects work best since the diamond is narrow at the top and bottom. Jewelry and luxury product photos pair naturally with the diamond shape. Square source images fill the diamond without awkward cropping at the points."
  }
];

export function DiamondShapePage({ onNavigate }: Props) {
  const go = onNavigate ?? navigateTo;
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); go(r); };
  useEffect(() => {
    document.title = 'Diamond Shape Image: Free Diamond Photo Cropper';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Crop photos into diamond shapes with this free online tool. Create diamond-shaped profile pictures, logos, and elegant designs. Private browser-based processing.');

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
        "image": "https://changeimageshape.com/og-image.webp?v=3",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Diamond Cropper", "item": "https://changeimageshape.com/shapes/diamond" }
        ]}
      });
      document.head.appendChild(script);
    }
      // Author schema
      const authorId = 'diamond-author-schema';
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
    const faqId = 'diamond-faq-schema';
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
            <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>Diamond Shape</span>
          </nav>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Shape</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Diamond Shape Image: Free Diamond Cropper</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Crop photos into diamond shapes with this free online tool. The diamond mask creates a luxury aesthetic for jewelry branding, wedding invitations, premium badges, and fashion lookbooks. Its four-pointed silhouette stands out from standard circle and square frames. All processing stays on your device.
          </p>

          <div className="meta" style={{ marginBottom: 28, fontSize: 13, color: 'var(--color-text-subtle)' }}>
            Updated October 2026 · By <a href="/about/" style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>Gobinda Adhikari</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-accent)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src="/diamond-small.webp" srcSet="/diamond-small.webp 300w, /diamond.webp 2048w" sizes="140px" width="140" height="140" alt="Crop image into a diamond shape - free online tool" style={{ objectFit: 'contain' }} />
            </div>
            <div>
              <a href="/editor/#shape=diamond" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor/#shape=diamond')}>
                Crop to Diamond <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Diamond Shape Editor: How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
             <li><strong>Upload your source image</strong>. Drag &amp; drop any product photo or emblem. High-resolution square originals provide the cleanest rhombic framing.</li>
             <li><strong>Align within the central rhombus</strong>. The diamond mask narrows sharply at all four corners. Position focal elements strictly within the central horizontal meridian.</li>
             <li><strong>Apply metallic border &amp; export</strong>. Add a 2–3 px gold or silver stroke to define edge angles, then download as a transparent PNG or modern WebP.</li>
           </ol>

          <h2>Why Choose a Diamond Rhombus Over Standard Rectangular Framing</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            The 45-degree rotated diamond (equilateral rhombus) introduces dynamic diagonal tension that immediately
            distinguishes graphics from mundane grid-aligned squares. While rectangular boxes feel static and utilitarian,
            the sharp upward and outward vertices of a diamond symbolize luxury, alertness, precision, and high status.
            This makes diamond masks the premier aesthetic choice for premium boutique labels, certified emblems, and
            standout badge assets.
          </p>

          <h2>High-Impact Design Use Cases for Diamond Framing</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Luxury &amp; Fine Jewelry Branding</strong> — Gemstone showcase cards, watch face vignettes, and perfume bottle badges</li>
            <li><strong>Warning &amp; Industrial Signage</strong> — Safety compliance hazard symbols, road caution icons, and quality seals</li>
            <li><strong>Athletic &amp; Sports Crests</strong> — Baseball diamond field graphics, martial arts tournament emblems, and club patches</li>
            <li><strong>Playing Card &amp; Gaming Art</strong> — Custom suit iconography, fantasy tabletop cards, and collectible gaming tokens</li>
          </ul>

          <h2>45-Degree Safe-Zone &amp; Bounding Area Reference</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            A geometric diamond mask discards 50% of an enclosing 1:1 bounding box, leaving an inscribed safe circle of{' '}
            <strong>~70.7% center diameter</strong> (about 707 px on a 1000×1000 px canvas). Keep faces, gemstone
            crowns, watch dials, and brand lettering within that core and add a 15–20% zoom-out margin so upper tips do
            not slice hair or shoulder contours. Because diamond masks look compact at 40 px icon scale, save diamond
            crops for 120 px+ cards, staggered honeycomb-style checkerboard mosaics, email headers, and hero badges.
          </p>

          <h2>Export Specifications for Diagonal Diamond Graphics</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Always export diamond-cropped assets at 1000 px or higher in <strong>PNG</strong> or <strong>WebP</strong>{' '}
            format with 32-bit alpha transparency so 45-degree diagonal corners sit cleanly over textured pages and colored
            banners without white boxes. For crisp badges, pair a thin 2–3 px gold or ivory border with a soft drop shadow,
            or export as <strong>SVG</strong> to keep scalable mathematical vector clipping paths.
          </p>

          <p style={{ marginBottom: 32 }}>
            Explore more angular framing ideas in our{' '}
            <a href="/blog/geometric-shapes/">15 geometric shape design guide</a> or open the{' '}
            <a href="/editor/#shape=diamond">diamond shape editor</a> directly.
          </p>

          <h2>Key Diamond Mask Features</h2>
          <ul style={{ lineHeight: 1.8, marginBottom: 32 }}>
            <li>Flawless 45-degree rhombic geometry: Mathematically balanced diagonal vertices</li>
            <li>Inscribed subject guide: Live visual feedback to keep details clear of narrow corner zones</li>
            <li>Metallic border styling: Add gold, silver, or neon edge accents to elevate luxury badges</li>
            <li>100% browser-based security: Zero file uploads, zero cloud rendering, total confidentiality</li>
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

          <ShapeLinks exclude="/shapes/diamond" />
        </div>
      </section>
    </main>
  );
}
