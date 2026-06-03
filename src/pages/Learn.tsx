import { useEffect } from 'react';
import { ArrowRightIcon } from '../Icons';
import { useNavigate } from 'react-router-dom';

const TUTORIALS = [
  { num: '01', title: 'Getting Started', desc: 'Upload your first image and apply a shape mask in under 60 seconds. Learn the core workflow.', time: '2 min read', level: 'Beginner' },
  { num: '02', title: 'Mastering the Shape Library', desc: 'Browse 50+ presets across 6 categories. Filter, search, and find the perfect cutout shape.', time: '3 min read', level: 'Beginner' },
  { num: '03', title: 'Adjustments & Fine-Tuning', desc: 'Scale, rotate, position, brightness, contrast, saturation — every dial you need explained.', time: '4 min read', level: 'Beginner' },
  { num: '04', title: 'Effects: Borders, Glows, Shadows', desc: 'Add depth and emphasis with layered effects. Combine borders with drop shadows for impact.', time: '5 min read', level: 'Intermediate' },
  { num: '05', title: 'Backgrounds: Solid, Gradient, Transparent', desc: 'Make your masked image pop with the right background. Mix gradients for hero images.', time: '3 min read', level: 'Intermediate' },
  { num: '06', title: 'Custom SVG Upload', desc: 'Upload any SVG and use it as a clip path. Perfect for branding and bespoke shapes.', time: '4 min read', level: 'Advanced' },
  { num: '07', title: 'Multi-Image Workflow', desc: 'Edit up to 5 images simultaneously. Each retains its own state — switch and compare instantly.', time: '3 min read', level: 'Intermediate' },
  { num: '08', title: 'Export & Quality Control', desc: 'PNG, WebP, JPEG, SVG — choose the right format. Use the preview to estimate file size.', time: '4 min read', level: 'Beginner' },
  { num: '09', title: 'Batch Export with ZIP', desc: 'Export all 5 images at once into a single ZIP archive. Great for asset packs.', time: '2 min read', level: 'Intermediate' },
];

export function LearnPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const existing = document.getElementById('howto-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'howto-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": "How to Crop Images into Shapes",
        "description": "Step-by-step guide to crop photos into circles, hearts, stars, and custom shapes using Image Shape Changer",
        "tool": { "@type": "HowToTool", "name": "Image Shape Changer" },
        "step": [
          { "@type": "HowToStep", "position": 1, "name": "Upload your image", "text": "Click the upload button or drag and drop a JPG, PNG, or WebP file onto the canvas." },
          { "@type": "HowToStep", "position": 2, "name": "Choose a shape", "text": "Select from 45+ preset shapes — circles, hearts, stars, polygons, and more — or upload a custom SVG." },
          { "@type": "HowToStep", "position": 3, "name": "Adjust position and effects", "text": "Drag to reposition, use sliders to scale and rotate, and add borders, shadows, or glow." },
          { "@type": "HowToStep", "position": 4, "name": "Export your image", "text": "Download as PNG, WebP, JPEG, or SVG. Export all images at once as a ZIP archive." }
        ]
      });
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
            {TUTORIALS.map(t => (
              <article key={t.num} className="tutorial-card">
                <div className="num">{t.num} · {t.level}</div>
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
                <div className="meta">
                  <span>{t.time}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section" style={{ background: 'var(--color-bg-elevated)', borderTop: '1px solid var(--color-border)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 640 }}>
          <h2 className="display-md" style={{ marginBottom: 16 }}>Ready to practice?</h2>
          <p className="text-muted" style={{ marginBottom: 24 }}>Jump into the editor and try any tutorial.</p>
          <a href="/editor" className="btn btn-dark" onClick={(e) => { e.preventDefault(); navigate('/editor'); }}>
            Open the Editor <ArrowRightIcon size={16} />
          </a>
        </div>
      </section>
    </main>
  );
}
