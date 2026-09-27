import { useEffect, lazy, Suspense } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from './hooks';
import { Header, Footer, ToastHost } from './components/Layout';
import { ErrorBoundary } from './components/ErrorBoundary';
import { CookieConsent } from './components/CookieConsent';
import { POSTS } from './pages/blog/data';
import { USE_CASE_PAGES } from './pages/usecases/data';

const HomePage = lazy(() => import('./pages/Home').then(m => ({ default: m.HomePage })));
const TemplatesPage = lazy(() => import('./pages/Templates').then(m => ({ default: m.TemplatesPage })));
const LearnPage = lazy(() => import('./pages/Learn').then(m => ({ default: m.LearnPage })));
const FaqPage = lazy(() => import('./pages/Faq').then(m => ({ default: m.FaqPage })));
const AboutPage = lazy(() => import('./pages/About').then(m => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/Contact').then(m => ({ default: m.ContactPage })));
const ExtensionPage = lazy(() => import('./pages/Extension').then(m => ({ default: m.ExtensionPage })));
const LegalPage = lazy(() => import('./pages/Legal').then(m => ({ default: m.LegalPage })));
const PrivacyPage = lazy(() => import('./pages/Privacy').then(m => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import('./pages/Terms').then(m => ({ default: m.TermsPage })));
const NotFoundPage = lazy(() => import('./pages/NotFound').then(m => ({ default: m.NotFoundPage })));
const TutorialPage = lazy(() => import('./pages/TutorialPage').then(m => ({ default: m.TutorialPage })));
const CircleShapePage = lazy(() => import('./pages/shapes/Circle').then(m => ({ default: m.CircleShapePage })));
const HeartShapePage = lazy(() => import('./pages/shapes/Heart').then(m => ({ default: m.HeartShapePage })));
const StarShapePage = lazy(() => import('./pages/shapes/Star').then(m => ({ default: m.StarShapePage })));
const HexagonShapePage = lazy(() => import('./pages/shapes/Hexagon').then(m => ({ default: m.HexagonShapePage })));
const TriangleShapePage = lazy(() => import('./pages/shapes/Triangle').then(m => ({ default: m.TriangleShapePage })));
const DiamondShapePage = lazy(() => import('./pages/shapes/Diamond').then(m => ({ default: m.DiamondShapePage })));
const SquareShapePage = lazy(() => import('./pages/shapes/Square').then(m => ({ default: m.SquareShapePage })));
const RoundedSquareShapePage = lazy(() => import('./pages/shapes/RoundedSquare').then(m => ({ default: m.RoundedSquareShapePage })));
const SquircleShapePage = lazy(() => import('./pages/shapes/Squircle').then(m => ({ default: m.SquircleShapePage })));
const RectangleShapePage = lazy(() => import('./pages/shapes/Rectangle').then(m => ({ default: m.RectangleShapePage })));
const VerticalEllipseShapePage = lazy(() => import('./pages/shapes/VerticalEllipse').then(m => ({ default: m.VerticalEllipseShapePage })));
const VerticalRectangleShapePage = lazy(() => import('./pages/shapes/VerticalRectangle').then(m => ({ default: m.VerticalRectangleShapePage })));
const EllipseShapePage = lazy(() => import('./pages/shapes/Ellipse').then(m => ({ default: m.EllipseShapePage })));
const BlogIndex = lazy(() => import('./pages/blog/Index').then(m => ({ default: m.BlogIndex })));
const BlogPostPage = lazy(() => import('./pages/blog/BlogPostPage').then(m => ({ default: m.BlogPostPage })));
const EditorPage = lazy(() => import('./pages/Editor').then(m => ({ default: m.EditorPage })));
const CompressPage = lazy(() => import('./pages/Tools/Compress').then(m => ({ default: m.CompressPage })));
const ResizePage = lazy(() => import('./pages/Tools/Resize').then(m => ({ default: m.ResizePage })));
const ToolsIndexPage = lazy(() => import('./pages/Tools/Index').then(m => ({ default: m.ToolsIndexPage })));
const UseCasePageComponent = lazy(() => import('./pages/usecases/UseCasePage').then(m => ({ default: m.UseCasePage })));
const ShapesIndexPage = lazy(() => import('./pages/shapes/ShapesIndex').then(m => ({ default: m.ShapesIndexPage })));

// Build ROUTE_META entries for blog posts
import staticRoutes from './meta.json';

function buildRouteMeta(): Record<string, { title: string; desc: string }> {
  const base: Record<string, { title: string; desc: string }> = { ...staticRoutes };
  for (const p of POSTS) {
    base[`/blog/${p.slug}`] = { title: `${p.title} | Change Image Shape`, desc: p.desc };
  }
  const TUTORIAL_SLUGS = ['getting-started', 'mastering-shapes', 'adjustments-fine-tuning', 'effects-borders-glows-shadows', 'backgrounds-solid-gradient-transparent', 'creative-filters', 'multi-image-workflow', 'export-quality', 'batch-export-zip'];
  const TUTORIAL_TITLES: Record<string, string> = {
    'getting-started': 'Getting Started with Image Shape Masking',
    'mastering-shapes': 'Mastering the Shape Library',
    'adjustments-fine-tuning': 'Adjustments & Fine-Tuning Guide',
    'effects-borders-glows-shadows': 'Effects: Borders, Glows, Shadows',
    'backgrounds-solid-gradient-transparent': 'Backgrounds: Solid, Gradient, Transparent',
    'creative-filters': 'Creative Filter Presets Guide',
    'multi-image-workflow': 'Multi-Image Workflow Tutorial',
    'export-quality': 'Export & Quality Control Guide',
    'batch-export-zip': 'Batch Export with ZIP Tutorial',
  };
  const TUTORIAL_DESCS: Record<string, string> = {
    'getting-started': 'Upload your first image and apply a shape mask in under 60 seconds. Learn the core workflow step by step.',
    'mastering-shapes': 'Browse 50+ presets across 6 categories. Find the perfect cutout shape for any project with our detailed guide.',
    'adjustments-fine-tuning': 'Scale, rotate, position, brightness, contrast, saturation — every dial you need explained in detail.',
    'effects-borders-glows-shadows': 'Add depth and emphasis with layered effects. Combine borders with drop shadows for maximum impact.',
    'backgrounds-solid-gradient-transparent': 'Make your masked image pop with the right background. Mix gradients for hero images.',
    'creative-filters': 'Apply one-tap filter presets — B&W, Sepia, Vintage, Cool, Warm — to style your masked image instantly.',
    'multi-image-workflow': 'Edit up to 5 images simultaneously. Each retains its own state — switch and compare instantly.',
    'export-quality': 'PNG, WebP, JPEG, SVG — choose the right format. Use the preview to estimate file size before exporting.',
    'batch-export-zip': 'Export all 5 images at once into a single ZIP archive. Great for asset packs and consistent sizing.',
  };
  for (const s of TUTORIAL_SLUGS) {
    base[`/learn/${s}`] = { title: `${TUTORIAL_TITLES[s]} — Change Image Shape`, desc: TUTORIAL_DESCS[s] };
  }
  // Long-tail use-case pages
  for (const p of USE_CASE_PAGES) {
    base[`/tools/${p.slug}`] = { title: p.title, desc: p.desc };
  }
  return base;
}

const ROUTE_META = buildRouteMeta();



export default function App() {
  useTheme();

  const location = useLocation();
  const navigateFn = useNavigate();
  const route = location.pathname.replace(/\/+$/, '') || '/';

  const navigate = (r: string) => navigateFn(r);

  // Scroll to top + update document title + meta on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const isUnknown = !ROUTE_META[route] && route !== '/compress' && route !== '/resize';
    const meta = ROUTE_META[route] || ROUTE_META['/'];
    const cleanRoute = route.split('?')[0];
    
    let canonicalRoute = cleanRoute === '/' ? '/' : cleanRoute + '/';
    if (cleanRoute === '/compress') canonicalRoute = '/tools/compress/';
    if (cleanRoute === '/resize') canonicalRoute = '/tools/resize/';
    
    const url = `https://changeimageshape.com${canonicalRoute}`;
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

    // Noindex unknown routes and /legal
    const robotsMeta = document.querySelector('meta[name="robots"]');
    if (robotsMeta) {
      if (route === '/legal' || isUnknown) {
        robotsMeta.setAttribute('content', 'noindex, follow');
      } else {
        robotsMeta.setAttribute('content', 'index, follow');
      }
    }
  }, [route]);

  const isEditor = route === '/editor';

  const fallback = <div className="loading-spinner" />;

  return (
    <>
      <Header route={route} onNavigate={navigate} minimal={isEditor} />
      <div id="main-content" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 'calc(100vh - 68px)' }}>
        <ErrorBoundary>
        <Suspense fallback={fallback}>
          <div className="page-wrap" key={route}>
            {route === '/' && <HomePage onNavigate={navigate} />}
            {route === '/editor' && <EditorPage />}
            {route === '/compress' && <CompressPage onNavigate={navigate} />}
            {route === '/resize' && <ResizePage onNavigate={navigate} />}
            {route === '/tools/compress' && <CompressPage onNavigate={navigate} />}
            {route === '/tools/resize' && <ResizePage onNavigate={navigate} />}
            {route === '/tools' && <ToolsIndexPage onNavigate={navigate} />}
            {route.startsWith('/tools/') && !route.startsWith('/tools/compress') && !route.startsWith('/tools/resize') && <UseCasePageComponent slug={route.slice(7)} onNavigate={navigate} />}
            {route === '/templates' && <TemplatesPage onNavigate={navigate} />}
            {route === '/learn' && <LearnPage />}
            {route.startsWith('/learn/') && <TutorialPage slug={route.slice(7)} />}
            {route === '/faq' && <FaqPage />}
            {route === '/about' && <AboutPage />}
            {route === '/contact' && <ContactPage />}
            {route === '/extension' && <ExtensionPage />}
            {route === '/legal' && <LegalPage />}
            {route === '/privacy' && <PrivacyPage />}
            {route === '/terms' && <TermsPage />}
            {route === '/shapes' && <ShapesIndexPage onNavigate={navigate} />}
            {route === '/shapes/circle' && <CircleShapePage onNavigate={navigate} />}
            {route === '/shapes/heart' && <HeartShapePage onNavigate={navigate} />}
            {route === '/shapes/star' && <StarShapePage onNavigate={navigate} />}
            {route === '/shapes/hexagon' && <HexagonShapePage onNavigate={navigate} />}
            {route === '/shapes/triangle' && <TriangleShapePage onNavigate={navigate} />}
            {route === '/shapes/diamond' && <DiamondShapePage onNavigate={navigate} />}
            {route === '/shapes/square' && <SquareShapePage onNavigate={navigate} />}
            {route === '/shapes/rounded-square' && <RoundedSquareShapePage onNavigate={navigate} />}
            {route === '/shapes/squircle' && <SquircleShapePage onNavigate={navigate} />}
            {route === '/shapes/rectangle' && <RectangleShapePage onNavigate={navigate} />}
            {route === '/shapes/vertical-ellipse' && <VerticalEllipseShapePage onNavigate={navigate} />}
            {route === '/shapes/vertical-rectangle' && <VerticalRectangleShapePage onNavigate={navigate} />}
            {route === '/shapes/ellipse' && <EllipseShapePage onNavigate={navigate} />}
            {route === '/blog' && <BlogIndex />}
            {route.startsWith('/blog/') && <BlogPostPage slug={route.slice(6)} />}
            {!ROUTE_META[route] && !route.startsWith('/blog/') && !route.startsWith('/learn/') && !route.startsWith('/tools/') && route !== '/compress' && route !== '/resize' && <NotFoundPage onNavigate={navigate} />}
          </div>
        </Suspense>
        </ErrorBoundary>
      </div>
      {!isEditor && <Footer onNavigate={navigate} />}
      <CookieConsent />
      <ToastHost />
    </>
  );
}
