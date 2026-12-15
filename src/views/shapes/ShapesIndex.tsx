import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import { getShapeById } from '../../shapes';
import { navigateTo } from '../../nav';

interface Props { onNavigate?: (r: string) => void; }

const SHAPE_PAGES = [
  {
    path: '/shapes/circle/',
    label: 'Circle',
    desc: 'Crop photos into perfect circles for profile pictures, logos, and avatars.',
    useCase: 'Instagram, LinkedIn, Discord',
  },
  {
    path: '/shapes/heart/',
    label: 'Heart',
    desc: 'Transform photos into romantic heart shapes for cards and social media.',
    useCase: "Valentine's, Weddings, Stories",
  },
  {
    path: '/shapes/star/',
    label: 'Star',
    desc: 'Frame photos in 5-point stars for awards, highlights, and stickers.',
    useCase: 'Awards, Badges, Holiday',
  },
  {
    path: '/shapes/hexagon/',
    label: 'Hexagon',
    desc: 'Cut images into modern hexagons for tech profiles and honeycomb grids.',
    useCase: 'Tech, Gaming, Portfolio',
  },
  {
    path: '/shapes/triangle/',
    label: 'Triangle',
    desc: 'Crop photos into bold triangles for geometric art and modern branding.',
    useCase: 'Branding, Art, Music',
  },
  {
    path: '/shapes/diamond/',
    label: 'Diamond',
    desc: 'Elegant diamond-shaped crops for luxury brands and sophisticated designs.',
    useCase: 'Jewelry, Luxury, Wedding',
  },
  {
    path: '/shapes/square/',
    label: 'Square',
    desc: 'Perfect 1:1 square crops for Instagram posts and product photos.',
    useCase: 'Instagram, E-commerce, Print',
  },
  {
    path: '/shapes/rounded-square/',
    label: 'Rounded Square',
    desc: 'Soft-corner square crops for app icons and modern social media graphics.',
    useCase: 'App Icons, iOS, Social',
  },
  {
    path: '/shapes/squircle/',
    label: 'Squircle',
    desc: 'Superellipse shape for contemporary app icons and profile pictures.',
    useCase: 'App Icons, Badges, Modern UI',
  },
  {
    path: '/shapes/rectangle/',
    label: 'Rectangle',
    desc: 'Landscape rectangle crops for banners, product photos, and headers.',
    useCase: 'Banners, Print, Headers',
  },
  {
    path: '/shapes/vertical-ellipse/',
    label: 'Vertical Ellipse',
    desc: 'Tall oval crops for profile badges, artistic portraits, and elegant designs.',
    useCase: 'Badges, Art, Design',
  },
  {
    path: '/shapes/vertical-rectangle/',
    label: 'Vertical Rectangle',
    desc: 'Tall rectangle crops for portrait shots, mobile banners, and stories.',
    useCase: 'Portraits, Mobile, Stories',
  },
  {
    path: '/shapes/ellipse/',
    label: 'Ellipse',
    desc: 'Wide oval crops for banners, photo frames, and artistic badges.',
    useCase: 'Banners, Frames, Badges',
  },
];

