import { CompressIcon, ResizeIcon, ArrowRightIcon } from '../../Icons';
import { USE_CASE_PAGES } from '../usecases/data';

interface Props { onNavigate: (r: string) => void; }

const TOOLS = [
  { icon: <CompressIcon size={28} />, title: 'Compress Image', desc: 'Shrink JPEG, WebP & PNG file size with a live quality preview. Client-side and free.', route: '/tools/compress' },
  { icon: <ResizeIcon size={28} />, title: 'Resize Image', desc: 'Resize photos by exact pixel dimensions or preset aspect ratios. All processing stays local.', route: '/tools/resize' },
];

export function ToolsIndexPage({ onNavigate }: Props) {
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };

  return (
    <main>
      <section className="page-section">
        <div className="container" style={{ maxWidth: 900 }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Free Online Tools · Client-side</div>
            <h1 className="display-md" style={{ marginBottom: 12 }}>Free Online Image Tools — Compress, Resize &amp; Crop Shapes</h1>
            <p className="text-muted" style={{ fontSize: 17 }}>
              Fast, free utilities that run entirely in your browser. All processing happens locally.
            </p>
          </div>

          <div className="feature-grid" style={{ marginBottom: 56 }}>
            {TOOLS.map((t) => (
              <a
                key={t.title}
                href={t.route}
                className="feature-card"
                onClick={(e) => nav(e, t.route)}
                style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
              >
                <div className="icon">{t.icon}</div>
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 12, fontSize: 13, fontWeight: 600, color: 'var(--color-accent)' }}>
                  Open tool <ArrowRightIcon size={14} />
                </span>
              </a>
            ))}
          </div>

          {/* Circle logos and round logo tools */}
          <div style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 20, marginBottom: 8 }}>Circle & Round Logo Tools</h2>
            <p className="text-muted" style={{ fontSize: 15, marginBottom: 16 }}>
              Create circular logos, round profile pictures, and branded icons.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {[
                { label: 'Circle Logo Maker', slug: 'make-logo-circle' },
                { label: 'Circle Profile Picture', slug: 'crop-image-circle-profile-picture' },
                { label: 'Round Logo Creator', slug: 'make-logo-circle' },
                { label: 'Social Media Profile Sizes', slug: 'social-media-profile-picture-sizes' },
                { label: 'Discord Avatar', slug: 'discord-avatar-size' },
                { label: 'Instagram Profile Picture', slug: 'instagram-profile-picture-size' },
                { label: 'LinkedIn Profile Picture', slug: 'linkedin-profile-picture-size' },
              ].map((t) => (
                <a
                  key={t.slug + t.label}
                  href={`/tools/${t.slug}`}
                  onClick={(e) => { e.preventDefault(); nav(e, `/tools/${t.slug}`); }}
                  style={{
                    display: 'inline-block', padding: '8px 16px', borderRadius: 8,
                    border: '1px solid var(--color-border)', background: 'var(--color-bg-elevated)',
                    textDecoration: 'none', color: 'var(--color-text)', fontSize: 14,
                  }}
                >
                  {t.label}
                </a>
              ))}
            </div>
          </div>

          {/* Popular Workflows — links all use-case pages (previously orphaned) */}
          <div>
            <h2 style={{ fontSize: 20, marginBottom: 8 }}>Popular Shape Workflows</h2>
            <p className="text-muted" style={{ fontSize: 15, marginBottom: 20 }}>
              Step-by-step guides for the most common image cropping tasks.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 12 }}>
              {USE_CASE_PAGES.map((p) => (
                <a
                  key={p.slug}
                  href={`/tools/${p.slug}`}
                  onClick={(e) => nav(e, `/tools/${p.slug}`)}
                  style={{
                    display: 'block', padding: '16px 20px', borderRadius: 12,
                    border: '1px solid var(--color-border)', background: 'var(--color-bg-elevated)',
                    textDecoration: 'none', color: 'inherit',
                  }}
                >
                  <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 4, color: 'var(--color-text)' }}>{p.h1}</p>
                  <p style={{ fontSize: 13, color: 'var(--color-text-muted)', margin: 0, lineHeight: 1.5 }}>{p.desc.slice(0, 80)}…</p>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, marginTop: 8, fontSize: 12, fontWeight: 600, color: 'var(--color-accent)' }}>
                    View guide <ArrowRightIcon size={12} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
