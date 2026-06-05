import { useEffect, lazy, Suspense } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from './hooks';
import { Header, Footer, ToastHost } from './components/Layout';
import { HomePage } from './pages/Home';
import { TemplatesPage } from './pages/Templates';
import { LearnPage } from './pages/Learn';
import { FaqPage } from './pages/Faq';
import { AboutPage } from './pages/About';
import { ContactPage } from './pages/Contact';
import { LegalPage } from './pages/Legal';
import { NotFoundPage } from './pages/NotFound';
import { CircleShapePage } from './pages/shapes/Circle';
import { HeartShapePage } from './pages/shapes/Heart';
import { StarShapePage } from './pages/shapes/Star';
import { HexagonShapePage } from './pages/shapes/Hexagon';
import { TriangleShapePage } from './pages/shapes/Triangle';
import { DiamondShapePage } from './pages/shapes/Diamond';
import { BlogIndex } from './pages/blog/Index';
import { BlogPostPage } from './pages/blog/BlogPostPage';
import { POSTS } from './pages/blog/data';

const EditorPage = lazy(() => import('./pages/Editor').then(m => ({ default: m.EditorPage })));

// Build ROUTE_META entries for blog posts
function buildRouteMeta(): Record<string, { title: string; desc: string }> {
  const base: Record<string, { title: string; desc: string }> = {
    '/': {
      title: 'Crop Picture Into Circle & Custom Shapes Free | Change Image Shape',
      desc: 'Easily cut out shapes from an image for free. Crop a photo into a circle, square, heart, or star mask online. 100% private, client-side, no uploads required.',
    },
    '/editor': {
      title: 'Editor — Change Image Shape',
      desc: 'The Change Image Shape editor: real-time photo masking with 45+ shapes, adjustments, effects, and export.',
    },
    '/templates': {
      title: 'Templates — Change Image Shape',
      desc: 'Browse 24+ professionally designed templates for social media, branding, print, and web.',
    },
    '/learn': {
      title: 'Learn — Change Image Shape',
      desc: 'Tutorials and guides for getting the most out of Change Image Shape: shapes, effects, exports.',
    },
    '/faq': {
      title: 'FAQ — Change Image Shape',
      desc: 'Common questions about Change Image Shape: privacy, exports, browser support, shapes and more.',
    },
    '/about': {
      title: 'About — Change Image Shape',
      desc: 'Change Image Shape is a private, local-first image editor. Edit, crop, and transform photos in your browser without uploads, accounts, or tracking.',
    },
    '/contact': {
      title: 'Contact — Change Image Shape',
      desc: 'Get in touch with the Change Image Shape team. Have a question, suggestion, or bug report? Email or open a GitHub issue.',
    },
    '/legal': {
      title: 'Privacy & Terms — Change Image Shape',
      desc: 'Your data stays yours. Change Image Shape processes everything in your browser — no uploads, no tracking, no accounts needed.',
    },
    '/shapes/circle': {
      title: 'Circle Image Cropper — Crop Photos into Perfect Circles Free',
      desc: 'Free online circle image cropper. Create perfect circular profile pictures, round logos, and avatars. No signup, no watermarks.',
    },
    '/shapes/heart': {
      title: 'Heart Shape Image Editor — Crop Photos into Hearts Free',
      desc: 'Free online heart shape photo editor. Crop your images into beautiful hearts for Valentine\'s, weddings, and social media.',
    },
    '/shapes/star': {
      title: 'Star Shape Image Editor — Crop Photos into Stars Free',
      desc: 'Free online star shape photo editor. Crop your images into star shapes for Instagram, thumbnails, stickers, and more.',
    },
    '/shapes/hexagon': {
      title: 'Hexagon Image Cropper — Crop Photos into Hexagons Free',
      desc: 'Free online hexagon image cropper. Create hexagonal profile pictures, badges, and geometric designs. No signup, no watermarks.',
    },
    '/shapes/triangle': {
      title: 'Triangle Image Cropper — Crop Photos into Triangles Free',
      desc: 'Free online triangle image cropper. Create triangular profile pictures, geometric art, and pyramid designs. No signup needed.',
    },
    '/shapes/diamond': {
      title: 'Diamond Image Cropper — Crop Photos into Diamonds Free',
      desc: 'Free online diamond image cropper. Create diamond-shaped profile pictures, logos, and elegant designs. No signup, no watermarks.',
    },
    '/blog': {
      title: 'Free Image Cropping & Shape Masking Tutorials | Change Image Shape',
      desc: 'Learn how to crop images into shapes, create transparent backgrounds, and master image masking with our free guides and tutorials.',
    },
  };
  for (const p of POSTS) {
    base[`/blog/${p.slug}`] = { title: `${p.title} — Change Image Shape`, desc: p.desc };
  }
  return base;
}

const ROUTE_META = buildRouteMeta();



export default function App() {
  useTheme();

  const location = useLocation();
  const navigateFn = useNavigate();
  const route = location.pathname || '/';

  const navigate = (r: string) => navigateFn(r);

  // Scroll to top + update document title + meta on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const meta = ROUTE_META[route] || ROUTE_META['/'];
    const url = `https://changeimageshape.com${route}`;
    document.title = meta.title;

    const setAttr = (sel: string, attr: string, val: string) => {
      const el = document.querySelector(sel);
      if (el) el.setAttribute(attr, val);
    };

    setAttr('meta[name="description"]', 'content', meta.desc);
    setAttr('link[rel="canonical"]', 'href', url);
    setAttr('meta[property="og:title"]', 'content', meta.title);
    setAttr('meta[property="og:description"]', 'content', meta.desc);
    setAttr('meta[property="og:url"]', 'content', url);
    setAttr('meta[name="twitter:title"]', 'content', meta.title);
    setAttr('meta[name="twitter:description"]', 'content', meta.desc);
  }, [route]);

  const isEditor = route === '/editor';

  return (
    <>
      <Header route={route} onNavigate={navigate} minimal={isEditor} />
      <div id="main-content" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div className="page-wrap" key={route}>
          {route === '/' && <HomePage onNavigate={navigate} />}
          {route === '/editor' && <Suspense fallback={<div className="loading-spinner">Loading editor</div>}><EditorPage /></Suspense>}
          {route === '/templates' && <TemplatesPage onNavigate={navigate} />}
          {route === '/learn' && <LearnPage />}
          {route === '/faq' && <FaqPage />}
          {route === '/about' && <AboutPage />}
          {route === '/contact' && <ContactPage />}
          {route === '/legal' && <LegalPage />}
          {route === '/shapes/circle' && <CircleShapePage />}
          {route === '/shapes/heart' && <HeartShapePage />}
          {route === '/shapes/star' && <StarShapePage />}
          {route === '/shapes/hexagon' && <HexagonShapePage />}
          {route === '/shapes/triangle' && <TriangleShapePage />}
          {route === '/shapes/diamond' && <DiamondShapePage />}
          {route === '/blog' && <BlogIndex />}
          {route.startsWith('/blog/') && <BlogPostPage slug={route.slice(6)} />}
          {!ROUTE_META[route] && !route.startsWith('/blog/') && <NotFoundPage onNavigate={navigate} />}
        </div>
      </div>
      {!isEditor && <Footer onNavigate={navigate} />}
      <ToastHost />
    </>
  );
}
