import { useState, useEffect, useCallback, useRef } from 'react';
import { CloseIcon, ArrowRightIcon } from '../../Icons';

interface BlogPost {
  slug: string;
  title: string;
  desc: string;
  date: string;
  readTime: string;
  content: React.ReactNode;
}

const POSTS: BlogPost[] = [
  {
    slug: 'crop-image-to-circle',
    title: 'How to Crop an Image into a Circle — Free Online Tool',
    desc: 'Learn how to crop any photo into a perfect circle using our free browser-based tool. No uploads, no signups, completely private.',
    date: 'June 3, 2026',
    readTime: '3 min read',
    content: (
      <>
        <p>
          Cropping an image into a perfect circle is one of the most common photo editing tasks. Whether you need a circular
          profile picture for social media, a round logo for your brand, or circular product photos for your store, our
          <a href="/editor"> free online editor</a> makes it effortless.
        </p>

        <h2>Why Use Circular Images?</h2>
        <p>
          Circular images are universally recognized and visually appealing. Social media platforms like Instagram, Twitter,
          and LinkedIn all use circular profile avatars. Circular logos feel approachable and modern. In design, circular
          crop draws the viewer's eye to the center of the image.
        </p>

        <h2>How to Crop a Photo into a Circle (Step by Step)</h2>

        <h3>Step 1: Upload Your Image</h3>
        <p>
          Go to the <a href="/editor">Change Image Shape editor</a>. Click the upload button or drag and drop your
          image directly onto the canvas. We support JPG, PNG, WebP, and GIF files up to 25 MB.
        </p>

        <h3>Step 2: Select the Circle Mask</h3>
        <p>
          The Circle shape is selected by default in the Shapes panel. If you've changed shapes, simply click Circle
          in the Popular category. The mask applies instantly — you'll see your image clipped into a perfect circle.
        </p>

        <h3>Step 3: Adjust Position and Scale</h3>
        <p>
          Drag your image to position it within the circle. Use the scale slider to zoom in or out. The rotation
          control lets you angle your image if needed. All adjustments happen in real time.
        </p>

        <h3>Step 4: Add Effects (Optional)</h3>
        <p>
          Enhance your circular image with borders, drop shadows, or glow effects. A white border around a circle
          crop creates a classic profile picture look. A subtle shadow adds depth.
        </p>

        <h3>Step 5: Export Your Circle Image</h3>
        <p>
          Click Export and choose your format. <strong>PNG</strong> is best for circular images with transparent backgrounds.
          <strong>WebP</strong> offers smaller file sizes. <strong>JPEG</strong> works for solid backgrounds.
          For vector quality, export as <strong>SVG</strong>.
        </p>

        <p style={{ marginTop: 24, textAlign: 'center' }}>
          <a href="/editor" className="btn btn-dark">
            Crop Your Image to Circle Now <ArrowRightIcon size={16} />
          </a>
        </p>

        <h2>Tips for Perfect Circle Crops</h2>
        <ul>
          <li><strong>Square images work best</strong> — the circle mask fits naturally around square photos</li>
          <li><strong>Face positioning</strong> — for profile pictures, position your face in the center of the circle</li>
          <li><strong>Transparent background</strong> — export as PNG to keep the area outside the circle transparent</li>
          <li><strong>High resolution</strong> — set a custom Width and Height (up to 4000 px) in the export panel for crisp images on retina displays</li>
        </ul>

        <h2>Related Guides</h2>
        <ul>
          <li><a href="/shapes/circle">Circle Image Cropper</a> — dedicated circle cropping tool</li>
          <li><a href="/shapes/heart">Heart Shape Image Editor</a> — crop photos into hearts</li>
          <li><a href="/shapes/star">Star Shape Image Editor</a> — crop photos into stars</li>
        </ul>
      </>
    ),
  },
  {
    slug: 'transparent-background',
    title: 'How to Make an Image Background Transparent — Free Guide',
    desc: 'A complete guide to creating transparent background images. Export PNG and WebP with alpha channels using Change Image Shape.',
    date: 'June 3, 2026',
    readTime: '4 min read',
    content: (
      <>
        <p>
          Transparent backgrounds are essential for logos, product photos, stickers, and design assets.
          With Change Image Shape, you can export masked images with transparent backgrounds — completely free,
          directly in your browser.
        </p>

        <h2>What is a Transparent Background?</h2>
        <p>
          A transparent background means the area around your subject is invisible (displaying as a checkerboard
          pattern in editors). This allows the image to be placed on any colored background without a white or
          colored box around it.
        </p>

        <h2>How to Create Transparent Background Images</h2>

        <h3>Step 1: Upload to the Editor</h3>
        <p>
          Open the <a href="/editor">Change Image Shape editor</a> and upload your image.
          Any standard format works — JPG, PNG, or WebP.
        </p>

        <h3>Step 2: Select Your Shape</h3>
        <p>
          Choose a shape from the library — <a href="/shapes/circle">circle</a>, <a href="/shapes/heart">heart</a>,
          <a href="/shapes/star">star</a>, <a href="/shapes/hexagon">hexagon</a>, or any of 45+ options.
          Apply filter presets and effects for a unique look.
        </p>

        <h3>Step 3: Set Background to Transparent</h3>
        <p>
          In the Background panel, select <strong>"Transparent"</strong>. This is the key step — it ensures
          the area outside your shape mask is fully transparent.
        </p>

        <h3>Step 4: Export as PNG or WebP</h3>
        <p>
          Only <strong>PNG</strong> and <strong>WebP</strong> support transparency. JPEG does not support
          alpha channels. Select your format in the Export panel and download. PNG gives you lossless quality
          with transparency. WebP offers smaller file sizes.
        </p>

        <p style={{ marginTop: 24, textAlign: 'center' }}>
          <a href="/editor" className="btn btn-dark">
            Create Transparent Image Now <ArrowRightIcon size={16} />
          </a>
        </p>

        <h2>Use Cases for Transparent Images</h2>
        <ul>
          <li><strong>Logos</strong> — place your logo on any background without a white box</li>
          <li><strong>Product Photos</strong> — consistent product images for e-commerce</li>
          <li><strong>Stickers</strong> — create sticker packs with transparent outlines</li>
          <li><strong>Overlays</strong> — layer images in design software without background conflicts</li>
        </ul>

        <h2>Related Guides</h2>
        <ul>
          <li><a href="/blog/crop-image-to-circle">How to Crop an Image into a Circle</a></li>
          <li><a href="/learn">All Tutorials</a> — learn effects, batch export, and more</li>
        </ul>
      </>
    ),
  },
  {
    slug: 'free-image-shape-editor',
    title: 'Best Free Image Shape Editors — A Complete Comparison',
    desc: 'Compare the top free tools for cropping images into shapes. Circle, heart, star, hexagon, and more compared.',
    date: 'June 3, 2026',
    readTime: '4 min read',
    content: (
      <>
        <p>
          Need to crop a photo into a specific shape? Whether it's a circle for a profile picture, a heart for
          a Valentine's card, or a custom shape for branding — there are several free tools available. Here's
          how they compare.
        </p>

        <h2>1. Change Image Shape — Best Overall</h2>
        <p>
          <strong>Our tool</strong> (<a href="/">Change Image Shape</a>) offers 45+ built-in shapes including
          circle, heart, star, hexagon, triangle, diamond, and organic blobs. Key advantages:
        </p>
        <ul>
          <li><strong>100% free</strong> — no watermarks, no limits, no signups</li>
          <li><strong>Client-side only</strong> — your images never leave your device</li>
          <li><strong>Filter presets</strong> — B&W, Sepia, Vintage, Cool, Warm one-tap effects</li>
          <li><strong>Effects</strong> — borders, shadows, and glow effects</li>
          <li><strong>Batch export</strong> — export multiple images as ZIP</li>
          <li><strong>Multiple formats</strong> — PNG, WebP, JPEG, SVG</li>
        </ul>

        <h2>2. Canva — Good for Templates</h2>
        <p>
          Canva offers shape cropping as part of its design platform. It's excellent for templates and social media
          graphics. However, it requires an account, uploads your images to their servers, and advanced shape features
          require a paid subscription.
        </p>

        <h2>3. Adobe Express — Powerful but Limited Free Tier</h2>
        <p>
          Adobe Express includes shape cropping and background removal. The free version includes watermarks on
          some exports and requires an Adobe account. It processes images on Adobe's servers.
        </p>

        <h2>4. Fotor — Shape Masks Available</h2>
        <p>
          Fotor offers basic shape cropping but the free version has limited shapes and exports at lower resolution.
          Premium features require payment.
        </p>

        <h2>Why Choose Change Image Shape?</h2>
        <p>
          For a dedicated shape masking tool, Change Image Shape wins on <strong>privacy</strong> (no uploads),
          <strong>variety</strong> (45+ shapes), and <strong>price</strong> (completely free with
          no hidden tiers). If you need full graphic design with templates, Canva is a better fit. But for pure
          shape masking — especially with privacy in mind — our tool is unmatched.
        </p>

        <p style={{ marginTop: 24, textAlign: 'center' }}>
          <a href="/editor" className="btn btn-dark">
            Try Change Image Shape Free <ArrowRightIcon size={16} />
          </a>
        </p>

        <h2>Explore Shape Options</h2>
        <ul>
          <li><a href="/shapes/circle">Circle Image Cropper</a></li>
          <li><a href="/shapes/heart">Heart Shape Image Editor</a></li>
          <li><a href="/shapes/star">Star Shape Image Editor</a></li>
          <li><a href="/shapes/hexagon">Hexagon Image Cropper</a></li>
          <li><a href="/shapes/triangle">Triangle Image Cropper</a></li>
          <li><a href="/shapes/diamond">Diamond Image Cropper</a></li>
        </ul>
      </>
    ),
  },
];

