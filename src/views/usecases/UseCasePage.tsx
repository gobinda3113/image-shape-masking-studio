/**
 * UseCasePage.tsx
 * Renders a long-tail programmatic page for a specific use-case + shape combination.
 * Each page targets a distinct search intent (e.g. "crop image into circle for profile picture").
 */
import { getUseCasePage } from './data';
import { navigateTo } from '../../nav';
import ShapeLinks from '../../components/ShapeLinks';
import { ArrowRightIcon } from '../../Icons';

interface Props {
  slug: string;
  onNavigate?: (r: string) => void;
}

const SHAPE_PAGE_SLUGS = new Set([
  'circle', 'heart', 'star', 'hexagon', 'triangle', 'diamond',
  'square', 'rounded-square', 'squircle', 'ellipse', 'rectangle',
  'vertical-ellipse', 'vertical-rectangle',
]);

const PREVIEW_IMAGE_MAP: Record<string, { src: string; width: number; height: number; cover?: boolean }> = {
  circle: { src: '/circle-small.webp', width: 140, height: 140 },
  heart: { src: '/heart-small.webp', width: 140, height: 140 },
  star: { src: '/star-small.webp', width: 140, height: 140 },
  hexagon: { src: '/hexagon-small.webp', width: 140, height: 140 },
  square: { src: '/square-small.webp', width: 140, height: 140 },
  blob1: { src: '/blog/irregular-freehand-polygon-cutout.webp', width: 260, height: 146, cover: true },
};

