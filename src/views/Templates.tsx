import { useState, useMemo } from 'react';
import { getShapeById } from '../shapes';
import { navigateTo } from '../nav';
import { SearchIcon, FilterIcon } from '../Icons';

interface Template {
  id: string;
  name: string;
  category: string;
  shape: string;
  bgType: 'solid' | 'gradient' | 'transparent';
  bgColor: string;
  bgColor2?: string;
}

const TEMPLATES: Template[] = [
  { id: 't1', name: 'Profile Avatar', category: 'Social', shape: 'circle', bgType: 'solid', bgColor: '#fa5d29' },
  { id: 't2', name: 'Instagram Story', category: 'Social', shape: 'roundedSquare', bgType: 'gradient', bgColor: '#fa5d29', bgColor2: '#fff083' },
  { id: 't3', name: 'YouTube Thumbnail', category: 'Video', shape: 'rectangle', bgType: 'solid', bgColor: '#1a1a1a' },
  { id: 't4', name: 'Hexagon Badge', category: 'Branding', shape: 'hexagon', bgType: 'solid', bgColor: '#10b981' },
  { id: 't5', name: 'Heart Card', category: 'Social', shape: 'heart', bgType: 'gradient', bgColor: '#ef4444', bgColor2: '#fff083' },
  { id: 't6', name: 'Star Highlight', category: 'Social', shape: 'star', bgType: 'solid', bgColor: '#f59e0b' },
  { id: 't7', name: 'Polaroid Print', category: 'Print', shape: 'roundedSquare', bgType: 'gradient', bgColor: '#2a2a2a', bgColor2: '#1a1a1a' },
  { id: 't8', name: 'Shield Crest', category: 'Branding', shape: 'shield', bgType: 'gradient', bgColor: '#3b82f6', bgColor2: '#1a1a1a' },
  { id: 't9', name: 'Pill Banner', category: 'Web', shape: 'pill', bgType: 'gradient', bgColor: '#fa5d29', bgColor2: '#ef4444' },
  { id: 't10', name: 'Diamond Frame', category: 'Branding', shape: 'diamond', bgType: 'solid', bgColor: '#1a1a1a' },
  { id: 't11', name: 'Cloud Sticker', category: 'Stickers', shape: 'cloud', bgType: 'solid', bgColor: '#3b82f6' },
  { id: 't12', name: 'Blob Wallpaper', category: 'Wallpaper', shape: 'blob1', bgType: 'gradient', bgColor: '#10b981', bgColor2: '#fff083' },
  { id: 't13', name: 'Octagon Stamp', category: 'Branding', shape: 'octagon', bgType: 'solid', bgColor: '#ef4444' },
  { id: 't14', name: 'Speech Quote', category: 'Social', shape: 'speech', bgType: 'solid', bgColor: '#fff083' },
  { id: 't15', name: 'Triangle Tile', category: 'Geometry', shape: 'triangle', bgType: 'gradient', bgColor: '#1a1a1a', bgColor2: '#fa5d29' },
  { id: 't16', name: 'Droplet Card', category: 'Stickers', shape: 'droplet', bgType: 'solid', bgColor: '#3b82f6' },
  { id: 't17', name: 'Squircle Modern', category: 'Web', shape: 'squircle', bgType: 'solid', bgColor: '#fa5d29' },
  { id: 't18', name: 'Pentagon Award', category: 'Branding', shape: 'pentagon', bgType: 'gradient', bgColor: '#f59e0b', bgColor2: '#fa5d29' },
  { id: 't19', name: 'Bean Sticker', category: 'Stickers', shape: 'bean', bgType: 'solid', bgColor: '#10b981' },
  { id: 't20', name: 'Plus Tag', category: 'Web', shape: 'plus', bgType: 'solid', bgColor: '#1a1a1a' },
  { id: 't21', name: 'Cross Print', category: 'Print', shape: 'cross', bgType: 'solid', bgColor: '#ef4444' },
  { id: 't22', name: 'Arrow Direction', category: 'Web', shape: 'arrow', bgType: 'solid', bgColor: '#3b82f6' },
  { id: 't23', name: 'Ring Frame', category: 'Branding', shape: 'ring', bgType: 'solid', bgColor: '#fa5d29' },
  { id: 't24', name: 'Leaf Organic', category: 'Stickers', shape: 'leaf', bgType: 'gradient', bgColor: '#10b981', bgColor2: '#fff083' },
];

