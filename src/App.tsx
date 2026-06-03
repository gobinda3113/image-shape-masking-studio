import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from './hooks';
import { Header, Footer, ToastHost } from './components/Layout';
import { HomePage } from './pages/Home';
import { EditorPage } from './pages/Editor';
import { TemplatesPage } from './pages/Templates';
import { LearnPage } from './pages/Learn';
import { FaqPage } from './pages/Faq';
import { AboutPage } from './pages/About';
import { NotFoundPage } from './pages/NotFound';
import { CircleShapePage } from './pages/shapes/Circle';
import { HeartShapePage } from './pages/shapes/Heart';
import { StarShapePage } from './pages/shapes/Star';

// Map route → metadata for SEO and titles
const ROUTE_META: Record<string, { title: string; desc: string }> = {
  '/': {
    title: 'Image Shape Changer',
    desc: 'Transform photos with 100+ shape masks. Real-time editing, custom SVG support, batch export. 100% client-side processing.',
  },
  '/editor': {
    title: 'Editor — Image Shape Changer',
    desc: 'The Image Shape Changer editor: real-time photo masking with 45+ shapes, custom SVGs, adjustments, effects, and export.',
  },
  '/templates': {
    title: 'Templates — Image Shape Changer',
    desc: 'Browse 24+ professionally designed templates for social media, branding, print, and web.',
  },
  '/learn': {
    title: 'Learn — Image Shape Changer',
    desc: 'Tutorials and guides for getting the most out of Image Shape Changer: shapes, effects, exports.',
  },
  '/faq': {
    title: 'FAQ — Image Shape Changer',
    desc: 'Common questions about Image Shape Changer: privacy, exports, browser support, custom SVGs and more.',
  },
  '/about': {
    title: 'About — Image Shape Changer',
    desc: 'About Image Shape Changer — a local-first image editor. Your photos never leave your device.',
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
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.desc);
  }, [route]);

  const isEditor = route === '/editor';

  return (
    <>
      <Header route={route} onNavigate={navigate} minimal={isEditor} />
      <div id="main-content" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {route === '/' && <HomePage onNavigate={navigate} />}
        {route === '/editor' && <EditorPage />}
        {route === '/templates' && <TemplatesPage onNavigate={navigate} />}
        {route === '/learn' && <LearnPage />}
        {route === '/faq' && <FaqPage />}
        {route === '/about' && <AboutPage />}
        {route === '/shapes/circle' && <CircleShapePage />}
        {route === '/shapes/heart' && <HeartShapePage />}
        {route === '/shapes/star' && <StarShapePage />}
        {!ROUTE_META[route] && <NotFoundPage onNavigate={navigate} />}
      </div>
      {!isEditor && <Footer onNavigate={navigate} />}
      <ToastHost />
    </>
  );
}
