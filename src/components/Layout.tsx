import { useState, useEffect } from 'react';
import { useTheme, useToasts } from '../hooks';
import { SunIcon, MoonIcon, MenuIcon, CloseIcon } from '../Icons';

interface HeaderProps {
  route: string;
  onNavigate: (r: string) => void;
  minimal?: boolean;
}

export function Header({ route, onNavigate, minimal = false }: HeaderProps) {
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close menu on route change
  useEffect(() => { setMenuOpen(false); }, [route]);

  // Prevent body scroll when menu open
  useEffect(() => {
    if (menuOpen) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    } else {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    };
  }, [menuOpen]);

  const navigate = (e: React.MouseEvent, r: string) => {
    e.preventDefault();
    onNavigate(r);
  };

  const links = [
    { href: '/templates', label: 'Templates' },
    { href: '/tools', label: 'Tools' },
    { href: '/learn', label: 'Learn' },
    { href: '/blog', label: 'Blog' },
    { href: '/about', label: 'About Us' },
    { href: '/contact', label: 'Contact Us' },
  ];

  return (
    <>
      <header className="site-header">
        <div className="nav-container">
          <a href="/" className="nav-logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); setTimeout(() => onNavigate('/'), 100); }} aria-label="Change Image Shape Home">
            <span className="nav-logo-mark">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#fa5d29" aria-hidden="true">
                <path d="M12 2L2 8.5l10 6.5 10-6.5z" />
                <path opacity="0.6" d="M2 15.5l10 6.5 10-6.5L12 9z" />
              </svg>
            </span>
            <span>Change Image Shape</span>
          </a>

          {!minimal && (
            <nav className="nav-links" aria-label="Main navigation">
              {links.map(l => (
                <a
                  key={l.href}
                  href={l.href}
                  className={`nav-link ${route === l.href ? 'active' : ''}`}
                  onClick={(e) => navigate(e, l.href)}
                >
                  {l.label}
                </a>
              ))}
            </nav>
          )}

          <div className="nav-actions">
            <button
              className="theme-toggle-btn"
              onClick={toggle}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              aria-pressed={theme === 'dark'}
              title="Toggle theme"
            >
              <SunIcon className="icon-sun" />
              <MoonIcon className="icon-moon" />
            </button>

            {!minimal && (
              <a
                href="/editor"
                className="btn btn-primary btn-sm desktop-only"
                onClick={(e) => navigate(e, '/editor')}
              >
                Open Shape Editor
              </a>
            )}

            {!minimal && (
              <button
                className="mobile-menu-btn"
                aria-label="Open menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(true)}
              >
                <MenuIcon />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {!minimal && (
        <div className={`mobile-menu ${menuOpen ? 'open' : ''}`} role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div className="mobile-menu-header">
            <span className="nav-logo">
              <span className="nav-logo-mark">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#fa5d29" aria-hidden="true">
                  <path d="M12 2L2 8.5l10 6.5 10-6.5z" />
                </svg>
              </span>
              <span>Change Image Shape</span>
            </span>
            <button onClick={() => setMenuOpen(false)} aria-label="Close menu" className="btn btn-icon btn-ghost">
              <CloseIcon />
            </button>
          </div>
          <div className="mobile-menu-content">
            <a href="/" className={route === '/' ? 'active' : ''} onClick={(e) => navigate(e, '/')}>Home</a>
            {links.map(l => (
              <a key={l.href} href={l.href} className={route === l.href ? 'active' : ''} onClick={(e) => navigate(e, l.href)}>
                {l.label}
              </a>
            ))}
            <a href="/editor" onClick={(e) => navigate(e, '/editor')} className={route === '/editor' ? 'active' : ''}>
              Open Shape Editor →
            </a>

            <div className="mobile-theme-row">
              <span style={{ fontSize: 16, fontWeight: 500 }}>Dark Mode</span>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={theme === 'dark'}
                  onChange={toggle}
                  aria-label="Toggle dark mode"
                />
                <span className="toggle-slider"></span>
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Screen reader live region */}
      <div id="theme-announcement" aria-live="polite" aria-atomic="true" className="sr-only"></div>
    </>
  );
}

export function Footer({ onNavigate }: { onNavigate: (r: string) => void }) {
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <span className="nav-logo">
            <span className="nav-logo-mark">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#fa5d29" aria-hidden="true">
                <path d="M12 2L2 8.5l10 6.5 10-6.5z" />
                <path opacity="0.6" d="M2 15.5l10 6.5 10-6.5L12 9z" />
              </svg>
            </span>
            <span>Change Image Shape</span>
          </span>
          <p>Transform photos with Change Image Shape. Free, private, browser-based — no uploads, no signups.</p>
        </div>
        <div className="footer-col">
          <h4>Product</h4>
          <ul>
            <li><a href="/editor" onClick={(e) => nav(e, '/editor')}>Shape Editor</a></li>
            <li><a href="/templates" onClick={(e) => nav(e, '/templates')}>Templates</a></li>
            <li><a href="/tools" onClick={(e) => nav(e, '/tools')}>All Tools</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Tools</h4>
          <ul>
            <li><a href="/tools/compress" onClick={(e) => nav(e, '/tools/compress')}>Compress Image</a></li>
            <li><a href="/tools/resize" onClick={(e) => nav(e, '/tools/resize')}>Resize Image</a></li>
            <li><a href="/tools/remove-background-shape-mask" onClick={(e) => nav(e, '/tools/remove-background-shape-mask')}>Remove BG + Shape</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Use Cases</h4>
          <ul>
            <li><a href="/tools/crop-image-circle-profile-picture" onClick={(e) => nav(e, '/tools/crop-image-circle-profile-picture')}>Circle Profile Pic</a></li>
            <li><a href="/tools/make-logo-circle" onClick={(e) => nav(e, '/tools/make-logo-circle')}>Make Logo Circle</a></li>
            <li><a href="/tools/crop-image-heart-shape" onClick={(e) => nav(e, '/tools/crop-image-heart-shape')}>Heart Shape Crop</a></li>
            <li><a href="/tools/crop-image-square-instagram" onClick={(e) => nav(e, '/tools/crop-image-square-instagram')}>Instagram Square</a></li>
            <li><a href="/tools/discord-avatar-size" onClick={(e) => nav(e, '/tools/discord-avatar-size')}>Discord Avatar Size</a></li>
            <li><a href="/tools/instagram-profile-picture-size" onClick={(e) => nav(e, '/tools/instagram-profile-picture-size')}>Instagram Pic Size</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Shapes</h4>
          <ul>
            <li><a href="/shapes" onClick={(e) => nav(e, '/shapes')}>All Shapes</a></li>
            <li><a href="/shapes/circle" onClick={(e) => nav(e, '/shapes/circle')}>Circle Crop</a></li>
            <li><a href="/shapes/heart" onClick={(e) => nav(e, '/shapes/heart')}>Heart Cutout</a></li>
            <li><a href="/shapes/star" onClick={(e) => nav(e, '/shapes/star')}>Star Shape</a></li>
            <li><a href="/shapes/square" onClick={(e) => nav(e, '/shapes/square')}>Square Crop</a></li>
            <li><a href="/shapes/hexagon" onClick={(e) => nav(e, '/shapes/hexagon')}>Hexagon Crop</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Resources</h4>
          <ul>
            <li><a href="/learn" onClick={(e) => nav(e, '/learn')}>Learn</a></li>
            <li><a href="/blog" onClick={(e) => nav(e, '/blog')}>Blog</a></li>
            <li><a href="/faq" onClick={(e) => nav(e, '/faq')}>FAQ</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="/about" onClick={(e) => nav(e, '/about')}>About Us</a></li>
            <li><a href="/contact" onClick={(e) => nav(e, '/contact')}>Contact Us</a></li>
            <li><a href="mailto:support@changeimageshape.com">support@changeimageshape.com</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Developer</h4>
          <ul>
            <li><a href="https://gobindaadhikari.com.np/" target="_blank" rel="noopener noreferrer">Portfolio</a></li>
            <li><a href="https://github.com/gobinda3113" target="_blank" rel="noopener noreferrer">GitHub</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Legal</h4>
          <ul>
            <li><a href="/privacy" onClick={(e) => nav(e, '/privacy')}>Privacy Policy</a></li>
            <li><a href="/terms" onClick={(e) => nav(e, '/terms')}>Terms of Service</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Change Image Shape · <a href="/privacy" onClick={(e) => nav(e, '/privacy')}>Privacy</a> · <a href="/terms" onClick={(e) => nav(e, '/terms')}>Terms</a></span>
        <span>100% Client-side · Privacy First</span>
      </div>
    </footer>
  );
}

const BREADCRUMB_MAP: Record<string, { label: string; parent?: string; parentLabel?: string }> = {
  '/': { label: 'Home' },
  '/editor': { label: 'Editor', parent: '/', parentLabel: 'Home' },
  '/tools/compress': { label: 'Compress Image', parent: '/tools', parentLabel: 'Tools' },
  '/tools/resize': { label: 'Resize Image', parent: '/tools', parentLabel: 'Tools' },
  '/tools': { label: 'Tools', parent: '/', parentLabel: 'Home' },
  '/templates': { label: 'Templates', parent: '/', parentLabel: 'Home' },
  '/learn': { label: 'Learn', parent: '/', parentLabel: 'Home' },
  '/faq': { label: 'FAQ', parent: '/', parentLabel: 'Home' },
  '/about': { label: 'About Us', parent: '/', parentLabel: 'Home' },
  '/contact': { label: 'Contact Us', parent: '/', parentLabel: 'Home' },
  '/legal': { label: 'Privacy & Terms', parent: '/', parentLabel: 'Home' },
  '/privacy': { label: 'Privacy Policy', parent: '/', parentLabel: 'Home' },
  '/terms': { label: 'Terms & Conditions', parent: '/', parentLabel: 'Home' },
  '/blog': { label: 'Blog', parent: '/', parentLabel: 'Home' },
  '/shapes': { label: 'Shapes', parent: '/', parentLabel: 'Home' },
  '/shapes/circle': { label: 'Circle Crop', parent: '/shapes', parentLabel: 'Shapes' },
  '/shapes/heart': { label: 'Heart Crop', parent: '/shapes', parentLabel: 'Shapes' },
  '/shapes/star': { label: 'Star Crop', parent: '/shapes', parentLabel: 'Shapes' },
  '/shapes/hexagon': { label: 'Hexagon Crop', parent: '/shapes', parentLabel: 'Shapes' },
  '/shapes/triangle': { label: 'Triangle Crop', parent: '/shapes', parentLabel: 'Shapes' },
  '/shapes/diamond': { label: 'Diamond Crop', parent: '/shapes', parentLabel: 'Shapes' },
  '/shapes/square': { label: 'Square Crop', parent: '/shapes', parentLabel: 'Shapes' },
  '/shapes/rounded-square': { label: 'Rounded Square', parent: '/shapes', parentLabel: 'Shapes' },
  '/shapes/squircle': { label: 'Squircle Crop', parent: '/shapes', parentLabel: 'Shapes' },
};

export function Breadcrumbs({ route, onNavigate }: { route: string; onNavigate: (r: string) => void }) {
  if (route === '/') return null;
  const info = BREADCRUMB_MAP[route];
  if (!info) return null;
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };

  const parentInfo = info.parent && info.parent !== '/' ? BREADCRUMB_MAP[info.parent] : null;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://changeimageshape.com/' },
      ...(parentInfo && info.parent ? [{
        '@type': 'ListItem', position: 2, name: parentInfo.label, item: `https://changeimageshape.com${info.parent}`
      }] : []),
      {
        '@type': 'ListItem',
        position: parentInfo ? 3 : 2,
        name: info.label,
        item: `https://changeimageshape.com${route}`
      }
    ]
  };

  return (
    <>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <ol>
          <li><a href="/" onClick={(e) => nav(e, '/')}>Home</a></li>
          {parentInfo && info.parent && (
            <li><a href={info.parent} onClick={(e) => nav(e, info.parent!)}>{parentInfo.label}</a></li>
          )}
          <li aria-current="page">{info.label}</li>
        </ol>
      </nav>
    </>
  );
}

export function ToastHost() {
  const toasts = useToasts();
  return (
    <div className="toast-host" aria-live="polite" aria-atomic="false">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.kind}`} role="status">
          {t.text}
        </div>
      ))}
    </div>
  );
}