const CATEGORIES = ['All', 'Social', 'Video', 'Branding', 'Web', 'Print', 'Stickers', 'Wallpaper', 'Geometry'];

interface Props { onNavigate?: (r: string) => void; }

export function TemplatesPage({ onNavigate }: Props) {
  const go = onNavigate ?? navigateTo;
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    return TEMPLATES.filter(t => {
      if (cat !== 'All' && t.category !== cat) return false;
      if (search && !t.name.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [search, cat]);

  const templateHref = (t: Template) =>
    `/editor/#template=${t.id}&shape=${t.shape}&bg=${t.bgType}&color=${encodeURIComponent(t.bgColor)}${t.bgColor2 ? `&color2=${encodeURIComponent(t.bgColor2)}` : ''}`;

  const useTemplate = (e: React.MouseEvent, t: Template) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    go(templateHref(t));
  };

  return (
    <main>
      <section className="page-section" style={{ paddingBottom: 32 }}>
        <div className="container">
          <div style={{ maxWidth: 720, marginBottom: 32 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Templates</div>
            <h1 className="display-lg" style={{ marginBottom: 16 }}>Start with intent.</h1>
            <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6 }}>
              {TEMPLATES.length} carefully designed templates for social media, branding, print, and the web.
              Pick one, upload your photo, and customize.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            <div style={{ position: 'relative', flex: 1, maxWidth: 400 }}>
              <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)', display: 'flex' }}>
                <SearchIcon size={15} />
              </span>
              <input
                type="text"
                placeholder="Search templates..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-base"
                style={{ paddingLeft: 36, height: 40, fontSize: 14 }}
                aria-label="Search templates"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              aria-label="Toggle filters"
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 40, height: 40, border: '1px solid var(--color-border)', borderRadius: 10, background: showFilters ? 'var(--color-accent)' : 'var(--color-bg-elevated)', color: showFilters ? '#fff' : 'var(--color-text-muted)', cursor: 'pointer' }}
            >
              <FilterIcon size={16} />
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateRows: showFilters ? '1fr' : '0fr', transition: 'grid-template-rows 300ms', marginBottom: 24 }}>
            <div style={{ overflow: 'hidden' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {CATEGORIES.map(c => (
                  <button
                    key={c}
                    onClick={() => setCat(c)}
                    style={{ padding: '6px 14px', borderRadius: 20, fontSize: 13, border: '1px solid var(--color-border)', background: cat === c ? 'var(--color-accent)' : 'var(--color-bg-elevated)', color: cat === c ? '#fff' : 'var(--color-text-muted)', cursor: 'pointer', fontWeight: cat === c ? 600 : 400 }}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: 0 }}>
        <div className="container">
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 60, color: 'var(--color-text-muted)' }}>
              No templates match your search.
            </div>
          ) : (
            <div className="templates-grid">
              {filtered.map(t => {
                const shape = getShapeById(t.shape);
                const bg = t.bgType === 'gradient'
                  ? `linear-gradient(135deg, ${t.bgColor}, ${t.bgColor2 || t.bgColor})`
                  : t.bgType === 'transparent' ? 'transparent' : t.bgColor;
                return (
                  <a
                    key={t.id}
                    href={templateHref(t)}
                    className="template-card"
                    style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}
                    onClick={(e) => useTemplate(e, t)}
                  >
                    <div className="template-thumb" style={{ background: bg }}>
                      {shape && (
                        <>
                          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.08)', borderRadius: 'inherit' }} />
                          <svg viewBox="0 0 100 100" aria-hidden="true" style={{ position: 'relative', zIndex: 1, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.15))' }}>
                            <path d={shape.path} fill="white" opacity="0.95" />
                          </svg>
                        </>
                      )}
                    </div>
                    <div className="template-info">
                      <h4>{t.name}</h4>
                      <div className="meta">
                        <span>{t.category}</span>
                        <span style={{ textTransform: 'capitalize' }}>{t.bgType}</span>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
