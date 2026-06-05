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
    { href: '/learn', label: 'Learn' },
    { href: '/blog', label: 'Blog' },
    { href: '/faq', label: 'FAQ' },
    { href: '/about', label: 'About Us' },
  ];

  return (
    <>
      <header className="site-header">
        <div className="nav-container">
          <a href="/" className="nav-logo" onClick={(e) => navigate(e, '/')} aria-label="Change Image Shape Home">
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
                className="btn btn-dark btn-sm desktop-only"
                onClick={(e) => navigate(e, '/editor')}
              >
                Open Free Shape Editor (No Signup)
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
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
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
            <li><a href="/editor" onClick={(e) => nav(e, '/editor')}>Editor</a></li>
            <li><a href="/templates" onClick={(e) => nav(e, '/templates')}>Templates</a></li>
            <li><a href="/learn" onClick={(e) => nav(e, '/learn')}>Learn</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="/about" onClick={(e) => nav(e, '/about')}>About Us</a></li>
            <li><a href="/faq" onClick={(e) => nav(e, '/faq')}>FAQ</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Reach Us</h4>
          <ul>
            <li><a href="mailto:gobinda3113@gmail.com">gobinda3113@gmail.com</a></li>
            <li><a href="https://github.com/gobinda3113" target="_blank" rel="noopener noreferrer">GitHub</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Popular Shapes</h4>
          <ul>
            <li><a href="/shapes/circle" onClick={(e) => nav(e, '/shapes/circle')}>Circle Crop</a></li>
            <li><a href="/shapes/heart" onClick={(e) => nav(e, '/shapes/heart')}>Heart Cutout</a></li>
            <li><a href="/shapes/star" onClick={(e) => nav(e, '/shapes/star')}>Star Shape</a></li>
            <li><a href="/shapes/hexagon" onClick={(e) => nav(e, '/shapes/hexagon')}>Hexagon Crop</a></li>
            <li><a href="/shapes/triangle" onClick={(e) => nav(e, '/shapes/triangle')}>Triangle Crop</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Legal</h4>
          <ul>
            <li><a href="/legal" onClick={(e) => nav(e, '/legal')}>Privacy & Terms</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Change Image Shape. Created by Gobinda.</span>
        <span>100% Client-side · Privacy First</span>
      </div>
    </footer>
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