export function ShapesIndexPage({ onNavigate }: Props) {
  const go = onNavigate ?? navigateTo;
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); go(r); };

  useEffect(() => {
    document.title = 'Image Shape Select — Browse All 13 Shape Masks';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', 'Image shape select — pick from 13 mask types: circle, heart, star, hexagon, and more. Select a shape, crop your photo, and download. Free, private, no signup.');
    }

    // Structured data
    const id = 'shapes-index-schema';
    if (!document.getElementById(id)) {
      const script = document.createElement('script');
      script.id = id;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Image Shape Select — Browse All Shape Masks',
        description: 'Select a shape from 13 free online image cropping tools: circle, heart, star, hexagon, triangle, diamond, square, rounded square, squircle, rectangle, vertical rectangle, ellipse, and vertical ellipse.',
        image: 'https://changeimageshape.com/og-image.webp?v=3',
        url: 'https://changeimageshape.com/shapes',
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://changeimageshape.com/' },
            { '@type': 'ListItem', position: 2, name: 'Shapes', item: 'https://changeimageshape.com/shapes' },
          ],
        },
        hasPart: SHAPE_PAGES.map((s) => ({
          '@type': 'WebPage',
          name: `${s.label} Image Cropper`,
          url: `https://changeimageshape.com${s.path}`,
        })),
      });
      document.head.appendChild(script);
    }
    return () => { document.getElementById(id)?.remove(); };
  }, []);

  return (
    <main>
      <section className="page-section">
        <div className="container">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" style={{ fontSize: 13, marginBottom: 20, color: 'var(--color-text-muted)' }}>
            <a href="/" onClick={(e) => nav(e, '/')} style={{ color: 'var(--color-text-muted)' }}>Home</a>
            {' / '}
            <span>Shapes</span>
          </nav>

          <div className="eyebrow" style={{ marginBottom: 12 }}>Shape Library</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Image Shape Select — Browse All Shapes</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 48 }}>
            Pick the right photo shape for your project — circle, heart, star, hexagon, and more.
            Select from 13 dedicated shape tools below or open the full editor with 50+ shapes.
            Every pixel stays in your browser — free, no signup.
          </p>

          <div className="feature-grid" style={{ marginBottom: 48 }}>
            {SHAPE_PAGES.map((s) => {
              const shapeId = s.path.replace('/shapes/', '');
              const shape = getShapeById(shapeId);
              return (
                <a
                  key={s.path}
                  href={s.path}
                  className="feature-card"
                  onClick={(e) => nav(e, s.path)}
                  style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
                >
                  {shape && (
                    <div style={{ width: 56, height: 56, background: 'var(--color-accent)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
                      <svg viewBox="0 0 100 100" width="34" height="34" aria-hidden="true">
                        <path d={shape.path} fill="white" />
                      </svg>
                    </div>
                  )}
                  <h3>{s.label} Cropper</h3>
                  <p style={{ marginBottom: 8 }}>{s.desc}</p>
                  <p className="text-muted" style={{ fontSize: 12, marginBottom: 0 }}>{s.useCase}</p>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 12, fontSize: 13, fontWeight: 600, color: 'var(--color-accent)' }}>
                    Crop to {s.label} <ArrowRightIcon size={14} />
                  </span>
                </a>
              );
            })}
          </div>

          {/* CTA to editor */}
          <div style={{ padding: '32px 24px', background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 16, textAlign: 'center', maxWidth: 640, marginInline: 'auto' }}>
            <h2 style={{ fontSize: 22, marginBottom: 8 }}>Need a different shape?</h2>
            <p className="text-muted" style={{ fontSize: 15, marginBottom: 20 }}>
              The full editor has 50+ shapes including polygons, organic blobs, stars, symbols, and a random shape generator.
            </p>
            <a href="/editor/" className="btn btn-primary" onClick={(e) => nav(e, '/editor/')}>
              Open Full Shape Editor <ArrowRightIcon size={16} />
            </a>
          </div>

          {/* FAQ */}
          <div style={{ marginTop: 56 }}>
            <h2 style={{ marginBottom: 24 }}>Frequently Asked Questions</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 720 }}>
              {[
                {
                  q: 'Which shapes can I crop images into?',
                  a: 'Circle, heart, star, hexagon, triangle, diamond, square, rounded square, squircle, rectangle, vertical rectangle, ellipse, and vertical ellipse are available as dedicated tools. The full editor has 50+ additional shapes including pentagons, octagons, blobs, shields, and more.',
                },
                {
                  q: 'Are all the shape croppers free?',
                  a: 'Yes — all shape tools are completely free with no watermarks, no signup, and no usage limits. All processing happens in your browser.',
                },
                {
                  q: 'Which shape is best for a profile picture?',
                  a: 'Circle is the standard for most platforms (Instagram, Twitter, LinkedIn, Discord). Rounded square and squircle are ideal for iOS app icons and modern UI profiles.',
                },
                {
                  q: 'Can I export with a transparent background?',
                  a: 'Yes — select Transparent background in the editor and export as PNG or WebP. The area outside the shape will be fully transparent.',
                },
              ].map(({ q, a }) => (
                <div key={q} style={{ padding: '16px 20px', background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 12 }}>
                  <p style={{ fontSize: 15, fontWeight: 600, marginBottom: 6 }}>{q}</p>
                  <p style={{ fontSize: 14, color: 'var(--color-text-muted)', margin: 0, lineHeight: 1.6 }}>{a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
