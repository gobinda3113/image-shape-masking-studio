import { useState, useEffect, useCallback, useRef } from 'react';
import { CloseIcon } from '../Icons';

interface TutorialStep {
  heading: string;
  text: string;
}

export interface Tutorial {
  num: string;
  title: string;
  desc: string;
  time: string;
  level: string;
  content: TutorialStep[];
  tip?: string;
}

const TUTORIALS: Tutorial[] = [
  {
    num: '01', title: 'Getting Started', desc: 'Upload your first image and apply a shape mask in under 60 seconds. Learn the core workflow.', time: '2 min read', level: 'Beginner',
    content: [
      { heading: 'Upload an image', text: 'Click the Upload button or drag-and-drop a JPG, PNG, or WebP file onto the canvas. The editor accepts up to 5 images at 25 MB each.' },
      { heading: 'Choose a shape', text: 'Open the Shapes panel and browse 50+ presets. Click any shape to apply it as a mask — the shape clips your image instantly.' },
      { heading: 'Position your image', text: 'Drag inside the canvas to reposition your image within the mask. Use the Position controls for pixel-accurate placement.' },
      { heading: 'Export', text: 'Click Export, choose PNG (default), and download your masked image. Your first export is one click away.' },
    ],
    tip: 'Try the Heart shape for social profile pictures — it works well with centered portraits. Need to convert image to shape? The library handles it in one click.',
  },
  {
    num: '02', title: 'Mastering the Shape Library', desc: 'Browse 50+ presets across 6 categories. Find the perfect cutout shape for any project.', time: '3 min read', level: 'Beginner',
    content: [
      { heading: 'Shape categories', text: 'The library is organized into Popular, Basic, Geometric, Stars, Symbols, and Organic. Each category groups related shapes for quick browsing.' },
      { heading: 'Popular shapes', text: 'Circle, Square, Heart, Star, Hexagon, Triangle, and Squircle — the most-used shapes are always visible first.' },
      { heading: 'Geometric polygons', text: 'Pentagon, Hexagon, Heptagon, Octagon, Nonagon, Decagon, Dodecagon, plus Diamond, Parallelogram, Trapezoid, Kite, Chevron, and Rhombus for precise geometric masking.' },
      { heading: 'Stars & symbols', text: '4 through 16-point stars, Plus, Cross, Arrow, Shield, and Ring for icon-like cutouts.' },
      { heading: 'Organic & blobs', text: 'Cloud, Droplet, Bean, Leaf, Speech Bubble, and the Random Blob generator — algorithmically generated organic shapes with a deterministic seed.' },
    ],
    tip: 'The Random Blob generator creates unique shapes every time. Great for modern, organic frame designs.',
  },
  {
    num: '03', title: 'Adjustments & Fine-Tuning', desc: 'Scale, rotate, position, brightness, contrast, saturation — every dial you need explained.', time: '4 min read', level: 'Beginner',
    content: [
      { heading: 'Scale', text: 'The Scale slider ranges from 10% to 300%. Drag right to zoom in on a detail, left to show the full image within the shape.' },
      { heading: 'Rotation', text: 'Rotate from -180° to 180° in 1° increments. Useful for straightening horizon lines or creating dynamic angled compositions.' },
      { heading: 'Position (X/Y)', text: 'Use the X and Y offset sliders to shift the image horizontally and vertically. Fine-tune the framing inside your shape mask.' },
      { heading: 'Brightness & Contrast', text: 'Brightness adjusts the overall lightness (0–200%, 100 is neutral). Contrast controls the difference between light and dark areas.' },
      { heading: 'Saturation', text: 'Saturation controls color intensity. Push it up for vibrant looks or reduce to 0 for a grayscale effect.' },
    ],
    tip: 'Hold Shift while adjusting sliders for finer control. Use Reset to quickly revert all adjustments.',
  },
  {
    num: '04', title: 'Effects: Borders, Glows, Shadows', desc: 'Add depth and emphasis with layered effects. Combine borders with drop shadows for impact.', time: '5 min read', level: 'Intermediate',
    content: [
      { heading: 'Border', text: 'Toggle the border on, then adjust width (1—30px) and pick a color. A thin white border works well on dark images; dark borders pop on light backgrounds.' },
      { heading: 'Drop Shadow', text: 'Enable shadow to add depth. Control blur (0—80px), offset X/Y for the light direction, and choose a shadow color. Soft black shadows at 30° offset look most natural.' },
      { heading: 'Glow', text: 'The glow effect renders as dual shadow layers for a soft neon-like halo. Adjust size (0—80px) and color. Use bright accent colors like cyan or orange for maximum impact.' },
    ],
    tip: 'Combine a thin border with a subtle drop shadow for a polished social media profile picture look.',
  },
  {
    num: '05', title: 'Backgrounds: Solid, Gradient, Transparent', desc: 'Make your masked image pop with the right background. Mix gradients for hero images.', time: '3 min read', level: 'Intermediate',
    content: [
      { heading: 'Transparent background', text: 'Select "Transparent" to preserve the alpha channel. Export as PNG, WebP, or SVG — JPEG does not support transparency. Ideal for logos and stickers.' },
      { heading: 'Solid color', text: 'Pick a single color fill from the color picker. Solid backgrounds produce the smallest file sizes and work universally across all export formats.' },
      { heading: 'Linear gradient', text: 'Choose two color stops and an angle (0—360°). Gradients add visual depth behind your masked image. Try a warm sunset gradient (orange to pink) for hero images.' },
    ],
    tip: 'Gradients with complementary colors (blue→purple, orange→yellow) create the most visually pleasing backgrounds.',
  },
  {
    num: '06', title: 'Creative Filters', desc: 'Apply one-tap filter presets — B&W, Sepia, Vintage, Cool, Warm — to style your masked image instantly.', time: '3 min read', level: 'Beginner',
    content: [
      { heading: 'Opening filters', text: 'In the Adjust panel, scroll to the "Filter presets" section. Six presets are available: Original, B&W, Sepia, Vintage, Cool, and Warm.' },
      { heading: 'How presets work', text: 'Each preset applies a combination of CSS filters (grayscale, sepia, contrast, brightness, saturation) to transform the look of your image in one click. The preset runs on top of your manual adjustments.' },
      { heading: 'Stacking with adjustments', text: 'Filter presets combine with your Scale, Brightness, Contrast, and Saturation sliders. Adjust the image first, then pick a preset to finish the look — or vice versa.' },
      { heading: 'Resetting', text: 'Click "Original" in the filter presets to remove all filter effects. Your manual slider adjustments (brightness, contrast, etc.) are preserved separately.' },
    ],
    tip: 'Vintage and Warm presets work well with portrait photos. B&W is great for high-contrast architectural shots.',
  },
  {
    num: '07', title: 'Multi-Image Workflow', desc: 'Edit up to 5 images simultaneously. Each retains its own state — switch and compare instantly.', time: '3 min read', level: 'Intermediate',
    content: [
      { heading: 'Adding images', text: 'Upload up to 5 images. Each image loads into its own slot with an independent thumbstrip below the canvas.' },
      { heading: 'Switching between images', text: 'Click any thumbnail in the strip to switch editing focus. The canvas updates to show that image with its unique shape, adjustments, and effects.' },
      { heading: 'Independent state', text: 'Every image remembers its shape selection, scale, rotation, position, effects, and background. Switch back and forth without losing progress.' },
      { heading: 'Removing images', text: 'Click the X on a thumbnail to remove that image from the session. The remaining images are unaffected.' },
    ],
    tip: 'Use the multi-image workflow to create a consistent look across a set of product photos — apply the same shape and effects to each.',
  },
  {
    num: '08', title: 'Export & Quality Control', desc: 'PNG, WebP, JPEG, SVG — choose the right format. Use the preview to estimate file size.', time: '4 min read', level: 'Beginner',
    content: [
      { heading: 'PNG export', text: 'Lossless format with full transparency support. Best for logos, stickers, and images where quality is critical. Largest file size.' },
      { heading: 'WebP export', text: 'Best compression-to-quality ratio. Supports transparency. Use for web assets where you want smaller files than PNG without quality loss.' },
      { heading: 'JPEG export', text: 'Smallest file size, but no transparency. Quality slider (0—100) lets you trade size for quality. Best for social media posts.' },
      { heading: 'SVG export', text: 'Exports as a vector container with the raster image embedded as a base64 PNG inside an SVG mask. Useful for design tools that accept SVG.' },
      { heading: 'Custom dimensions', text: 'Set custom Width and Height (100—4000 px) in the Resize section. Presets include IG 1:1 (1080×1080), Tw 16:9 (1200×675), Pin 2:3 (1000×1500), and HD (1920×1080).' },
    ],
    tip: 'For social media, use JPEG at 80% quality — good visual quality with small file size. For stickers and branding, always use PNG.',
  },
  {
    num: '09', title: 'Batch Export with ZIP', desc: 'Export all 5 images at once into a single ZIP archive. Great for asset packs.', time: '2 min read', level: 'Intermediate',
    content: [
      { heading: 'Batch export', text: 'In the Export panel, click "Export All as ZIP". All loaded images are processed with their current settings and bundled together.' },
      { heading: 'Format selection', text: 'Choose a format (PNG, WebP, JPEG) for the batch export. Every image in the ZIP uses the same format and quality settings.' },
      { heading: 'Resolution control', text: 'Set custom Width and Height before batch export. All images export at the chosen dimensions for consistent asset sizing.' },
    ],
    tip: 'Use batch ZIP export when creating social media asset packs or sticker sets — all files come out at the same resolution and format.',
  },
];