export function UseCasePage({ slug, onNavigate }: Props) {
  const page = getUseCasePage(slug);
  const go = onNavigate ?? navigateTo;
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); go(r); };

  if (!page) {
    return (
      <main>
        <section className="page-section">
          <div className="container-narrow" style={{ textAlign: 'center', padding: '80px 24px' }}>
            <h1>Page not found</h1>
            <a href="/tools/" onClick={(e) => nav(e, '/tools/')}>← Back to tools</a>
          </div>
        </section>
      </main>
    );
  }

  const preview = PREVIEW_IMAGE_MAP[page.shape] ?? PREVIEW_IMAGE_MAP.circle;
  const hasShapePage = SHAPE_PAGE_SLUGS.has(page.shape);
  const firstSize = page.sizes?.[0];
  const editorUrl = `/editor/#shape=${page.shape}${page.editorMode ? `&mode=${page.editorMode}` : ''}${page.bg ? `&bg=${page.bg}` : ''}${page.color ? `&color=${encodeURIComponent(page.color)}` : ''}${firstSize ? `&width=${firstSize.width}&height=${firstSize.height}` : ''}`;

  return (
    <main>
      <section className="page-section">
        <div className="container">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" style={{ fontSize: 13, marginBottom: 20, color: 'var(--color-text-muted)' }}>
            <a href="/" onClick={(e) => nav(e, '/')} style={{ color: 'var(--color-text-muted)' }}>Home</a>
            {' / '}
            <a href="/tools/" onClick={(e) => nav(e, '/tools/')} style={{ color: 'var(--color-text-muted)' }}>Tools</a>
            {' / '}
            <span>{page.h1}</span>
          </nav>

          {page.eyebrow && (
            <div className="eyebrow" style={{ marginBottom: 12 }}>{page.eyebrow}</div>
          )}
          <h1 className="display-lg" style={{ marginBottom: 16 }}>{page.h1}</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            {page.intro}
          </p>

          {/* Hero CTA */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 56 }}>
            <div
              style={{
                width: preview.cover ? 260 : 180,
                height: preview.cover ? 146 : 180,
                flexShrink: 0,
                background: 'var(--color-bg-elevated)',
                border: '1px solid var(--color-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 16,
                overflow: 'hidden',
              }}
            >
              <img
                src={preview.src}
                width={preview.width}
                height={preview.height}
                alt={`${page.h1} shape preview`}
                loading="eager"
                decoding="async"
                style={preview.cover ? { width: '100%', height: '100%', objectFit: 'cover' } : { objectFit: 'contain' }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <a
                href={editorUrl}
                className="btn btn-dark btn-lg"
                style={{ fontSize: 16, padding: '14px 24px' }}
                onClick={(e) => nav(e, editorUrl)}
              >
                {page.cta} <ArrowRightIcon size={16} />
              </a>
              <p className="text-muted" style={{ fontSize: 13 }}>
                Free · No signup · 100% private — runs in your browser
              </p>
            </div>
          </div>

          {/* Size presets */}
          {page.sizes && page.sizes.length > 0 && (
            <div style={{ marginBottom: 48 }}>
              <h2 style={{ marginBottom: 12 }}>Select Your Platform Size</h2>
              <p className="text-muted" style={{ fontSize: 14, marginBottom: 16 }}>
                Click a size preset to open the editor with exact dimensions pre-set.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {page.sizes.map((s) => {
                  const url = `/editor/#shape=${page.shape}${page.editorMode ? `&mode=${page.editorMode}` : ''}${page.bg ? `&bg=${page.bg}` : ''}${page.color ? `&color=${encodeURIComponent(page.color)}` : ''}&width=${s.width}&height=${s.height}`;
                  return (
                    <a
                      key={`${s.width}x${s.height}`}
                      href={url}
                      className="btn btn-secondary"
                      style={{ fontSize: 14, padding: '10px 18px' }}
                      onClick={(e) => nav(e, url)}
                    >
                      {s.label} — <strong>{s.width}×{s.height}</strong>
                    </a>
                  );
                })}
              </div>
            </div>
          )}

          {/* How-to steps */}
          <h2>How to {page.h1}</h2>
          <ol style={{ marginBottom: 32, lineHeight: 1.85, paddingLeft: 22 }}>
            {page.steps.map((step, i) => (
              <li key={i} style={{ marginBottom: 8 }} dangerouslySetInnerHTML={{ __html: step.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
            ))}
          </ol>

          {/* Use cases */}
          <h2>Use Cases</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.85, paddingLeft: 22 }}>
            {page.useCases.map((uc, i) => (
              <li key={i}>{uc}</li>
            ))}
          </ul>

          {/* Tips */}
          <h2>Tips for the Best Results</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.75, marginBottom: 32 }}>
            {page.tips}
          </p>

          {/* FAQ */}
          <h2>Frequently Asked Questions</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 40 }}>
            {page.faq.map(({ q, a }) => (
              <div
                key={q}
                style={{
                  padding: '16px 20px',
                  background: 'var(--color-bg-elevated)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 12,
                }}
              >
                <p style={{ fontSize: 15, fontWeight: 600, marginBottom: 6 }}>{q}</p>
                <p style={{ fontSize: 14, color: 'var(--color-text-muted)', margin: 0, lineHeight: 1.65 }}>{a}</p>
              </div>
            ))}
          </div>

          {/* CTA repeat */}
          <div style={{ marginBottom: 16 }}>
            <a
              href={editorUrl}
              className="btn btn-dark btn-lg"
              style={{ fontSize: 16, padding: '14px 28px' }}
              onClick={(e) => nav(e, editorUrl)}
            >
              {page.cta} <ArrowRightIcon size={16} />
            </a>
          </div>

          {/* Link to parent shape page */}
          <p className="text-muted" style={{ fontSize: 14, marginBottom: 40 }}>
            Not the shape you need?{' '}
            {hasShapePage ? (
              <>
                Browse all{' '}
                <a href={`/shapes/${page.shape}/`} onClick={(e) => nav(e, `/shapes/${page.shape}/`)}>shape options</a>{' '}
                or see the <a href="/shapes/" onClick={(e) => nav(e, '/shapes/')}>full shape library</a>.
              </>
            ) : (
              <>See the <a href="/shapes/" onClick={(e) => nav(e, '/shapes/')}>full shape library</a>.</>
            )}
          </p>

          <ShapeLinks exclude={hasShapePage ? `/shapes/${page.shape}` : undefined} />

          {/* Internal links to other use-case pages */}
          <div style={{ marginTop: 40 }}>
            <h3 style={{ fontSize: 16, marginBottom: 14 }}>Related shapes & tools</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {page.related && page.related.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  className="btn btn-secondary btn-sm"
                  onClick={(e) => nav(e, link.url)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
