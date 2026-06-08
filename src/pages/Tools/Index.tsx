import { CompressIcon, ResizeIcon, ConvertIcon, ArrowRightIcon } from '../../Icons';
import { Breadcrumbs } from '../../components/Layout';

interface Props { onNavigate: (r: string) => void; }

const TOOLS = [
  { icon: <CompressIcon size={28} />, title: 'Compress Image', desc: 'Shrink JPEG, WebP & PNG file size with a live quality preview. Fast, private, free.', route: '/tools/compress' },
  { icon: <ResizeIcon size={28} />, title: 'Resize Image', desc: 'Resize photos by exact pixel dimensions or preset aspect ratios — no uploads.', route: '/tools/resize' },
  { icon: <ConvertIcon size={28} />, title: 'Batch Convert', desc: 'Convert and export multiple images at once in different formats. Coming soon.', route: '/editor' },
];

export function ToolsIndexPage({ onNavigate }: Props) {
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };

  return (
    <main>
      <section className="page-section">
        <div className="container" style={{ maxWidth: 900 }}>
          <Breadcrumbs route="/tools" onNavigate={onNavigate} />
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Free Online Tools · 100% Private</div>
            <h1 className="display-md" style={{ marginBottom: 12 }}>Image Tools</h1>
            <p className="text-muted" style={{ fontSize: 17 }}>
              Fast, free utilities that run entirely in your browser. No uploads, no signup, no servers.
            </p>
          </div>

          <div className="feature-grid">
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
        </div>
      </section>
    </main>
  );
}
