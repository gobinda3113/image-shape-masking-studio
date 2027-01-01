import { ArrowRightIcon } from '../../Icons';
import { navigateTo } from '../../nav';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate?: (r: string) => void; }

export const FAQS = [
  {
    "q": "Can I crop a photo into a circle online free without Photoshop?",
    "a": "Yes. Upload any portrait or photo, keep Circle selected, and adjust position or scale right in your browser—no Photoshop or software install required. Export clean 32-bit transparent PNG, WebP, JPEG, or vector SVG up to 4000×4000 px with zero server uploads."
  },
  {
    "q": "What is the best size and composition for a circular profile picture (PFP)?",
    "a": "Center your face so eyes sit in the upper third, fill 60–70% of the circle, and leave 10–15% headroom above your hair. Export at 400×400 px for LinkedIn and X, 320×320 px (or 1080×1080 px) for Instagram, 512×512 px for Discord, and 800×800 px for YouTube channel icons."
  },
  {
    "q": "Can I crop a rectangular photo into a circle without losing content?",
    "a": "Yes. Use the Scale slider to zoom out until the important subject fits inside the circle, then choose a solid or gradient color in the Background panel to fill the areas outside the rectangular edges cleanly."
  },
  {
    "q": "Will my transparent background be preserved outside the circle?",
    "a": "Yes. Keep Background set to Transparent and export as PNG, WebP, or SVG. The corners outside your circle mask remain completely transparent on dark-mode themes, slide decks, and colored headers (note that JPEG always fills transparency with white)."
  },
  {
    "q": "Can I add a border ring or shadow around a circle crop?",
    "a": "Yes. Inside the Design panel, add a 2–4 px border ring in white, neutral slate, or an accent color so dark hair stands out against dark-mode interfaces, or add a subtle drop shadow for depth."
  },
  {
    "q": "Are uploaded photos ever sent to a server?",
    "a": "No. Everything runs locally in your browser using HTML5 Canvas and WebAssembly, so personal portraits and private photos never leave your device."
  }
];

export function CircleShapePage({ onNavigate }: Props) {
  const go = onNavigate ?? navigateTo;
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); go(r); };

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
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 660, marginBottom: 28 }}>
            Crop any photo into a perfect circle online—free and 100% private in your browser. Frame circular profile
            pictures (PFP), avatars, and round thumbnails without Photoshop, and export transparent PNG, WebP, or SVG
            with zero uploads.
          </p>

          <div className="meta" style={{ marginBottom: 28, fontSize: 13, color: 'var(--color-text-subtle)' }}>
            Updated January 2027 · By <a href="/about/" style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>Gobinda Adhikari</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 36, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0 }}>
              <img src="/circle-small.webp" srcSet="/circle-small.webp 300w, /circle.webp 2048w" sizes="140px" width="140" height="140" alt="Crop image into a circle shape - free online tool" style={{ objectFit: 'contain' }} />
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
              <a href="/editor/#shape=circle" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor/#shape=circle')}>
                Crop Photo to Circle <ArrowRightIcon size={16} />
              </a>
              <a href="/tools/make-logo-circle/" className="btn btn-secondary btn-lg" style={{ fontSize: 15, padding: '13px 20px' }} onClick={e => nav(e, '/tools/make-logo-circle/')}>
                Make a Logo Round →
              </a>
            </div>
          </div>

          <h2>Circle Image Tool: How It Works</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Upload your photo</strong>. Drag &amp; drop any JPG, PNG, WebP, or GIF up to 25 MB—processing stays in browser memory.</li>
            <li><strong>Center the subject cleanly</strong>. Pan to align eyes along the upper third, zoom to fill 60–70% of the circle, and leave 10–15% headroom above hair.</li>
            <li><strong>Export with alpha transparency</strong>. Add an optional 2–4 px border ring under Design, then download transparent PNG, lightweight WebP, or vector SVG.</li>
          </ol>

          <h2>Why the Circle Beats Other Shapes for Avatars &amp; Badges</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            The circle is the universal standard for modern identity across apps, storefronts, and social feeds. While
            squares and sharp polygons introduce hard 90-degree corners that compete with faces or badges, radial
            symmetry draws visual attention straight to the center and clears away distracting background corners.
          </p>

          <h2>Circular Profile Pictures (PFP) &amp; Platform Sizing</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Converting a square photo into a circular frame discards roughly 21.5% of the area at the corners. When
            cropping portraits for Zoom, Teams, WhatsApp, or social networks, keep your chin well clear of the bottom
            arc, leave 10–15% headroom above your hair, and add a crisp 3 px border ring if your subject blends into
            dark interfaces. Target these exact upload dimensions before downloading:
          </p>
          <ul style={{ marginBottom: 24, lineHeight: 1.8 }}>
            <li><strong>LinkedIn &amp; X Profile (400×400 px)</strong>: Export HiDPI up to 800×800 px with neutral studio contrast.</li>
            <li><strong>Instagram Avatar (320×320 px / 1080×1080 px)</strong>: Leave ~12% margin so Story gradient rings never clip hair or edges.</li>
            <li><strong>Discord Server &amp; User Avatar (512×512 px)</strong>: Retina sizing keeps 128×128 px chat icons razor sharp.</li>
            <li><strong>YouTube Channel Icon (800×800 px)</strong>: Clean close-up portraits stay recognizable even on 4K TVs.</li>
          </ul>

          <p style={{ marginBottom: 32 }}>
            Formatting a brand emblem or square mark? Use our dedicated{' '}
            <a href="/tools/make-logo-circle/">Circle Logo Maker</a>. For platform presets, see{' '}
            <a href="/tools/discord-avatar-size/">Discord avatar size</a>,{' '}
            <a href="/tools/instagram-profile-picture-size/">Instagram profile picture size</a>,{' '}
            <a href="/tools/linkedin-profile-picture-size/">LinkedIn profile picture size</a>,{' '}
            <a href="/tools/etsy-shop-icon-size/">Etsy shop icon size</a>, or the{' '}
            <a href="/tools/avatar-dimensions-all-platforms/">all-platform avatar dimensions guide</a>.
          </p>

          <h2>Best Export Formats for Circular Assets</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Export circular portraits and badges as <strong>PNG</strong> or <strong>WebP</strong> to preserve smooth
            32-bit alpha transparency around the curved edge without white or black box corners. Choose{' '}
            <strong>SVG</strong> when embedding scalable vector masks in headers or CSS{' '}
            <code>clip-path</code> components.
          </p>

          <h2>Key Circle Tool Capabilities</h2>
          <ul style={{ lineHeight: 1.8, marginBottom: 32 }}>
            <li>Zero corner fringing: Crisp mathematical anti-aliased radial boundary clipping</li>
            <li>Custom border ring &amp; backdrop: 2–6 px solid stroke rings, transparent corners, or solid/gradient fills</li>
            <li>High-resolution master export: Up to 4000×4000 px PNG, WebP, JPEG, or vector SVG with no Photoshop needed</li>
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
                Built by <a href="/about/" style={{ color: 'var(--color-text)', fontWeight: 600 }}>Gobinda Adhikari</a>. Fullstack developer, privacy advocate. <a href="/about/" style={{ color: 'var(--color-accent)' }}>Learn more →</a>
              </p>
            </div>
          </div>

          <ShapeLinks exclude="/shapes/circle" />
        </div>
      </section>
    </main>
  );
}
