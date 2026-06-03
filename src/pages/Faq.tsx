import { useState, useMemo, useEffect } from 'react';
import { PlusIcon, SearchIcon } from '../Icons';

const FAQS = [
  { cat: 'Getting Started', q: 'How do I upload an image?', a: 'Click the Upload button or drag-and-drop an image file directly onto the canvas. We support JPG, PNG, WebP, and GIF up to 25 MB per file.' },
  { cat: 'Getting Started', q: 'Do I need an account?', a: 'No. Image Shape Changer works entirely in your browser with no signup required. Your work stays on your device.' },
  { cat: 'Getting Started', q: 'Is Image Shape Changer free?', a: 'Yes, the full editor is free to use. There are no paid tiers or hidden features.' },
  { cat: 'Getting Started', q: 'Which browsers are supported?', a: 'The latest versions of Chrome, Firefox, Safari, and Edge — on desktop, tablet, and mobile.' },

  { cat: 'Privacy', q: 'Where are my images stored?', a: 'Nowhere except your own device. All processing happens in your browser via Canvas APIs. We never see, store, or transmit your images.' },
  { cat: 'Privacy', q: 'Do you use analytics or tracking?', a: 'No third-party tracking, no analytics scripts, no cookies — by design.' },
  { cat: 'Privacy', q: 'Can I use Image Shape Changer offline?', a: 'Once the page is loaded, most features work without an internet connection. Fonts may degrade gracefully to system defaults.' },

  { cat: 'Shapes', q: 'How many shapes are included?', a: 'Over 45 shapes across 6 categories: Popular, Basic, Geometric, Stars, Symbols, and Organic. Plus unlimited custom SVG uploads.' },
  { cat: 'Shapes', q: 'Can I upload my own SVG?', a: 'Yes. Use the "Custom SVG" dropzone in the Shapes panel. We support paths, circles, rectangles, polygons, and ellipses.' },
  { cat: 'Shapes', q: 'What if my SVG is invalid?', a: 'If the SVG contains no supported elements (path, circle, rect, ellipse, polygon), the editor shows "Could not parse SVG. Try a simpler file." Unsupported elements like transforms and strokes are silently ignored. For best results, flatten your SVG to a single merged path.' },
  { cat: 'Shapes', q: 'Can I generate random blob shapes?', a: 'Yes. The Organic category includes preset blobs, and the editor exposes a "Random Blob" generator under the Shapes panel.' },

  { cat: 'Editing', q: 'How many images can I load at once?', a: 'Up to 5 images simultaneously. Each retains its own shape, adjustments, and effects.' },
  { cat: 'Editing', q: 'Can I drag the image inside the mask?', a: 'Yes — click and drag (or single-finger drag on touch). Use the Position controls for pixel-perfect placement.' },
  { cat: 'Editing', q: 'How does canvas zoom work?', a: 'Scroll/pinch zoom is contained to the canvas — it never zooms the whole page. Use the toolbar buttons or keyboard +/- for precise control.' },
  { cat: 'Editing', q: 'Can I undo my changes?', a: 'Use the Reset button to restore default adjustments. Multi-step undo is on the roadmap.' },

  { cat: 'Export', q: 'Which export formats are supported?', a: 'PNG (lossless with transparency), WebP (best compression), JPEG (smallest, no transparency), and SVG (vector mask).' },
  { cat: 'Export', q: 'How do I export at higher resolution?', a: 'In the Export panel, use the resolution multiplier (1×, 2×, 3×) to render at higher pixel densities.' },
  { cat: 'Export', q: 'Can I export all images at once?', a: 'Yes — click "Export All as ZIP" to bundle every loaded image into a single archive.' },
  { cat: 'Export', q: 'How do I get a transparent background?', a: 'In the Background panel, select "Transparent" and export as PNG, WebP, or SVG (JPEG does not support transparency).' },

  { cat: 'Mobile', q: 'Does Image Shape Changer work on phones?', a: 'Yes — the editor is fully responsive. On mobile, the controls appear in bottom-sheet modals with live preview thumbnails.' },
  { cat: 'Mobile', q: 'Why does the modal cover my image on mobile?', a: 'Drag the modal handle down to enter compact mode (25% height), revealing your canvas. A live preview thumbnail also remains visible in the modal at all times.' },
  { cat: 'Mobile', q: 'Can I use my phone camera?', a: 'Yes — tap upload and your browser will offer the camera as a source.' },

  { cat: 'Troubleshooting', q: 'My image looks blurry — why?', a: 'Very small source images upscale poorly. Try uploading at a higher resolution, or reduce the canvas zoom level.' },
  { cat: 'Troubleshooting', q: 'The editor is slow with large images.', a: 'For files over 5 MB or 4000×4000 px, downscale before uploading. The browser canvas has memory limits, especially on mobile.' },
  { cat: 'Troubleshooting', q: 'My export looks different from the preview.', a: 'Make sure the preview is fully rendered before exporting. Try refreshing if you suspect a caching issue.' },
];

const CATS = ['All', ...Array.from(new Set(FAQS.map(f => f.cat)))];

export function FaqPage() {
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('All');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filtered = useMemo(() => {
    return FAQS.filter(f => {
      if (cat !== 'All' && f.cat !== cat) return false;
      if (search) {
        const s = search.toLowerCase();
        return f.q.toLowerCase().includes(s) || f.a.toLowerCase().includes(s);
      }
      return true;
    });
  }, [search, cat]);

  useEffect(() => {
    const existing = document.getElementById('faq-schema');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'faq-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": FAQS.map(f => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a }
        }))
      });
      document.head.appendChild(script);
    }
  }, []);

  return (
    <main>
      <section className="page-section">
        <div className="container-narrow" style={{ padding: 0 }}>
          <div style={{ marginBottom: 40 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>FAQ</div>
            <h1 className="display-lg" style={{ marginBottom: 16 }}>Questions, answered.</h1>
            <p className="text-muted" style={{ fontSize: 17, lineHeight: 1.6 }}>
              {FAQS.length} answers covering everything from getting started to advanced export options.
            </p>
          </div>

          <div style={{ position: 'relative', marginBottom: 16 }}>
            <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)', display: 'flex' }}>
              <SearchIcon size={16} />
            </span>
            <input
              type="text"
              placeholder="Search questions..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setOpenIndex(null); }}
              className="input-base"
              style={{ paddingLeft: 42, height: 48 }}
              aria-label="Search FAQ"
            />
          </div>

          <div className="template-filters" style={{ marginBottom: 24 }}>
            {CATS.map(c => (
              <button key={c} onClick={() => setCat(c)} className={`cat-tab ${cat === c ? 'active' : ''}`}>{c}</button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <p style={{ textAlign: 'center', padding: 40, color: 'var(--color-text-muted)' }}>No questions match your search.</p>
          ) : (
            <div className="faq-list">
              {filtered.map((f, i) => (
                <div key={`${f.q}-${i}`} className={`faq-item ${openIndex === i ? 'open' : ''}`}>
                  <button
                    className="faq-q"
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    aria-expanded={openIndex === i}
                  >
                    <span>{f.q}</span>
                    <PlusIcon size={18} className="faq-icon" />
                  </button>
                  <div className="faq-a">{f.a}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
