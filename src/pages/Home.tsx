import { useState, useEffect, useRef, useCallback } from 'react';
import { SHAPES } from '../shapes';
import { useMediaQuery } from '../hooks';
import { ArrowRightIcon, ShapesIcon, LockIcon, BoltIcon, LayersIcon, SparklesIcon, DownloadIcon, PlusIcon, CompressIcon, ResizeIcon } from '../Icons';

interface Props { onNavigate: (r: string) => void; }

const QUICK_TOOLS = [
  { icon: <CompressIcon size={22} />, title: 'Compress Image', desc: 'Shrink JPEG, WebP & PNG file size with a live quality preview.', route: '/tools/compress' },
  { icon: <ResizeIcon size={22} />, title: 'Resize Image', desc: 'Resize by exact pixels or a preset aspect ratio — no uploads.', route: '/tools/resize' },
];

const FEATURE_CARDS = [
  { icon: <ShapesIcon size={22} />, title: '50+ Premium Shapes', desc: 'Circles, polygons, stars, organic shapes, symbols, and filter presets for endless creative possibilities.' },
  { icon: <LockIcon size={22} />, title: '100% Private', desc: 'Every pixel is processed in your browser. No servers, no uploads, no tracking — ever.' },
  { icon: <BoltIcon size={22} />, title: 'Real-time Editing', desc: 'Adjust shape, scale, rotation, position, effects — see every change instantly on a high-DPI canvas.' },
  { icon: <LayersIcon size={22} />, title: 'Multi-image Workflow', desc: 'Load up to 5 images. Each remembers its own shape, effects, and adjustments independently.' },
  { icon: <SparklesIcon size={22} />, title: 'Effects & Backgrounds', desc: 'Borders, glows, drop shadows, gradients, solid colors, or transparent — full creative control.' },
  { icon: <DownloadIcon size={22} />, title: 'Export Anywhere', desc: 'Export PNG, WebP, JPEG, SVG individually — or batch all images into a ZIP archive.' },
];

export function HomePage({ onNavigate }: Props) {
  const isMobile = useMediaQuery('(max-width: 560px)');
  const featured = SHAPES.filter(s => s.popular).slice(0, 6);
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const carouselIdx = useRef(0);
  const realTotal = FEATURE_CARDS.length;

  const getCardStep = useCallback(() => {
    const track = trackRef.current;
    if (!track || !track.children.length) return 300;
    return (track.children[0] as HTMLElement).offsetWidth + 16;
  }, []);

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
    if (next >= realTotal) {
      goToCard(next, true);
      setTimeout(() => goToCard(0, false), 320);
    } else {
      goToCard(next, true);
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
      nextCard();
    }
  }, [nextCard, stopAutoPlay]);

  // Initialize carousel position on mount / mobile switch
  useEffect(() => {
    if (!isMobile) return;
    goToCard(0, false);
  }, [isMobile, goToCard]);

  // BreadcrumbList schema
  useEffect(() => {
    const existing = document.getElementById('home-breadcrumb-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'home-breadcrumb-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Editor", "item": "https://changeimageshape.com/editor" },
        ]
      });
      document.head.appendChild(script);
    }
  }, []);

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
            "text": "Select a circle image mask, heart, star, or any of 50+ shapes. Apply filter presets and effects for a unique look."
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
          { "@type": "Question", "name": "How can I turn a picture into a circle without downloading software?", "acceptedAnswer": { "@type": "Answer", "text": "Our free online tool lets you fit any photo into a circle image mask directly in your browser. Perfect for social media profile pictures, round logos, or product thumbnails. Upload, select the circle shape, and download your circle cropped image as a transparent PNG. No software or signup needed." } },
          { "@type": "Question", "name": "Can I cut out a shape from an image for free?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. You can cut out shape from image completely free with no watermarks, no limits, and no hidden fees. Use cases include creating stickers, icons, Cricut vinyl cut files, or product photos for e-commerce. Choose from 50+ preset shapes." } },
          { "@type": "Question", "name": "What formats can I export my shape image to?", "acceptedAnswer": { "@type": "Answer", "text": "You can export your shape image as PNG (lossless with transparency), WebP (best compression), JPEG (smallest file), or SVG (vector mask). Set custom dimensions up to 4000 px for crisp retina-quality results." } },
          { "@type": "Question", "name": "Does this work on mobile?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, the editor is fully responsive on phones and tablets. Upload from your camera roll, crop a pic in circle, and share directly. Works in Chrome, Safari, Firefox, and Edge on any screen size." } },
          { "@type": "Question", "name": "Is my data safe when I upload images?", "acceptedAnswer": { "@type": "Answer", "text": "Your images never leave your device. All processing happens in your browser using the HTML5 Canvas API. No files are uploaded to any server, no copies are stored, and no third party ever sees your photos." } },
          { "@type": "Question", "name": "Can I use the exported images for commercial projects?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. You own your images and can use them for any purpose including personal projects, social media content, e-commerce product photos, print materials, or commercial branding. No watermarks, no attribution required, no usage limits." } },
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
              <span>100% Client-side · No signup needed</span>
            </div>
            <h1 className="hero-title">
              Change Image Shape Online Free — Crop Into <span className="accent">Circles, Hearts & More</span>
            </h1>
            <p className="hero-sub">
