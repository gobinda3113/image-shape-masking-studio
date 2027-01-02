import { useState, useEffect, useRef, useCallback } from 'react';
import { SHAPES } from '../shapes';
import { useMediaQuery, showToast } from '../hooks';
import { MAX_FILE_SIZE } from '../image-utils';
import { navigateTo } from '../nav';
import { savePendingFile } from '../pending-upload';
import { ToastHost } from '../components/ToastHost';
import { ArrowRightIcon, ShapesIcon, LockIcon, BoltIcon, LayersIcon, SparklesIcon, DownloadIcon, PlusIcon, CompressIcon, ResizeIcon, UploadIcon, StarOutlineIcon, DocumentOutlineIcon, LightningOutlineIcon } from '../Icons';

interface Props { onNavigate?: (r: string) => void; }

const QUICK_TOOLS = [
  { icon: <CompressIcon size={22} />, title: 'Compress Image', desc: 'Shrink JPEG, WebP & PNG file size with a live quality preview.', route: '/tools/compress/' },
  { icon: <ResizeIcon size={22} />, title: 'Resize Image', desc: 'Resize by exact pixels or a preset aspect ratio. All processing stays local.', route: '/tools/resize/' },
];

const FEATURE_CARDS = [
  { icon: <ShapesIcon size={22} />, title: '45+ Built-in Shapes', desc: 'Circle, polygon, star, organic, and symbol shape masks for photo editing.' },
  { icon: <LockIcon size={22} />, title: '100% Private', desc: 'Every pixel is processed in your browser. Nothing leaves your device.' },
  { icon: <BoltIcon size={22} />, title: 'Live Preview', desc: 'Adjust shape, scale, rotation, position, and effects. See each change as you make it on a high-DPI canvas.' },
  { icon: <LayersIcon size={22} />, title: 'Multi-image Workflow', desc: 'Load up to 5 images. Each image keeps its own shape and effect settings separately.' },
  { icon: <SparklesIcon size={22} />, title: 'Effects & Backgrounds', desc: 'Add borders, glows, drop shadows, gradients, or solid colors. Use the transparent option to remove backgrounds.' },
  { icon: <DownloadIcon size={22} />, title: 'Export Anywhere', desc: 'Export as PNG, WebP, JPEG, or SVG. Download images individually or batch all of them into a ZIP archive.' },
];

