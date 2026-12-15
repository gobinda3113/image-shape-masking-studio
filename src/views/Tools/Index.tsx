import {
  ShapesIcon,
  CompressIcon,
  ResizeIcon,
  LockIcon,
  LayersIcon,
  SparklesIcon,
  StarOutlineIcon,
} from '../../Icons';
import { USE_CASE_PAGES } from '../usecases/data';
import { navigateTo } from '../../nav';

interface Props { onNavigate?: (r: string) => void; }

const MAIN_TOOLS = [
  {
    icon: <ShapesIcon size={18} />,
    badge: 'Main Tool',
    title: 'Image Shape Editor',
    desc: 'Crop photos into 50+ circle, heart, star, rounded square, or custom SVG shapes with borders, shadows, and transparent PNG, WebP, JPEG, or SVG export.',
    footer: '100% browser-side',
    cta: 'Open Shape Editor',
    route: '/editor/',
    featured: true,
  },
  {
    icon: <CompressIcon size={18} />,
    badge: 'Optimizer',
    title: 'Compress Image',
    desc: 'Shrink JPEG, WebP, and PNG file sizes locally with a live before-and-after quality preview and instant byte estimate.',
    footer: 'Zero server upload',
    cta: 'Open tool',
    route: '/tools/compress/',
    featured: false,
  },
  {
    icon: <ResizeIcon size={18} />,
    badge: 'Resizer',
    title: 'Resize Image',
    desc: 'Resize photos by exact pixel dimensions or preset social media aspect ratios in seconds without losing quality.',
    footer: 'Zero server upload',
    cta: 'Open tool',
    route: '/tools/resize/',
    featured: false,
  },
];

const CIRCLE_LOGO_PILLS = [
  { label: 'Circle Logo Maker', href: '/tools/make-logo-circle/', icon: 'circle' },
  { label: 'Circle Profile Picture', href: '/tools/crop-image-circle-profile-picture/', icon: 'avatar' },
  { label: 'Round Logo Creator', href: '/tools/crop-photo-into-circle/', icon: 'ring' },
  { label: 'Social Media Profile Sizes', href: '/tools/social-media-profile-picture-sizes/', icon: 'users' },
  { label: 'Discord Avatar', href: '/tools/discord-avatar-size/', icon: 'discord' },
  { label: 'Instagram Profile Picture', href: '/tools/instagram-profile-picture-size/', icon: 'instagram' },
  { label: 'LinkedIn Profile Picture', href: '/tools/linkedin-profile-picture-size/', icon: 'linkedin' },
] as const;

function CircleGlyph({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} aria-hidden="true">
      <circle cx="12" cy="12" r="8" />
    </svg>
  );
}

function GearGlyph({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09c-.658.003-1.25.396-1.51 1Z" />
    </svg>
  );
}

function HeartGlyph({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 20.5S4 15.2 4 9.5A4.5 4.5 0 0 1 12 6.8a4.5 4.5 0 0 1 8 2.7c0 5.7-8 11-8 11z" />
    </svg>
  );
}

function HexagonGlyph({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinejoin="round" aria-hidden="true">
      <polygon points="12 3 20 7.5 20 16.5 12 21 4 16.5 4 7.5" />
    </svg>
  );
}

function SquareGlyph({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="2.5" />
    </svg>
  );
}

function renderPillIcon(kind: (typeof CIRCLE_LOGO_PILLS)[number]['icon']) {
  switch (kind) {
    case 'circle':
    case 'ring':
      return <CircleGlyph size={14} />;
    case 'avatar':
      return (
        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="9.5" r="2.8" />
          <path d="M7.5 18.5c1-2.2 2.7-3.2 4.5-3.2s3.5 1 4.5 3.2" />
        </svg>
      );
    case 'users':
      return (
        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
          <circle cx="9" cy="8" r="3" />
          <circle cx="16.5" cy="9" r="2.5" />
          <path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5M15 14.5c2.4.2 4.5 1.8 4.5 4.5" />
        </svg>
      );
    case 'discord':
      return (
        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7.5 7.5A12 12 0 0 1 16.5 7.5l1.5 7.5a8 8 0 0 1-3.5 2l-1-1.8M7.5 7.5L6 15a8 8 0 0 0 3.5 2l1-1.8" />
          <circle cx="9.5" cy="12" r="1" fill="currentColor" />
          <circle cx="14.5" cy="12" r="1" fill="currentColor" />
        </svg>
      );
    case 'instagram':
      return (
        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="4.5" />
          <circle cx="12" cy="12" r="3.5" />
          <circle cx="16.8" cy="7.2" r="0.8" fill="currentColor" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M8.5 11v5M8.5 8.2v.3M12 16v-3.2a2.2 2.2 0 0 1 4.2-.8V16" />
        </svg>
      );
  }
}