const STEPS_BY_TUTORIAL: Record<string, { name: string; text: string }[]> = {
  '01': [
    { name: 'Upload an image', text: 'Upload a JPG, PNG, or WebP file onto the canvas.' },
    { name: 'Choose a shape', text: 'Select from 50+ preset shapes to apply as a mask.' },
    { name: 'Position the image', text: 'Drag to reposition within the shape mask.' },
    { name: 'Export', text: 'Download as PNG, WebP, JPEG, or SVG.' },
  ],
  '02': [
    { name: 'Browse categories', text: 'Explore 6 categories: Popular, Basic, Geometric, Stars, Symbols, Organic.' },
    { name: 'Select a shape', text: 'Click any shape to preview it on your image.' },
    { name: 'Use random blob', text: 'Generate unique organic shapes with the Random Blob generator.' },
  ],
  '03': [
    { name: 'Adjust scale', text: 'Use the Scale slider from 10% to 300%.' },
    { name: 'Rotate the image', text: 'Rotate from -180° to 180°.' },
    { name: 'Fine-tune position', text: 'Use X/Y offset sliders for precise framing.' },
    { name: 'Tweak brightness, contrast, saturation', text: 'Adjust image appearance with smooth sliders.' },
  ],
  '04': [
    { name: 'Add a border', text: 'Toggle border with configurable width and color.' },
    { name: 'Apply drop shadow', text: 'Control blur radius, offset, and shadow color.' },
    { name: 'Add glow effect', text: 'Dual-layer soft neon halo with adjustable size and color.' },
  ],
  '05': [
    { name: 'Choose transparent background', text: 'Preserve alpha channel for PNG, WebP, and SVG exports.' },
    { name: 'Pick a solid color', text: 'Single color fill behind your masked image.' },
    { name: 'Create a gradient', text: 'Two color stops with adjustable angle (0—360°).' },
  ],
  '06': [
    { name: 'Open filter presets', text: 'Find the Filter presets section in the Adjust panel.' },
    { name: 'Choose a preset', text: 'Click B&W, Sepia, Vintage, Cool, or Warm to apply instantly.' },
    { name: 'Combine with adjustments', text: 'Filter presets stack on top of your manual slider settings.' },
  ],
  '07': [
    { name: 'Upload multiple images', text: 'Add up to 5 images simultaneously.' },
    { name: 'Switch between them', text: 'Click thumbnails to change editing focus.' },
    { name: 'Independent state per image', text: 'Each image retains its own shape, adjustments, and effects.' },
    { name: 'Export all', text: 'Export every image individually or as a ZIP bundle.' },
  ],
  '08': [
    { name: 'Choose PNG', text: 'Lossless format with transparency — best quality.' },
    { name: 'Choose WebP', text: 'Best compression-to-quality ratio with transparency.' },
    { name: 'Choose JPEG', text: 'Smallest file size — quality slider from 0 to 100.' },
    { name: 'Set resolution', text: 'Custom width and height (100—4000 px) for high-resolution output.' },
  ],
  '09': [
    { name: 'Open batch export', text: 'Click "Export All as ZIP" in the Export panel.' },
    { name: 'Choose format', text: 'Select PNG, WebP, or JPEG for the entire batch.' },
    { name: 'Set resolution', text: 'Choose the output resolution for consistent sizing.' },
    { name: 'Download ZIP', text: 'Receive a single archive with all images.' },
  ],
};