export function BlogIndex() {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const open = useCallback((p: BlogPost) => {
    setActivePost(p);
  }, []);

  const close = useCallback(() => {
    setActivePost(null);
  }, []);

  useEffect(() => {
    if (activePost) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      const handleKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') close();
      };
      document.addEventListener('keydown', handleKey);
      return () => {
        document.removeEventListener('keydown', handleKey);
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';
      };
    }
  }, [activePost, close]);

  useEffect(() => {
    document.title = 'Blog — Change Image Shape';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Learn how to crop images into shapes, create transparent backgrounds, and master image masking with our free guides and tutorials.');
  }, []);

  return (
    <main>
      <section className="page-section">
        <div className="container">
          <div style={{ maxWidth: 720, marginBottom: 48 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Blog</div>
            <h1 className="display-lg" style={{ marginBottom: 16 }}>Guides & resources.</h1>
            <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6 }}>
              Tutorials, comparisons, and tips for getting the most out of image shape masking.
            </p>
          </div>

          <div className="tutorial-grid">
            {POSTS.map(p => (
              <article
                key={p.slug}
                className="tutorial-card"
                onClick={() => open(p)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(p); } }}
              >
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="meta">
                  <span>{p.date}</span>
                  <span>{p.readTime}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {activePost && (
        <div
          className="tutorial-overlay"
          onClick={(e) => { if (e.target === e.currentTarget) close(); }}
          role="dialog"
          aria-modal="true"
          aria-label={activePost.title}
        >
          <div className="tutorial-modal" ref={modalRef}>
            <button className="tutorial-modal-close" onClick={close} aria-label="Close article">
              <CloseIcon size={18} />
            </button>
            <div className="tutorial-modal-header">
              <div className="num">{activePost.date} · {activePost.readTime}</div>
              <h2>{activePost.title}</h2>
              <p className="desc">{activePost.desc}</p>
            </div>
            <div className="tutorial-modal-body">
              {activePost.content}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
