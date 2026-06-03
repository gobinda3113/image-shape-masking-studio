import { SHAPES } from '../shapes';
import { ArrowRightIcon, ShapesIcon, LockIcon, BoltIcon, LayersIcon, SparklesIcon, DownloadIcon } from '../Icons';

interface Props { onNavigate: (r: string) => void; }

export function HomePage({ onNavigate }: Props) {
  const featured = SHAPES.filter(s => s.popular).slice(0, 6); // 1 featured (4 cells) + 5 = 9 cells
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };

  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="hero-grid">
          <div>
            <div className="hero-eyebrow">
              <span className="dot"></span>
              <span>100% Client-side · No uploads required</span>
            </div>
            <h1 className="hero-title">
              Shape your<br />images <span className="accent">infinitely.</span>
            </h1>
            <p className="hero-sub">
              A precise, beautiful editor for cutting photos into geometric, organic, and custom shapes.
              Real-time editing, multiple exports, complete privacy.
            </p>
            <div className="hero-cta">
              <a href="/editor" className="btn btn-primary" onClick={(e) => nav(e, '/editor')}>
                Launch Editor
                <ArrowRightIcon size={16} />
              </a>
              <a href="/templates" className="btn btn-secondary" onClick={(e) => nav(e, '/templates')}>
                Browse Templates
              </a>
            </div>
            <div className="hero-meta">
              <div className="hero-meta-item">
                <div className="label">Shapes</div>
                <div className="value">{SHAPES.length}+</div>
              </div>
              <div className="hero-meta-item">
                <div className="label">Formats</div>
                <div className="value">PNG · WebP · JPEG · SVG</div>
              </div>
              <div className="hero-meta-item">
                <div className="label">Images at once</div>
                <div className="value">Up to 5</div>
              </div>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            {featured.map((s, i) => (
              <div key={s.id} className={`hero-tile ${i === 0 ? 'featured' : ''}`}>
                <svg viewBox="0 0 100 100" width="60%" height="60%">
                  <path d={s.path} fill="currentColor" />
                </svg>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="page-section" style={{ background: 'var(--color-bg-elevated)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <div style={{ marginBottom: 48, textAlign: 'center', maxWidth: 640, marginInline: 'auto' }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Why Image Shape Changer</div>
            <h2 className="display-md">Designed for clarity, built for speed.</h2>
          </div>

          <div className="feature-grid">
            <FeatureCard
              icon={<ShapesIcon size={22} />}
              title="50+ Premium Shapes"
              desc="Circles, polygons, stars, organic blobs, symbols — plus custom SVG upload for unlimited possibilities."
            />
            <FeatureCard
              icon={<LockIcon size={22} />}
              title="100% Private"
              desc="Every pixel is processed in your browser. No servers, no uploads, no tracking — ever."
            />
            <FeatureCard
              icon={<BoltIcon size={22} />}
              title="Real-time Editing"
              desc="Adjust shape, scale, rotation, position, effects — see every change instantly on a high-DPI canvas."
            />
            <FeatureCard
              icon={<LayersIcon size={22} />}
              title="Multi-image Workflow"
              desc="Load up to 5 images. Each remembers its own shape, effects, and adjustments independently."
            />
            <FeatureCard
              icon={<SparklesIcon size={22} />}
              title="Effects & Backgrounds"
              desc="Borders, glows, drop shadows, gradients, solid colors, or transparent — full creative control."
            />
            <FeatureCard
              icon={<DownloadIcon size={22} />}
              title="Export Anywhere"
              desc="Export PNG, WebP, JPEG, SVG individually — or batch all images into a ZIP archive."
            />
          </div>
        </div>
      </section>

      {/* SHOWCASE */}
      <section className="page-section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: 12 }}>Shape Library</div>
              <h2 className="display-md">A vocabulary of <span style={{ color: 'var(--color-accent)', fontStyle: 'italic', fontWeight: 400 }}>form.</span></h2>
            </div>
            <a href="/editor" className="btn btn-ghost" onClick={(e) => nav(e, '/editor')}>
              Explore all shapes <ArrowRightIcon size={14} />
            </a>
          </div>

          <div className="showcase-strip">
            {SHAPES.slice(0, 12).map((s) => (
              <div key={s.id} className="showcase-item">
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  <path d={s.path} fill="var(--color-accent)" />
                </svg>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center', marginTop: 32 }}>
            <a href="/shapes/circle" className="btn btn-ghost btn-sm" onClick={(e) => nav(e, '/shapes/circle')}>Circle Crop</a>
            <a href="/shapes/heart" className="btn btn-ghost btn-sm" onClick={(e) => nav(e, '/shapes/heart')}>Heart Shape</a>
            <a href="/shapes/star" className="btn btn-ghost btn-sm" onClick={(e) => nav(e, '/shapes/star')}>Star Shape</a>
            <a href="/shapes/hexagon" className="btn btn-ghost btn-sm" onClick={(e) => nav(e, '/shapes/hexagon')}>Hexagon</a>
            <a href="/shapes/triangle" className="btn btn-ghost btn-sm" onClick={(e) => nav(e, '/shapes/triangle')}>Triangle</a>
            <a href="/shapes/diamond" className="btn btn-ghost btn-sm" onClick={(e) => nav(e, '/shapes/diamond')}>Diamond</a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="page-section" style={{ background: 'var(--color-text)', color: 'var(--color-bg)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 720 }}>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'var(--color-bg)', marginBottom: 16, letterSpacing: '-0.03em' }}>
            Ready to shape your story?
          </h2>
          <p style={{ fontSize: 18, color: 'var(--color-text-subtle)', marginBottom: 32 }}>
            Open the editor and start creating in seconds. No account required.
          </p>
          <a
            href="/editor"
            className="btn btn-primary btn-lg"
            onClick={(e) => nav(e, '/editor')}
            style={{ padding: '16px 28px', fontSize: 16 }}
          >
            Launch Editor <ArrowRightIcon size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="feature-card">
      <div className="icon">{icon}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}