export function HomePage({ onNavigate }: Props) {
  const go = onNavigate ?? navigateTo;
  const isMobile = useMediaQuery('(max-width: 560px)');
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); go(r); };
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(async (file: File) => {
    if (!file.type.startsWith('image/')) {
      showToast(`"${file.name}" is not an image.`, 'danger');
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      showToast(`"${file.name}" is over 25 MB.`, 'danger');
      return;
    }
    await savePendingFile(file);
    go('/editor/');
  }, [go]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  }, []);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    e.target.value = '';
  }, [handleFile]);
  const trackRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const carouselIdx = useRef(0);
  const realTotal = FEATURE_CARDS.length;
  const cardStepRef = useRef(0);

  const updateCardStep = useCallback(() => {
    const track = trackRef.current;
    if (!track || !track.children.length) return;
    cardStepRef.current = (track.children[0] as HTMLElement).offsetWidth;
  }, []);

  useEffect(() => {
    updateCardStep();
    const onResize = () => updateCardStep();
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
      if (wrapTimer.current) clearTimeout(wrapTimer.current);
    };
  }, [updateCardStep]);

  const getCardStep = useCallback(() => cardStepRef.current, []);

  const goToCard = useCallback((realIdx: number, smooth = true) => {
    const track = trackRef.current;
    if (!track) return;
    const displayIdx = realIdx + 1;
    track.style.transition = smooth ? 'transform 300ms ease' : 'none';
    track.style.transform = `translateX(-${displayIdx * getCardStep()}px)`;
    carouselIdx.current = realIdx;
  }, [getCardStep]);

  const nextCard = useCallback(() => {
    const next = carouselIdx.current + 1;
    if (wrapTimer.current) clearTimeout(wrapTimer.current);
    if (next >= realTotal) {
      goToCard(next, true);
      wrapTimer.current = setTimeout(() => goToCard(0, false), 320);
    } else {
      goToCard(next, true);
    }
  }, [goToCard, realTotal]);

  const prevCard = useCallback(() => {
    const prev = carouselIdx.current - 1;
    if (wrapTimer.current) clearTimeout(wrapTimer.current);
    if (prev < 0) {
      goToCard(-1, true);
      wrapTimer.current = setTimeout(() => goToCard(realTotal - 1, false), 320);
    } else {
      goToCard(prev, true);
    }
  }, [goToCard, realTotal]);

  const stopAutoPlay = useCallback(() => {
    setAutoPlay(false);
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setAutoPlay(true), 2300);
  }, []);

  useEffect(() => {
    if (!isMobile || !autoPlay) return;
    const id = setInterval(nextCard, 3000);
    return () => clearInterval(id);
  }, [isMobile, autoPlay, nextCard]);

  const handleTouchStart = useCallback((e: React.TouchEvent | React.MouseEvent) => {
    if ('touches' in e) touchStartX.current = e.touches[0].clientX;
    else touchStartX.current = e.clientX;
    stopAutoPlay();
  }, [stopAutoPlay]);

  const handleTouchEnd = useCallback((e: React.TouchEvent | React.MouseEvent) => {
    const endX = 'changedTouches' in e ? e.changedTouches[0].clientX : e.clientX;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 40) {
      stopAutoPlay();
      if (delta > 0) nextCard();
      else prevCard();
    }
  }, [nextCard, prevCard, stopAutoPlay]);

  // Initialize carousel position on mount / mobile switch
  useEffect(() => {
    if (!isMobile) return;
    const track = trackRef.current;
    if (!track || !track.children.length) return;
    cardStepRef.current = (track.children[0] as HTMLElement).offsetWidth;
    goToCard(0, false);
  }, [isMobile, goToCard]);

  // HowTo schema
  useEffect(() => {
    const existing = document.getElementById('home-howto-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'home-howto-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": "How to Crop a Picture into a Circle Free",
        "description": "Turn any photo into a circle cropped image in three simple steps. No software to download.",
        "step": [
          {
            "@type": "HowToStep",
            "position": 1,
            "name": "Upload Your Photo",
            "text": "Click \"Open Shape Editor\" and select the picture you want to shape. Works with JPG, PNG, and WebP — up to 5 images at once."
          },
          {
            "@type": "HowToStep",
            "position": 2,
            "name": "Choose Your Shape",
            "text": "Select a circle image mask, heart, star, or any of 45+ shapes. Apply filter presets and effects for a unique look."
          },
          {
            "@type": "HowToStep",
            "position": 3,
            "name": "Download Your Circle Cropped Image",
            "text": "Adjust positioning, add effects, and export your photo into circle as a transparent PNG, WebP, JPEG, or SVG. All done in your browser."
          }
        ]
      });
      document.head.appendChild(script);
    }
  }, []);

  // FAQPage schema
  useEffect(() => {
    const existing = document.getElementById('home-faq-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'home-faq-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          { "@type": "Question", "name": "How can I turn a picture into a circle without downloading software?", "acceptedAnswer": { "@type": "Answer", "text": "Our free online tool lets you fit any photo into a circle image mask directly in your browser. Perfect for social media profile pictures, round logos, or product thumbnails. Upload, select the circle shape, and download your circle cropped image as a transparent PNG." } },
          { "@type": "Question", "name": "Can I cut out a shape from an image for free?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Use cases include creating stickers for messaging apps, designing icons for websites, making Cricut or vinyl cut files, or framing product photos for e-commerce. Choose from 45+ preset shapes." } },
          { "@type": "Question", "name": "What formats can I export my shape image to?", "acceptedAnswer": { "@type": "Answer", "text": "You can export your shape image as PNG (lossless with transparency), WebP (best compression), JPEG (smallest file), or SVG (vector mask). Set custom dimensions up to 4000 px." } },
          { "@type": "Question", "name": "Does this work on mobile?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, the editor is fully responsive on phones and tablets. Upload from your camera roll, crop a pic in circle, and share directly. Works in Chrome, Safari, Firefox, and Edge on any screen size." } },
          { "@type": "Question", "name": "Is my data safe when I upload images?", "acceptedAnswer": { "@type": "Answer", "text": "Your images never leave your device. All processing happens in your browser using the HTML5 Canvas API. No files are uploaded to any server, no copies are stored, and no third party ever sees your photos." } },
          { "@type": "Question", "name": "Can I use the exported images for commercial projects?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. You own your images and can use them for any purpose including personal projects, social media content, e-commerce product photos, print materials, or commercial branding." } },
        ]
      });
      document.head.appendChild(script);
    }
  }, []);

  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="hero-grid">
          <div>
            <div className="hero-eyebrow">
              <span className="dot"></span>
              <span>100% Client-side</span>
            </div>
            <h1 className="hero-title">
              Change Image Shape Online Free: Crop Into <span className="accent">Circles, Hearts & More</span>
            </h1>
            <p className="hero-sub">
              Crop your photo into a circle, heart, star, or custom mask using this browser-based image shape cutter. Use this free photo shape editor and image shaper to change the shape of a picture in seconds. All processing stays on your device.
            </p>
            <div className="hero-cta">
              <a href="/editor/" className="btn btn-primary" onClick={(e) => nav(e, '/editor/')}>
                Open Shape Editor
                <ArrowRightIcon size={16} />
              </a>
              <a href="/tools/" className="btn btn-secondary" onClick={(e) => nav(e, '/tools/')}>
                Other Tools
              </a>
            </div>
            <div
              className={`hero-dropzone ${dragOver ? 'drag-over' : ''}`}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              aria-label="Upload your image"
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click(); }}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleInputChange}
                style={{ display: 'none' }}
              />
              <div className="dropzone-icon">
                <UploadIcon size={28} />
              </div>
              <div className="dropzone-title">Drag & Drop your image here to change image shape</div>
              <div className="dropzone-sub">or click to upload</div>
              <div className="dropzone-specs">Supports: JPG, PNG, WebP, GIF, SVG</div>
            </div>
            <div className="hero-meta-cards">
              <div className="hero-stat-card">
                <div className="stat-icon"><StarOutlineIcon size={24} /></div>
                <div className="stat-label">SHAPES</div>
                <div className="stat-value">45+</div>
                <div className="stat-desc">Ready to use</div>
              </div>
              <div className="hero-stat-card">
                <div className="stat-icon"><DocumentOutlineIcon size={24} /></div>
                <div className="stat-label">FORMATS</div>
                <div className="stat-value">PNG &middot; WebP &middot; JPEG &middot; SVG</div>
                <div className="stat-desc">High quality export</div>
              </div>
              <div className="hero-stat-card">
                <div className="stat-icon"><LightningOutlineIcon size={24} /></div>
                <div className="stat-label">IMAGES AT ONCE</div>
                <div className="stat-value">Up to 5</div>
                <div className="stat-desc">Batch processing</div>
              </div>
            </div>
          </div>

          <div className="hero-visual-bento">
            <div className="bento-top-section">
              {/* Large Circle Card */}
              <a href="/shapes/circle/" className="bento-card-main" onClick={(e) => nav(e, '/shapes/circle/')} aria-label="Circle shape cutout">
                <img src="/circle-small.webp" srcSet="/circle-small.webp 300w, /circle-480w.webp 480w, /circle.webp 1024w" sizes="(max-width:560px) 120px, 220px" width="220" height="220" alt="Crop photo into circle shape - free online tool" fetchPriority="high" style={{ width: '85%', height: '85%', objectFit: 'contain' }} />
              </a>

              {/* Right Column (Rounded Rect & Squircle) */}
              <div className="bento-right-col">
                <a href="/shapes/rounded-square/" className="bento-card-sm" onClick={(e) => nav(e, '/shapes/rounded-square/')} aria-label="Rounded square shape cutout">
                  <img src="/rounded-square-small.webp" srcSet="/rounded-square-small.webp 300w, /rounded-square-480w.webp 480w, /rounded-square.webp 1024w" sizes="(max-width:560px) 90px, 140px" width="140" height="140" alt="Crop photo into rounded square shape - free online tool" style={{ width: '85%', height: '85%', objectFit: 'contain' }} />
                </a>
                <a href="/shapes/squircle/" className="bento-card-sm" onClick={(e) => nav(e, '/shapes/squircle/')} aria-label="Squircle shape cutout">
                  <img src="/squircle-small.webp" srcSet="/squircle-small.webp 300w, /squircle-480w.webp 480w, /squircle.webp 1024w" sizes="(max-width:560px) 90px, 140px" width="140" height="140" alt="Crop photo into squircle shape - free online tool" style={{ width: '85%', height: '85%', objectFit: 'contain' }} />
                </a>
              </div>
            </div>

            {/* Bottom Row (Triangle, Star, Hexagon) */}
            <div className="bento-bottom-row">
              <a href="/shapes/triangle/" className="bento-card-mini" onClick={(e) => nav(e, '/shapes/triangle/')} aria-label="Triangle shape cutout">
                <img src="/triangle-small.webp" srcSet="/triangle-small.webp 300w, /triangle-480w.webp 480w, /triangle.webp 1024w" sizes="(max-width:560px) 60px, 90px" width="90" height="90" alt="Crop photo into triangle shape - free online tool" style={{ width: '85%', height: '85%', objectFit: 'contain' }} />
              </a>
              <a href="/shapes/star/" className="bento-card-mini" onClick={(e) => nav(e, '/shapes/star/')} aria-label="Star shape cutout">
                <img src="/star-small.webp" srcSet="/star-small.webp 300w, /star-480w.webp 480w, /star.webp 1024w" sizes="(max-width:560px) 60px, 90px" width="90" height="90" alt="Crop photo into star shape - free online tool" style={{ width: '85%', height: '85%', objectFit: 'contain' }} />
              </a>
              <a href="/shapes/hexagon/" className="bento-card-mini" onClick={(e) => nav(e, '/shapes/hexagon/')} aria-label="Hexagon shape cutout">
                <img src="/hexagon-small.webp" srcSet="/hexagon-small.webp 300w, /hexagon-480w.webp 480w, /hexagon.webp 1024w" sizes="(max-width:560px) 60px, 90px" width="90" height="90" alt="Crop photo into hexagon shape - free online tool" style={{ width: '85%', height: '85%', objectFit: 'contain' }} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR SHAPES */}
      <section className="page-section" style={{ paddingTop: 0, paddingBottom: 24 }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <div className="eyebrow" style={{ marginBottom: 8 }}>Popular Shapes</div>
            <h2 className="display-md">Try a shape now — no signup needed</h2>
          </div>
          <div className="showcase-strip" style={{ maxWidth: 800, marginInline: 'auto' }}>
            {SHAPES.filter(s => s.popular).slice(0, 8).map((s) => (
              <a
                key={s.id}
                href="/editor/"
                className="showcase-item"
                onClick={(e) => { e.preventDefault(); sessionStorage.setItem('shape-editor-preset', s.id); go('/editor/'); }}
                aria-label={`${s.name} shape`}
              >
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  <path d={s.path} fill="var(--color-accent)" />
                </svg>
                <span className="showcase-label">{s.name}</span>
              </a>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 24 }}>
            <a href="/editor/" className="btn btn-primary" onClick={(e) => nav(e, '/editor/')}>
              Open Shape Editor for more shapes <ArrowRightIcon size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* SEO INTRO */}
      <section className="page-section" style={{ paddingTop: 40, paddingBottom: 24 }}>
        <div className="container" style={{ maxWidth: 800, marginInline: 'auto' }}>
          <h2 className="display-md" style={{ marginBottom: 16, textAlign: 'center' }}>Free Online Image Shape Editor: Crop Photos into Any Shape</h2>
          <p className="text-muted" style={{ fontSize: 16, lineHeight: 1.7, textAlign: 'center', marginBottom: 16 }}>
            Need a <strong>photo shape editor</strong> to change image shape free for your profile pic, product shots, or art projects?
            Use this <a href="/tools/cut-out-shape-from-image/" onClick={(e) => nav(e, '/tools/cut-out-shape-from-image/')}>shape cutout tool</a> to crop a photo into a circle, heart, star, or any silhouette cleanly.
            This browser-based image shape editor processes everything locally so your images never leave your device.
          </p>
          <p className="text-muted" style={{ fontSize: 16, lineHeight: 1.7, textAlign: 'center', marginBottom: 16 }}>
            Pick from 45+ ready-made shapes or use your own SVG mask.
            Ideal for profile pictures, presentation decks (<a href="/blog/crop-photo-into-shape-word-powerpoint-google-slides/" onClick={(e) => nav(e, '/blog/crop-photo-into-shape-word-powerpoint-google-slides/')}>Word, PowerPoint &amp; Google Slides</a>), e-commerce product photos, and creative projects.
          </p>
          <p className="text-muted" style={{ fontSize: 16, lineHeight: 1.7, textAlign: 'center' }}>
            Save your final images as PNG, WebP, JPEG, or SVG with transparent backgrounds.{' '}
            <a href="/tools/make-logo-circle/" onClick={(e) => nav(e, '/tools/make-logo-circle/')}>Need a circle logo maker?</a>{' '}
            Browse popular shapes:{' '}
            <a href="/shapes/square/" onClick={(e) => nav(e, '/shapes/square/')}>square crop</a>,{' '}
            <a href="/shapes/heart/" onClick={(e) => nav(e, '/shapes/heart/')}>heart shape</a>,{' '}
            <a href="/shapes/star/" onClick={(e) => nav(e, '/shapes/star/')}>star cutout</a>.
            Read our <a href="/shapes/circle/" onClick={(e) => nav(e, '/shapes/circle/')}>circle crop guide</a>,{' '}
            <a href="/blog/image-shape-changer/" onClick={(e) => nav(e, '/blog/image-shape-changer/')}>shape changer tutorial</a>, and{' '}
            <a href="/blog/free-image-shape-editor/" onClick={(e) => nav(e, '/blog/free-image-shape-editor/')}>editor comparison</a>.
          </p>
        </div>
      </section>

      {/* QUICK TOOLS */}
      <section className="page-section" style={{ paddingTop: 56, paddingBottom: 56 }}>
        <div className="container">
          <div style={{ marginBottom: 32, textAlign: 'center', maxWidth: 640, marginInline: 'auto' }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Quick Tools</div>
            <h2 className="display-md">Free browser-based image utilities.</h2>
            <p className="text-muted" style={{ fontSize: 16, marginTop: 8 }}>
              One-click utilities that run entirely in your browser. Signup not required.
            </p>
          </div>
          <div className="feature-grid">
            {QUICK_TOOLS.map((t) => (
              <a
                key={t.title}
                href={t.route}
                className="feature-card"
                onClick={(e) => nav(e, t.route)}
                style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
              >
                <div className="icon">{t.icon}</div>
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="page-section" style={{ background: 'var(--color-bg-elevated)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <div style={{ marginBottom: 48, textAlign: 'center', maxWidth: 640, marginInline: 'auto' }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Why This Tool</div>
            <h2 className="display-md">Browser-based image shape editing.</h2>
          </div>

          {isMobile ? (
            <div style={{ overflow: 'hidden' }}>
              <div className="feature-carousel-track" ref={trackRef}
                onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}
                onMouseDown={handleTouchStart} onMouseUp={handleTouchEnd}
              >
                <FeatureCard {...FEATURE_CARDS[realTotal - 1]} />
                {FEATURE_CARDS.map((c, i) => <FeatureCard key={i} {...c} />)}
                <FeatureCard {...FEATURE_CARDS[0]} />
              </div>
            </div>
          ) : (
            <div className="feature-grid">
              {FEATURE_CARDS.map((c, i) => <FeatureCard key={i} {...c} />)}
            </div>
          )}
        </div>
      </section>

      {/* HOW-TO */}
      <section className="page-section" style={{ borderTop: '1px solid var(--color-border)' }}>
        <div className="container" style={{ maxWidth: 720 }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>How It Works</div>
            <h2 className="display-md" style={{ marginBottom: 12 }}>How to Crop a Picture into a Circle Free</h2>
            <p className="text-muted" style={{ fontSize: 17 }}>
              Turn any photo into a circle cropped image in three steps. No software download required.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div className="howto-card">
              <div className="howto-num">1</div>
              <div>
                <h3>Upload Your Photo</h3>
                <p>
                  Click "Open Shape Editor" and select the picture you want to shape. Works with JPG, PNG, and WebP files. You can load up to 5 images at once. <a href="/learn/">Need help? See the guide &rarr;</a>
                </p>
              </div>
            </div>
            <div className="howto-card">
              <div className="howto-num">2</div>
              <div>
                <h3>Choose Your Shape</h3>
                <p>
                  Select a circle image mask, heart, star, or any of 45+ shapes. Apply filter presets and effects to customize the look.
                </p>
              </div>
            </div>
            <div className="howto-card">
              <div className="howto-num">3</div>
              <div>
                <h3>Download Your Cropped Image</h3>
                <p>
                  Adjust positioning and add effects. Export your photo as a transparent PNG, WebP, JPEG, or SVG. All processing happens in your browser.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="page-section" style={{ borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Use Cases</div>
            <h2 className="display-md" style={{ marginBottom: 12 }}>Shape Your Photos for Any Platform</h2>
            <p className="text-muted" style={{ fontSize: 17 }}>
              Each social network uses its own avatar and banner dimensions. Crop images into shapes at the right size for each platform.
            </p>
          </div>
          <div className="table-wrap">
            <table className="platform-table">
              <thead>
                <tr>
                  <th>Platform</th>
                  <th>Recommended Sizes</th>
                  <th>Use</th>
                </tr>
              </thead>
              <tbody>
                {([{ platform: 'Instagram', sizes: 'Profile: 320×320, Post: 1080×1080', use: 'Profile Picture' },
                  { platform: 'LinkedIn', sizes: 'Profile: 400×400, Banner: 1584×396', use: 'Profile Photo' },
                  { platform: 'Twitter / X', sizes: 'Profile: 400×400, Header: 1500×500', use: 'Avatar' },
                  { platform: 'Facebook', sizes: 'Profile: 180×180, Cover: 820×312', use: 'Profile Photo' },
                  { platform: 'Discord', sizes: 'Avatar: 128×128, Server: 512×512', use: 'Avatar' },
                  { platform: 'TikTok', sizes: 'Profile: 200×200, Video: 1080×1920', use: 'Profile Video' },
                  { platform: 'YouTube', sizes: 'Profile: 800×800, Banner: 2560×1440', use: 'Channel Icon' },
                  { platform: 'WhatsApp', sizes: 'Profile: 500×500', use: 'Profile Photo' },
                  { platform: 'Etsy', sizes: 'Listing: 3000×3000, Icon: 500×500', use: 'Product Icon' },
                  { platform: 'Cricut / Vinyl', sizes: 'Any size — export PNG with transparency', use: 'Cut File' },
                ]).map(u => (
                  <tr key={u.platform}>
                    <td data-label="Platform">{u.platform}</td>
                    <td data-label="Recommended Sizes">{u.sizes}</td>
                    <td data-label="Use">{u.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="page-section" style={{ background: 'var(--color-bg-elevated)', borderTop: '1px solid var(--color-border)' }}>
        <div className="container-narrow">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>FAQ</div>
            <h2 className="display-md" style={{ marginBottom: 12 }}>Common Questions</h2>
            <p className="text-muted" style={{ fontSize: 17 }}>Answers to the most common questions about this tool.</p>
          </div>
          <div className="faq-list" style={{ maxWidth: 640, marginInline: 'auto' }}>
            {[
              { q: 'How can I turn a picture into a circle without downloading software?', a: <>Our free online tool lets you fit any photo into a <a href="/shapes/circle/">circle image mask</a> directly in your browser. Perfect for social media profile pictures (Instagram, LinkedIn, Discord), round logos, or product thumbnails. Upload, select the circle shape, and download your circle cropped image as a transparent PNG. Software download and signup are not required.</> },
              { q: 'Can I cut out a shape from an image for free?', a: <>Yes. Check our <a href="/learn/export-quality/">export and shape masking guide</a> to cut out images completely free. Use cases include creating stickers for messaging apps, designing icons for websites, making Cricut/vinyl cut files, or framing product photos for e-commerce. Choose from 45+ preset shapes.</> },
              { q: 'What formats can I export my shape image to?', a: 'You can export your shape image as PNG (lossless with transparency, ideal for stickers, logos, and profile pictures), WebP (best compression for web assets), JPEG (smallest file for social media posts), or SVG (vector mask for design tools). Set custom dimensions up to 4000 px for sharp results.' },
              { q: 'Does this work on mobile?', a: <>Yes, the editor is fully responsive on phones and tablets. Follow our <a href="/blog/crop-photo-into-shape-iphone-android/">iPhone and Android guide</a> to upload from your camera roll, crop a pic in circle for your social media avatar, and share directly from your device. Works in Chrome, Safari, Firefox, and Edge on any screen size.</> },
              { q: 'Is my data safe when I upload images?', a: 'Your images never leave your device. All processing happens in your browser using the HTML5 Canvas API. Files are not uploaded to any server, copies are not stored, and third parties do not access your photos. Your privacy is guaranteed by the architecture of the tool itself.' },
              { q: 'Can I use the exported images for commercial projects?', a: <>Yes. You own your images and can use them for any purpose: personal projects, social media content, <a href="/tools/etsy-listing-image-size/">e-commerce product photos</a>, print materials, or commercial branding. Watermarks and attribution are not required.</> },
            ].map((faq, i) => (
              <div key={i} className={`faq-item ${openFaq === i ? 'open' : ''}`}>
                <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i}>
                  <span style={{ flex: 1 }}>{faq.q}</span>
                  <PlusIcon size={18} className="faq-icon" />
                </button>
                <div className="faq-a">{faq.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ToastHost variant="corner" />
    </main>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="feature-card">
      <div className="icon">{icon}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}
