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
function buildRouteMeta(): Record<string, { title: string; desc: string }> {
  const base: Record<string, { title: string; desc: string }> = {
    '/': {
      title: 'Change Image Shape Online Free — Crop Circles, Hearts & Custom Shapes',
      desc: 'Change image shape online free with our image shape cutter. Easily change image shape — change shape of picture or change shape of image into a circle, heart, star, or any custom SVG mask. 100% free, private, client-side.',
    },
    '/editor': {
      title: 'Photo Shape Changer — Crop Images into Any Shape Online Free',
      desc: 'Free online photo shape changer and image shape editor. Crop photos into circles, hearts, stars, hexagons, and 50+ shapes. No signup, no uploads, 100% private.',
    },
    '/tools/compress': {
      title: 'Compress Image Online Free — JPEG, WebP & PNG | Change Image Shape',
      desc: 'Free online image compressor. Reduce JPEG, WebP, and PNG file size in your browser with a live quality preview. 100% private — no uploads, no signup.',
    },
    '/tools/resize': {
      title: 'Resize Image Online Free — Pixel & Aspect Ratio | Change Image Shape',
      desc: 'Free online image resizer. Resize photos by exact pixel dimensions or preset aspect ratios right in your browser. 100% private — no uploads, no signup.',
    },
    '/tools': {
      title: 'Free Online Image Tools — Compress, Resize & Crop Shapes | Change Image Shape',
      desc: 'Free online image tools: compress, resize, and crop images into custom shapes in your browser. 100% private — no uploads, no signup, no servers.',
    },
    '/templates': {
      title: 'Free Image Shape Templates — Social Media, Branding & Print | Change Image Shape',
      desc: 'Browse 24+ professionally designed image shape templates for social media, branding, print, and web. Ready-to-use circle, heart, hexagon and more.',
    },
    '/learn': {
      title: 'Image Masking Tutorials & Guides — Free | Change Image Shape',
      desc: 'Step-by-step image masking tutorials: shape library, adjustments, effects, backgrounds, filters, multi-image workflow, and export. Free guides for all levels.',
    },
    '/faq': {
      title: 'Image Shape, Resize & Compress FAQ — Change Image Shape',
      desc: 'Answers to common questions about image shape masking, resizing, compressing, privacy, formats, and exports. Free, no signup, 100% browser-based.',
    },
    '/about': {
      title: 'About Us — Privacy-First Free Image Editor | Change Image Shape',
      desc: 'Browser image editor privacy-first design. No uploads, no servers, no tracking. Built by Gobinda Adhikari.',
    },
    '/contact': {
      title: 'Contact Us — Change Image Shape',
      desc: 'Get in touch with the Change Image Shape team. Suggestions, bug reports, or questions — we read every message.',
    },
    '/extension': {
      title: 'Chrome Extension — Image Shape Editor | Change Image Shape',
      desc: 'Free Chrome extension to crop images into circles, hearts, stars, and 50+ shapes. Right-click any image on any page and change its shape. 100% private, no data leaves your browser.',
    },
    '/legal': {
      title: 'Privacy & Terms — Change Image Shape',
      desc: 'Your data stays yours. Change Image Shape processes everything in your browser — no uploads, no tracking, no accounts needed.',
    },
    '/privacy': {
      title: 'Privacy Policy — Change Image Shape',
      desc: 'Your data stays yours. Change Image Shape is a local-first application — no uploads, no tracking, no data collection.',
    },
    '/terms': {
      title: 'Terms of Service — Change Image Shape',
      desc: 'Free to use. Yours to keep. Change Image Shape is provided as a free, browser-based tool.',
    },
    '/shapes': {
      title: 'All Image Shape Masks — Crop Photos into Any Shape Free | Change Image Shape',
      desc: 'Browse all 9 shape masks: circle, heart, star, hexagon, triangle, diamond, square, rounded square, and squircle. Free, no signup, 100% private.',
    },
    '/shapes/circle': {
      title: 'Crop Image into Circle — Free Circle Crop & Round Photo Editor | Change Image Shape',
      desc: 'Crop image into circle free online — circle crop and round photo editor. Cut any photo into a circle shape, turn square photos into circles, and create round profile pictures. Circle cropper for logos, avatars, and social media. No signup, 100% private.',
    },
    '/shapes/heart': {
      title: 'Make Photo Heart Shaped — Free Heart Cutter Photo Tool | Change Image Shape',
      desc: 'Make photo heart shaped online free — heart cutter photo tool. Make a photo heart shaped or turn any image into a heart shape. Perfect for Valentine\'s and weddings. No signup.',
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
      title: 'Triangle Crop — Crop Photos into Triangles Free Online',
      desc: 'Free online triangle crop tool. Crop any photo into a triangle shape for geometric art, badges, pyramid designs, and modern branding. No signup, 100% private.',
    },
    '/shapes/diamond': {
      title: 'Diamond Image Cropper — Crop Photos into Diamonds Free',
      desc: 'Free online diamond image cropper. Create diamond-shaped profile pictures, logos, and elegant designs. No signup, no watermarks.',
    },
    '/shapes/square': {
      title: 'Crop Image to Square — Free Square Photo Cropper & Crop into Square | Change Image Shape',
      desc: 'Crop image to square online free — square photo cropper and crop into square tool. Crop square image for Instagram, Etsy, and Amazon. Change photo to square, square fit picture online. No signup, 100% private.',
    },
    '/shapes/rounded-square': {
      title: 'Rounded Square Crop — Crop Photos into Soft-Corner Squares Free',
      desc: 'Free online rounded square crop tool. Crop photos into soft-corner squares for app icons, profile pictures, and social media graphics. No signup, 100% private.',
    },
    '/shapes/squircle': {
      title: 'Squircle Image Cropper — Crop Photos into Squircle Shapes Free',
      desc: 'Free online squircle image cropper. Create modern squircle-shaped profile pictures, app icons, and badges. No signup, no watermarks.',
    },
    '/shapes/rectangle': {
      title: 'Crop Image to Rectangle — Free Rectangle Cropper Online | Change Image Shape',
      desc: 'Crop image to rectangle online free. Use this rectangle cropper to cut photos into landscape rectangles for banners, product photos, and social media headers. No signup, 100% private.',
    },
    '/shapes/vertical-ellipse': {
      title: 'Vertical Ellipse Crop — Crop Photos into Tall Oval Shapes Free | Change Image Shape',
      desc: 'Crop photos into a vertical ellipse online free. Use this tall oval shape cropper for profile badges, portrait avatars, and artistic designs. No signup, 100% private.',
    },
    '/shapes/vertical-rectangle': {
      title: 'Vertical Rectangle Crop — Crop Photos into Tall Rectangles Free | Change Image Shape',
      desc: 'Crop photo to vertical rectangle online free. Use this tall rectangle cropper for portrait product shots, mobile banners, and Instagram stories. No signup, 100% private.',
    },
    '/shapes/ellipse': {
      title: 'Ellipse Crop — Crop Photos into Oval Shapes Free | Change Image Shape',
      desc: 'Crop photo to ellipse online free. Use this oval shape cropper to make horizontal ellipse images for banners, badges, and artistic frames. No signup, 100% private.',
    },
    '/blog': {
      title: 'Free Image Cropping & Shape Masking Tutorials | Change Image Shape',
      desc: 'Learn how to crop images into shapes, create transparent backgrounds, and master image masking with our free guides and tutorials.',
    },
  };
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
            {!ROUTE_META[route] && route !== '/compress' && route !== '/resize' && <NotFoundPage onNavigate={navigate} />}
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