function renderWorkflowIcon(slug: string) {
  if (slug.includes('make-logo')) return <GearGlyph size={18} />;
  if (slug.includes('heart')) return <HeartGlyph size={18} />;
  if (slug.includes('hexagon')) return <HexagonGlyph size={18} />;
  if (slug.includes('star')) return <StarOutlineIcon size={18} />;
  if (slug.includes('square')) return <SquareGlyph size={18} />;
  if (slug.includes('remove-background')) return <LayersIcon size={18} />;
  if (slug.includes('etsy')) {
    return (
      <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 7h12l-1 12H7L6 7z" />
        <path d="M9 7a3 3 0 0 1 6 0" />
      </svg>
    );
  }
  if (slug.includes('svg') || slug.includes('cricut')) return <SparklesIcon size={18} />;
  if (slug.includes('irregular') || slug.includes('cut-out')) return <ShapesIcon size={18} />;
  if (slug.includes('no-upload')) return <LockIcon size={18} />;
  if (slug.includes('circle') || slug.includes('avatar') || slug.includes('discord') || slug.includes('instagram') || slug.includes('linkedin') || slug.includes('social-media')) {
    return <CircleGlyph size={18} />;
  }
  return <ShapesIcon size={18} />;
}

export function ToolsIndexPage({ onNavigate }: Props) {
  const go = onNavigate ?? navigateTo;
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); go(r); };

  return (
    <main>
      <section className="page-section">
        <div className="container" style={{ maxWidth: 1160 }}>
          <div className="tools-hero">
            <div className="eyebrow" style={{ marginBottom: 12 }}>Free Online Tools · 100% Private</div>
            <h1 className="display-md" style={{ marginBottom: 12 }}>Free Online Image Tools — Crop Shapes, Compress &amp; Resize</h1>
            <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6 }}>
              Start with our flagship Shape Editor or use fast local utilities to compress and resize images — all in your browser with zero uploads.
            </p>
          </div>

          <div className="tutorial-grid tools-main-grid">
            {MAIN_TOOLS.map((t) => (
              <a
                key={t.route}
                href={t.route}
                className={`tutorial-card tools-main-card${t.featured ? ' tools-main-card-featured' : ''}`}
                onClick={(e) => nav(e, t.route)}
              >
                <div className="tutorial-card-top">
                  <span className="tutorial-card-pill">{t.badge}</span>
                  <span className="tutorial-card-icon">{t.icon}</span>
                </div>
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
                <div className="meta">
                  <span>{t.footer}</span>
                  <span className="card-read">{t.cta} →</span>
                </div>
              </a>
            ))}
          </div>

          <div className="tools-section-band">
            <div className="tools-section-head">
              <h2>Circle &amp; Round Logo Tools</h2>
              <p className="text-muted" style={{ fontSize: 15 }}>
                Create circular logos, round profile pictures, and branded icons.
              </p>
            </div>
            <div className="tools-pill-row">
              {CIRCLE_LOGO_PILLS.map((pill) => (
                <a
                  key={pill.label}
                  href={pill.href}
                  className="tools-pill"
                  onClick={(e) => nav(e, pill.href)}
                >
                  <span className="tools-pill-icon">{renderPillIcon(pill.icon)}</span>
                  <span>{pill.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="tools-section-band">
            <div className="tools-section-head">
              <h2>Popular Shape Workflows</h2>
              <p className="text-muted" style={{ fontSize: 15 }}>
                Step-by-step guides for the most common image cropping tasks.
              </p>
            </div>
            <div className="tutorial-grid tools-workflow-grid">
              {USE_CASE_PAGES.map((p) => (
                <a
                  key={p.slug}
                  href={`/tools/${p.slug}/`}
                  className="tutorial-card tools-workflow-card"
                  onClick={(e) => nav(e, `/tools/${p.slug}/`)}
                >
                  <div className="tutorial-card-top">
                    <span className="tutorial-card-icon">{renderWorkflowIcon(p.slug)}</span>
                  </div>
                  <h3>{p.h1}</h3>
                  <p>{p.desc}</p>
                  <div className="meta">
                    <span className="card-read">View guide →</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