const TUTORIAL_SLUGS: Record<string, Tutorial> = {
  'getting-started': TUTORIALS[0],
  'mastering-shapes': TUTORIALS[1],
  'adjustments-fine-tuning': TUTORIALS[2],
  'effects-borders-glows-shadows': TUTORIALS[3],
  'backgrounds-solid-gradient-transparent': TUTORIALS[4],
  'creative-filters': TUTORIALS[5],
  'multi-image-workflow': TUTORIALS[6],
  'export-quality': TUTORIALS[7],
  'batch-export-zip': TUTORIALS[8],
};

export function getTutorialBySlug(slug: string): Tutorial | undefined {
  return TUTORIAL_SLUGS[slug];
}

export function TutorialContent({ tutorial }: { tutorial: Tutorial }) {
  return (
    <div className="blog-content">
      {tutorial.content.map((step, i) => (
        <div key={i}>
          <h4>{step.heading}</h4>
          <p>{step.text}</p>
        </div>
      ))}
      {tutorial.tip && (
        <div className="tip">{tutorial.tip}</div>
      )}
    </div>
  );
}

export function LearnPage() {
  const [activeTutorial, setActiveTutorial] = useState<Tutorial | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const open = useCallback((t: Tutorial) => {
    setActiveTutorial(t);
  }, []);

  const close = useCallback(() => {
    setActiveTutorial(null);
  }, []);

  useEffect(() => {
    if (activeTutorial) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = `${scrollbarWidth}px`;
      document.documentElement.style.overflow = 'hidden';
      const handleKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') close();
      };
      document.addEventListener('keydown', handleKey);
      return () => {
        document.removeEventListener('keydown', handleKey);
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
        document.documentElement.style.overflow = '';
      };
    }
  }, [activeTutorial, close]);

  useEffect(() => {
    const existing = document.getElementById('howto-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'howto-schema';
      script.type = 'application/ld+json';
      const schemas = TUTORIALS.map(t => ({
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": t.title,
        "description": t.desc,
        "tool": { "@type": "HowToTool", "name": "Change Image Shape" },
        "step": (STEPS_BY_TUTORIAL[t.num] || []).map((s, i) => ({
          "@type": "HowToStep", "position": i + 1, "name": s.name, "text": s.text,
        })),
      }));
      script.textContent = JSON.stringify(schemas);
      document.head.appendChild(script);
    }
  }, []);

  return (
    <main>
      <section className="page-section">
        <div className="container">
          <div style={{ maxWidth: 720, marginBottom: 48 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Learn</div>
            <h1 className="display-lg" style={{ marginBottom: 16 }}>Tutorials & guides.</h1>
            <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6 }}>
              Short, focused lessons to help you go from upload to export. No fluff.
            </p>
          </div>

          <div className="tutorial-grid">
            {TUTORIALS.map(t => {
              const slug = Object.entries(TUTORIAL_SLUGS).find(([, v]) => v === t)?.[0] ?? '';
              return (
                <a
                  key={t.num}
                  href={slug ? `/learn/${slug}` : '#'}
                  className="tutorial-card"
                  onClick={(e) => { if (slug) { e.preventDefault(); open(t); } }}
                  role="article"
                >
                  <div className="num">{t.num} · {t.level}</div>
                  <h3>{t.title}</h3>
                  <p>{t.desc}</p>
                  <div className="meta">
                    <span>{t.time}</span>
                  </div>
                </a>
              );
            })}
          </div>

          <div style={{ marginTop: 56, borderTop: '1px solid var(--color-border)', paddingTop: 40 }}>
            <h2 className="display-md" style={{ marginBottom: 20, textAlign: 'center' }}>Related Tools</h2>
            <div className="feature-grid" style={{ maxWidth: 640, marginInline: 'auto' }}>
              <a href="/tools/make-logo-circle" className="feature-card" style={{ textDecoration: 'none', color: 'inherit' }}>
                <h3>Circle Logo Maker</h3>
                <p className="text-muted">Turn any logo into a round icon. Export as transparent PNG at the perfect size.</p>
              </a>
              <a href="/tools/crop-image-circle-profile-picture" className="feature-card" style={{ textDecoration: 'none', color: 'inherit' }}>
                <h3>Circle Profile Picture</h3>
                <p className="text-muted">Crop any photo into a circular avatar for Instagram, LinkedIn, Twitter, and more.</p>
              </a>
              <a href="/tools/discord-avatar-size" className="feature-card" style={{ textDecoration: 'none', color: 'inherit' }}>
                <h3>Discord Avatar</h3>
                <p className="text-muted">Create a 512×512 px circle avatar ready for Discord. Transparent background included.</p>
              </a>
            </div>
          </div>
        </div>
      </section>

      {activeTutorial && (
        <div
          className="tutorial-overlay"
          onClick={(e) => { if (e.target === e.currentTarget) close(); }}
          role="dialog"
          aria-modal="true"
          aria-label={activeTutorial.title}
        >
          <div className="tutorial-modal" ref={modalRef}>
            <button className="tutorial-modal-close" onClick={close} aria-label="Close tutorial">
              <CloseIcon size={18} />
            </button>
            <div className="tutorial-modal-header">
              <div className="num">{activeTutorial.num} · {activeTutorial.level} · {activeTutorial.time}</div>
              <h2>{activeTutorial.title}</h2>
              <p className="desc">{activeTutorial.desc}</p>
            </div>
            <div className="tutorial-modal-body">
              {activeTutorial.content.map((step, i) => (
                <div key={i}>
                  <h4>{step.heading}</h4>
                  <p>{step.text}</p>
                </div>
              ))}
              {activeTutorial.tip && (
                <div className="tip">💡 {activeTutorial.tip}</div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
