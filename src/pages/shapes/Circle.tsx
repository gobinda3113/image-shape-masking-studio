import { useEffect } from 'react';
import { ArrowRightIcon } from '../../Icons';
import ShapeLinks from '../../components/ShapeLinks';

interface Props { onNavigate: (r: string) => void; }

const SHAPE_PATH = 'M50,2 A48,48 0 1,1 49.99,2 Z';

export function CircleShapePage({ onNavigate }: Props) {
  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };
  useEffect(() => {
    document.title = 'Crop Image into Circle — Free Circle Crop & Round Photo Editor | Change Image Shape';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', 'Crop image into circle free online — circle crop and round photo editor. Cut any photo into a circle shape, turn square photos into circles, and create round profile pictures. Circle cropper for logos, avatars, and social media. No signup, 100% private.');

    const existing = document.getElementById('circle-shape-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'circle-shape-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Crop Image into Circle",
        "description": "Free online tool to crop images into perfect circles",
        "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://changeimageshape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Shapes", "item": "https://changeimageshape.com/shapes" },
          { "@type": "ListItem", "position": 3, "name": "Circle", "item": "https://changeimageshape.com/shapes/circle" }
        ]}
      });
      document.head.appendChild(script);
    }
  }, []);

  return (
    <main>
      <section className="page-section">
        <div className="container">
          <div className="eyebrow" style={{ marginBottom: 12 }}>Shape</div>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Crop Image into Circle — Free Circle Crop &amp; Round Photo Editor</h1>
          <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 640, marginBottom: 32 }}>
            Crop image into circle free online with this circle cropper and round photo editor.
            Cut any photo into a circle, turn square pictures into round images, and create
            perfect circular profile pictures, logos, and avatars. No signup, no uploads.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            <div style={{ width: 200, height: 200, background: 'var(--color-accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 100 100" width="80%" height="80%" aria-hidden="true" focusable="false">
                <path d={SHAPE_PATH} fill="white" opacity="0.9" />
              </svg>
            </div>
            <div>
              <a href="/editor?shape=circle" className="btn btn-dark btn-lg" style={{ fontSize: 16, padding: '14px 24px' }} onClick={e => nav(e, '/editor?shape=circle')}>
                Crop to Circle <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <h2>Free Circle Crop Tool — Features &amp; Key Capabilities</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
             This circle crop tool turns any photo into a perfect round image with full control over
             positioning and output quality. Upload your picture using the dropzone or drag-and-drop,
             and the circle mask clips your image instantly. Drag to reposition the subject inside the
             circle, use the scale slider to zoom in or out, and rotate for precise alignment.
             The preview updates in real time as you make adjustments.
           </p>
           <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
             Export options include <strong>PNG</strong> with a transparent background (ideal for
             overlaying on any design), <strong>WebP</strong> for smaller file sizes with transparency,
             and <strong>JPEG</strong> for solid-background use. Add borders, drop shadows, and glow
             effects from the Design panel before exporting. You can set custom dimensions up to
             4000 px for high-resolution prints. Everything runs in your browser — no uploads,
             no signup, no watermarks.
           </p>

          <h2>Use Cases for Circular Images</h2>
          <ul style={{ marginBottom: 32, lineHeight: 1.8 }}>
            <li><strong>Profile Pictures</strong> — Instagram, Twitter, LinkedIn, and Discord avatars</li>
            <li><strong>Logos & Brand Marks</strong> — circular brand icons and badges</li>
            <li><strong>Stickers</strong> — round sticker designs for print and digital</li>
            <li><strong>Thumbnails</strong> — circular YouTube and social media thumbnails</li>
          </ul>

          <h2>Square to Circle — Turn Any Square Photo into a Round Image</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Need to turn a square photo into a circle? The circle crop tool works with any source
            aspect ratio — square images fill the circle naturally without empty space. Upload a square
            picture, select the circle mask, and crop into a round image in one click. For rectangular
            photos, use the Scale slider to zoom in or add a background color to fill the gaps. Common
            use cases include turning square profile pictures into circular avatars and converting
            square logos into round brand icons.
          </p>

          <p style={{ marginBottom: 32 }}>
            For a dedicated step-by-step workflow, see the{' '}
            <a href="/tools/crop-image-circle-profile-picture">circle profile picture guide</a>,{' '}
            <a href="/tools/make-logo-circle">round logo creator</a>,{' '}
            <a href="/tools/photoshop-circle-crop">Photoshop circle crop alternative</a>,{' '}
            <a href="/tools/discord-avatar-size">Discord avatar size guide</a>,{' '}
            <a href="/tools/instagram-profile-picture-size">Instagram profile picture size</a>,{' '}
            <a href="/tools/linkedin-profile-picture-size">LinkedIn profile picture size</a>,{' '}
            <a href="/tools/etsy-shop-icon-size">Etsy shop icon size</a>, or the{' '}
            <a href="/tools/avatar-dimensions-all-platforms">full avatar dimensions guide</a>.
          </p>

          <h2>Tips for Perfect Circle Crops &amp; Round Photo Edits</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            For the best circle crop results, start with a square source image — it fills the circle mask
            naturally without awkward empty spaces. When you crop a round photo, center your subject's face
            or focal point in the middle of the frame since the circle draws the eye inward. Turn a square
            picture into a circle by uploading it directly — the square-to-circle conversion is instant.
            Export with a transparent PNG background if you plan to overlay the circular image on colored
            backgrounds or social media banners. For print projects, set the export resolution to at least
            300 DPI by using a high source image and the custom dimensions up to 4000 px.
            A thin white or dark border around the circle edge works well
            for profile avatars and brand icons.
          </p>

          <h2>Best Export Formats for Circle Images &amp; Round Photos</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            <strong>PNG</strong> is the best choice for circle crop images — it preserves full transparency
            around the circle edge and delivers lossless quality. <strong>WebP</strong> offers the same transparency support
            with significantly smaller file sizes for web use. <strong>JPEG</strong> works for solid-background round image crops
            where file size matters most. <strong>SVG</strong> export creates a vector container with the circular mask,
            ideal for importing into design tools like Figma, Illustrator, or Photoshop for further editing.
            For a complete guide to circle photo editing, see our{' '}
            <a href="/tools/crop-photo-into-circle">crop photo into circle tool</a>.
          </p>

          <h2>Platform-Size Guide for Circular Profile Photos</h2>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
            Different platforms display circular avatars at different resolutions. Instagram and Twitter display
            profile photos at 320×320 px and 400×400 px respectively — exporting at 400×400 px covers both.
            LinkedIn uses 400×400 px for profile photos. Discord avatars display at 128×128 px but uploading
            at 512×512 px ensures crisp rendering on Retina displays. For YouTube channel icons, export at
            800×800 px for the best quality across all devices.
          </p>

          <h2>Features</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>100% free, no watermarks, no signups</li>
            <li>All processing in your browser — your images stay private</li>
            <li>High-quality PNG / WebP / JPEG export</li>
            <li>Transparent background support</li>
            <li>Add borders, shadows, and glow effects</li>
          </ul>

          <ShapeLinks exclude="/shapes/circle" />
        </div>
      </section>
    </main>
  );
}
