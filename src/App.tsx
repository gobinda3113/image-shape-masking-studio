import { useEffect, lazy, Suspense } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from './hooks';
import { Header, Footer, ToastHost } from './components/Layout';
import { HomePage } from './pages/Home';
import { TemplatesPage } from './pages/Templates';
import { LearnPage } from './pages/Learn';
import { FaqPage } from './pages/Faq';
import { AboutPage } from './pages/About';
import { PrivacyPage } from './pages/Privacy';
import { TermsPage } from './pages/Terms';
import { NotFoundPage } from './pages/NotFound';
import { CircleShapePage } from './pages/shapes/Circle';
import { HeartShapePage } from './pages/shapes/Heart';
import { StarShapePage } from './pages/shapes/Star';
import { HexagonShapePage } from './pages/shapes/Hexagon';
import { TriangleShapePage } from './pages/shapes/Triangle';
import { DiamondShapePage } from './pages/shapes/Diamond';
import { BlogIndex } from './pages/blog/Index';
import { CropImageToCircle } from './pages/blog/CropImageToCircle';
import { TransparentBackground } from './pages/blog/TransparentBackground';
import { FreeImageShapeEditor } from './pages/blog/FreeImageShapeEditor';

const EditorPage = lazy(() => import('./pages/Editor').then(m => ({ default: m.EditorPage })));

// Map route → metadata for SEO and titles
const ROUTE_META: Record<string, { title: string; desc: string }> = {
  '/': {
    title: 'Crop Picture Into Circle & Custom Shapes Free | Change Image Shape',
    desc: 'Easily cut out shapes from an image for free. Crop a photo into a circle, square, heart, or custom SVG mask online. 100% private, client-side, no uploads required.',
  },
  '/editor': {
    title: 'Editor — Change Image Shape',
    desc: 'The Change Image Shape editor: real-time photo masking with 45+ shapes, custom SVGs, adjustments, effects, and export.',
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
    desc: 'Common questions about Change Image Shape: privacy, exports, browser support, custom SVGs and more.',
  },
  '/about': {
    title: 'About — Change Image Shape',
    desc: 'About Change Image Shape — a local-first image editor. Your photos never leave your device.',
  },
  '/privacy': {
    title: 'Privacy — Change Image Shape',
    desc: 'Your data stays yours. Change Image Shape processes everything in your browser — no uploads, no tracking.',
  },
  '/terms': {
    title: 'Terms — Change Image Shape',
    desc: 'Simple terms for a simple tool. Change Image Shape is free to use for personal and commercial purposes.',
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
    title: 'Blog — Change Image Shape',
    desc: 'Learn how to crop images into shapes, create transparent backgrounds, and master image masking with our free guides and tutorials.',
  },
  '/blog/crop-image-to-circle': {
    title: 'How to Crop an Image into a Circle — Free Online Tool',
    desc: 'Learn how to crop any photo into a perfect circle using our free browser-based tool. No uploads, no signups, completely private.',
  },
  '/blog/transparent-background': {
    title: 'How to Make an Image Background Transparent — Free Guide',
    desc: 'A complete guide to creating transparent background images. Export PNG and WebP with alpha channels using Change Image Shape.',
  },
  '/blog/free-image-shape-editor': {
    title: 'Best Free Image Shape Editors — A Complete Comparison',
    desc: 'Compare the top free tools for cropping images into shapes. Circle, heart, star, hexagon, and custom SVG support compared.',
  },
};

export default function App() {
  useTheme();

  const location = useLocation();
  const navigateFn = useNavigate();
  const route = location.pathname || '/';

  const navigate = (r: string) => navigateFn(r);

  // Update document title + meta on route change
  useEffect(() => {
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
          {route === '/privacy' && <PrivacyPage />}
          {route === '/terms' && <TermsPage />}
          {route === '/shapes/circle' && <CircleShapePage />}
          {route === '/shapes/heart' && <HeartShapePage />}
          {route === '/shapes/star' && <StarShapePage />}
          {route === '/shapes/hexagon' && <HexagonShapePage />}
          {route === '/shapes/triangle' && <TriangleShapePage />}
          {route === '/shapes/diamond' && <DiamondShapePage />}
          {route === '/blog' && <BlogIndex />}
          {route === '/blog/crop-image-to-circle' && <CropImageToCircle />}
          {route === '/blog/transparent-background' && <TransparentBackground />}
          {route === '/blog/free-image-shape-editor' && <FreeImageShapeEditor />}
          {!ROUTE_META[route] && <NotFoundPage onNavigate={navigate} />}
        </div>
      </div>
      {!isEditor && <Footer onNavigate={navigate} />}
      <ToastHost />
    </>
  );
}