The easiest way to change shape online free — a powerful image shape cutter and photo shape app
that crops your photo into a circle, heart, star, or any custom mask — right in your browser.
Change the shape of picture or image in seconds. No signups, 100% private.
            </p>
            <div className="hero-cta">
              <a href="/editor" className="btn btn-primary" onClick={(e) => nav(e, '/editor')}>
                Open Shape Editor
                <ArrowRightIcon size={16} />
              </a>
              <a href="/tools" className="btn btn-secondary" onClick={(e) => nav(e, '/tools')}>
                Other Tools
              </a>
            </div>
            <div className="hero-meta">
              <div className="hero-meta-item">
                <div className="label">Shapes</div>
                <div className="value">50+</div>
              </div>
              <div className="hero-meta-item">
                <div className="label">Formats</div>
                <div className="value">PNG · WebP · JPEG · SVG</div>
              </div>
              <div className="hero-meta-item">
                <div className="label">Images at once</div>
                <div className="value">Up to 5</div>
              </div>
            </div>

          </div>

          <div className="hero-visual">
            {featured.map((s, i) => (
              <a
                key={s.id}
                href={`/shapes/${s.id}`}
                className={`hero-tile ${i === 0 ? 'featured' : ''}`}
                onClick={(e) => nav(e, `/shapes/${s.id}`)}
                aria-label={`${s.name} shape`}
              >
                <img src={`/${['circle','square','rounded-square','heart','star','hexagon'][i]}.webp`} srcSet={`/${['circle','square','rounded-square','heart','star','hexagon'][i]}-small.webp 300w, /${['circle','square','rounded-square','heart','star','hexagon'][i]}.webp 2048w`} sizes="(max-width:560px) 80px, 140px" alt={`Crop ${s.name} shape image - free online tool`} style={{ width:'70%', height:'70%', objectFit:'contain' }} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SEO INTRO */}
      <section className="page-section" style={{ paddingTop: 40, paddingBottom: 24 }}>
        <div className="container" style={{ maxWidth: 800, marginInline: 'auto' }}>
          <h2 className="display-md" style={{ marginBottom: 16, textAlign: 'center' }}>Free Online Image Shape Editor — Crop Photos into Any Shape</h2>
          <p className="text-muted" style={{ fontSize: 16, lineHeight: 1.7, textAlign: 'center', marginBottom: 16 }}>
            Need a <strong>photo shape editor</strong> to change image shape free for your profile pic, product shots, or art projects?
            Use our free <a href="/editor" onClick={(e) => nav(e, '/editor')}>image shape cutter</a> and <a href="/editor" onClick={(e) => nav(e, '/editor')}>photo shape app</a> to crop a photo into a circle, heart, star, or any pic shape you want.
            This browser <a href="/editor" onClick={(e) => nav(e, '/editor')}>image shape editor</a> and <a href="/editor" onClick={(e) => nav(e, '/editor')}>photo editor shape</a> tool is privacy-first — all processing happens locally, no app to install, no files to upload.
            Your images stay on your device.
          </p>
          <p className="text-muted" style={{ fontSize: 16, lineHeight: 1.7, textAlign: 'center', marginBottom: 16 }}>
            Want to <strong>change image shape online free</strong> for a profile picture, <strong>change shape of picture</strong> for social media,
            or <strong>change shape of image</strong> for a creative project?
            This <strong>shape change image</strong> tool runs entirely on your device — nothing is ever uploaded.
            Our <a href="/editor" onClick={(e) => nav(e, '/editor')}>image shaper</a> makes it easy. Pick from 50+ ready-made shapes or use your own SVG mask.
          </p>
          <p className="text-muted" style={{ fontSize: 16, lineHeight: 1.7, textAlign: 'center' }}>
            All work is done on your side, so your data stays private.
            Save your final images as PNG, WebP, or JPEG with clear backgrounds.
            <a href="/tools/make-logo-circle" onClick={(e) => nav(e, '/tools/make-logo-circle')}> Need a circle logo maker?</a>
            Or <a href="/editor" onClick={(e) => nav(e, '/editor')}>crop pictures into shapes online</a> in seconds.
            Browse popular shapes: <a href="/shapes/square" onClick={(e) => nav(e, '/shapes/square')}>square crop</a>, <a href="/shapes/heart" onClick={(e) => nav(e, '/shapes/heart')}>heart shape</a>, <a href="/shapes/star" onClick={(e) => nav(e, '/shapes/star')}>star cutout</a>.
            Read our <a href="/blog/crop-image-to-circle" onClick={(e) => nav(e, '/blog/crop-image-to-circle')}>circle crop guide</a>, <a href="/blog/image-shape-changer" onClick={(e) => nav(e, '/blog/image-shape-changer')}>shape changer tutorial</a>, or <a href="/blog/free-image-shape-editor" onClick={(e) => nav(e, '/blog/free-image-shape-editor')}>editor comparison</a>.
          </p>
        </div>
      </section>

      {/* QUICK TOOLS */}
      <section className="page-section" style={{ paddingTop: 56, paddingBottom: 56 }}>
        <div className="container">
          <div style={{ marginBottom: 32, textAlign: 'center', maxWidth: 640, marginInline: 'auto' }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Quick Tools</div>
            <h2 className="display-md">Fast, free, and 100% private.</h2>
            <p className="text-muted" style={{ fontSize: 16, marginTop: 8 }}>
              One-click utilities that run entirely in your browser — no uploads, no signup.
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
            <div className="eyebrow" style={{ marginBottom: 12 }}>Why Change Image Shape</div>
            <h2 className="display-md">Designed for clarity, built for speed.</h2>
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
              Turn any photo into a circle cropped image in three simple steps. No software to download.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div className="howto-card">
              <div className="howto-num">1</div>
              <div>
                <h3>Upload Your Photo</h3>
                <p>
                  Click "Open Shape Editor" and select the picture you want to shape. Works with JPG, PNG, and WebP — up to 5 images at once. <a href="/learn">Need help? See the guide →</a>
                </p>
              </div>
            </div>
            <div className="howto-card">
              <div className="howto-num">2</div>
              <div>
                <h3>Choose Your Shape</h3>
                <p>
                  Select a circle image mask, heart, star, or any of 50+ shapes. Apply filter presets and effects for a unique look.
                </p>
              </div>
            </div>
            <div className="howto-card">
              <div className="howto-num">3</div>
              <div>
                <h3>Download Your Circle Cropped Image</h3>
                <p>
                  Adjust positioning, add effects, and export your photo into circle as a transparent PNG, WebP, JPEG, or SVG. All done in your browser.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SHOWCASE */}
      <section className="page-section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: 12 }}>Shape Library</div>
              <h2 className="display-md"><span style={{ color: 'var(--color-accent)', fontStyle: 'italic', fontWeight: 400 }}>Shapes & Cutouts</span></h2>
            </div>
            <a href="/editor" className="btn btn-ghost" onClick={(e) => nav(e, '/editor')}>
              Explore all shapes <ArrowRightIcon size={14} />
            </a>
          </div>

          <div className="showcase-strip">
            {SHAPES.slice(0, isMobile ? 6 : 12).map((s) => (
              <a key={s.id} href={`/shapes/${s.id}`} className="showcase-item" onClick={(e) => nav(e, `/shapes/${s.id}`)}>
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  <path d={s.path} fill="var(--color-accent)" />
                </svg>
                <span className="showcase-label">{s.name}</span>
              </a>
            ))}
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
              Every social network has its own avatar and banner dimensions. Crop your images into perfect shapes at the right size.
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
                  { platform: 'Etsy', sizes: 'Listing: 3000×3000, Icon: 400×400', use: 'Product Icon' },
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
            <p className="text-muted" style={{ fontSize: 17 }}>Quick answers to the most common questions.</p>
          </div>
          <div className="faq-list" style={{ maxWidth: 640, marginInline: 'auto' }}>
            {[
              { q: 'How can I turn a picture into a circle without downloading software?', a: <>Our free online tool lets you fit any photo into a <a href="/blog/crop-image-to-circle">circle image mask</a> directly in your browser. Perfect for social media profile pictures (Instagram, LinkedIn, Discord), round logos, or product thumbnails. Upload, select the circle shape, and download your <a href="/blog/crop-image-to-circle">circle cropped image</a> as a transparent PNG. No software or signup needed. <a href="/learn">View the full tutorial →</a></> },
              { q: 'Can I cut out a shape from an image for free?', a: <>Yes. You can <a href="/learn">cut out shape from image</a> completely free with no watermarks, no limits, and no hidden fees. Use cases include creating stickers for messaging apps, designing icons for websites, making Cricut/vinyl cut files, or framing product photos for e-commerce. Choose from 50+ preset shapes.</> },
              { q: 'What formats can I export my shape image to?', a: 'You can export your shape image as PNG (lossless with transparency — ideal for stickers, logos, and profile pictures), WebP (best compression for web assets), JPEG (smallest file for social media posts), or SVG (vector mask for design tools). Set custom dimensions up to 4000 px for crisp retina-quality results.' },
              { q: 'Does this work on mobile?', a: <>Yes, the editor is fully responsive on phones and tablets. Upload from your camera roll, <a href="/blog/crop-image-to-circle">crop a pic in circle</a> for your social media avatar, and share directly — all from your device. Works in Chrome, Safari, Firefox, and Edge on any screen size.</> },
              { q: 'Is my data safe when I upload images?', a: 'Your images never leave your device. All processing happens in your browser using the HTML5 Canvas API. No files are uploaded to any server, no copies are stored, and no third party ever sees your photos. Your privacy is guaranteed by the architecture of the tool itself.' },
              { q: 'Can I use the exported images for commercial projects?', a: <>Yes. You own your images and can use them for any purpose — personal projects, social media content, <a href="/learn">e-commerce product photos</a>, print materials, or commercial branding. There are no watermarks, no attribution requirements, and no usage limits.</> },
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

      {/* CTA + TOOLS */}
      <section className="page-section" style={{ borderTop: '1px solid var(--color-border)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 860 }}>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Free Tools · No Account Needed</div>
          <h2 className="display-lg" style={{ marginBottom: 12 }}>
            Everything you need to edit images for free
          </h2>
          <p className="text-muted" style={{ fontSize: 18, marginBottom: 40, lineHeight: 1.6 }}>
            Shape, compress, and resize — all in your browser. 100% private.
          </p>

          <div className="feature-grid" style={{ maxWidth: 860, marginInline: 'auto', marginBottom: 32 }}>
            {[
              {
                icon: <ShapesIcon size={22} />,
                title: 'Shape Editor',
                desc: 'Crop into circle, heart, star & 50+ shapes. Add effects, borders, and export as PNG, WebP, SVG.',
                route: '/editor',
                label: 'Open Editor',
                primary: true,
              },
              {
                icon: <CompressIcon size={22} />,
                title: 'Compress Image',
                desc: 'Shrink JPEG, WebP & PNG file size with a live quality preview. Fast, private, free.',
                route: '/tools/compress',
                label: 'Open Tool',
                primary: false,
              },
              {
                icon: <ResizeIcon size={22} />,
                title: 'Resize Image',
                desc: 'Resize photos by exact pixel dimensions or preset aspect ratios — no uploads.',
                route: '/tools/resize',
                label: 'Open Tool',
                primary: false,
              },
            ].map((t) => (
              <a
                key={t.title}
                href={t.route}
                className="feature-card"
                onClick={(e) => nav(e, t.route)}
                style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}
              >
                <div className="icon" style={t.primary ? { background: 'var(--color-accent)', color: '#fff' } : {}}>{t.icon}</div>
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 'auto', paddingTop: 12, fontSize: 13, fontWeight: 600, color: 'var(--color-accent)' }}>
                  {t.label} <ArrowRightIcon size={14} />
                </span>
              </a>
            ))}
          </div>

          <p className="text-muted" style={{ fontSize: 13 }}>
            No account needed · 100% private · Works in your browser
          </p>
        </div>
      </section>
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
