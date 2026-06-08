import { useState, useEffect, useRef, useCallback } from 'react';
import { showToast, useDebouncedCallback } from '../../hooks';
import { UploadIcon, DownloadIcon, CloseIcon } from '../../Icons';
import { Breadcrumbs } from '../../components/Layout';
import {
  loadImageBlob, compressPng, triggerDownload, formatBytes, MAX_FILE_SIZE,
} from '../../image-utils';

interface Props { onNavigate: (r: string) => void; }

type OutFormat = 'jpeg' | 'webp' | 'png';

const FORMATS: { id: OutFormat; label: string; ext: string; mime: string }[] = [
  { id: 'jpeg', label: 'JPEG', ext: 'jpg', mime: 'image/jpeg' },
  { id: 'webp', label: 'WebP', ext: 'webp', mime: 'image/webp' },
  { id: 'png', label: 'PNG', ext: 'png', mime: 'image/png' },
];

export function CompressPage({ onNavigate }: Props) {
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState('');
  const [originalSize, setOriginalSize] = useState(0);
  const [format, setFormat] = useState<OutFormat>('jpeg');
  const [quality, setQuality] = useState(80);
  const [estimatedSize, setEstimatedSize] = useState<number | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [busy, setBusy] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // JSON-LD structured data for the tool
  useEffect(() => {
    const id = 'compress-tool-schema';
    if (document.getElementById(id)) return;
    const script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Image Compressor — Change Image Shape',
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      description: 'Free online image compressor. Reduce JPEG, WebP, and PNG file size in your browser. 100% private, no uploads.',
    });
    document.head.appendChild(script);

    // BreadcrumbList
    const bc = document.createElement('script');
    bc.id = `${id}-breadcrumb`;
    bc.type = 'application/ld+json';
    bc.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://changeimageshape.com/' },
        { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://changeimageshape.com/tools' },
        { '@type': 'ListItem', position: 3, name: 'Compress Image', item: 'https://changeimageshape.com/tools/compress' },
      ],
    });
    document.head.appendChild(bc);

    return () => {
      document.getElementById(id)?.remove();
      document.getElementById(`${id}-breadcrumb`)?.remove();
    };
  }, []);

  // Render the source image onto a canvas at native size and encode at the chosen quality.
  const encode = useCallback(async (): Promise<Blob | null> => {
    if (!img) return null;
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    // White matte for JPEG (no alpha support)
    if (format === 'jpeg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(img, 0, 0);

    if (format === 'png') {
      return compressPng(canvas, quality);
    }
    const mime = format === 'jpeg' ? 'image/jpeg' : 'image/webp';
    return new Promise(res => canvas.toBlob(b => res(b), mime, quality / 100));
  }, [img, format, quality]);

  // Live size estimate (debounced) + preview
  const debouncedEstimate = useDebouncedCallback(() => {
    if (!img) return;
    encode().then(blob => {
      if (!blob) return;
      setEstimatedSize(blob.size);
      setPreviewUrl(prev => {
        if (prev) URL.revokeObjectURL(prev);
        return URL.createObjectURL(blob);
      });
    });
  }, 350);

  useEffect(() => {
    if (img) debouncedEstimate();
  }, [img, format, quality, debouncedEstimate]);

  // Cleanup preview URL on unmount
  useEffect(() => () => { if (previewUrl) URL.revokeObjectURL(previewUrl); }, []);

  const loadFile = useCallback(async (file: File) => {
    if (!file.type.startsWith('image/')) {
      showToast(`"${file.name}" is not an image.`, 'danger');
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      showToast(`"${file.name}" is over 25 MB.`, 'danger');
      return;
    }
    try {
      const loaded = await loadImageBlob(file);
      setImg(loaded);
      setFileName(file.name);
      setOriginalSize(file.size);
      setEstimatedSize(null);
      showToast('Image loaded', 'success');
    } catch {
      showToast(`Failed to load "${file.name}"`, 'danger');
    }
  }, []);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) loadFile(file);
  }, [loadFile]);

  const onFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) loadFile(file);
    e.target.value = '';
  }, [loadFile]);

  const reset = useCallback(() => {
    setImg(null);
    setFileName('');
    setOriginalSize(0);
    setEstimatedSize(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
  }, [previewUrl]);

  const handleDownload = useCallback(async () => {
    setBusy(true);
    try {
      const blob = await encode();
      if (!blob) { showToast('Compression failed', 'danger'); return; }
      const fmt = FORMATS.find(f => f.id === format)!;
      const base = fileName.replace(/\.[^.]+$/, '') || 'image';
      triggerDownload(blob, `changeimageshape.com-${base}-compressed.${fmt.ext}`);
      showToast('Downloaded', 'success');
    } finally {
      setBusy(false);
    }
  }, [encode, format, fileName]);

  const savings = originalSize && estimatedSize != null
    ? Math.round((1 - estimatedSize / originalSize) * 100)
    : null;

  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };

  return (
    <main>
      <section className="page-section" style={{ paddingBottom: 32 }}>
        <div className="container-narrow">
          <Breadcrumbs route="/tools/compress" onNavigate={onNavigate} />
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Free Tool · 100% Private</div>
            <h1 className="display-md" style={{ marginBottom: 12 }}>Compress an Image Online</h1>
            <p className="text-muted" style={{ fontSize: 17 }}>
              Shrink JPEG, WebP, or PNG file size right in your browser. No uploads, no signup, no quality lost to a server.
            </p>
          </div>

          {!img ? (
            <div
              className={`tool-dropzone ${isDragging ? 'dragging' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={onDrop}
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click(); }}
              aria-label="Upload an image to compress"
              style={dropzoneStyle(isDragging)}
            >
              <UploadIcon size={40} />
              <h2 style={{ fontSize: 18, margin: '16px 0 6px' }}>Drop an image here</h2>
              <p className="text-muted" style={{ fontSize: 14 }}>or click to browse · JPG, PNG, WebP · up to 25 MB</p>
              <input ref={fileInputRef} type="file" accept="image/*" onChange={onFileInput} style={{ display: 'none' }} />
            </div>
          ) : (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <span className="mono" style={{ fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{fileName}</span>
                <button className="btn btn-ghost btn-sm" onClick={reset} aria-label="Remove image">
                  <CloseIcon size={16} /> Change
                </button>
              </div>

              <div style={previewBoxStyle}>
                {previewUrl && <img src={previewUrl} alt="Preview" style={{ maxWidth: '100%', maxHeight: 360, borderRadius: 8 }} />}
              </div>

              {/* Before / after comparison */}
              <div style={comparisonRowStyle}>
                <div style={statBoxStyle}>
                  <div className="eyebrow">Original</div>
                  <div style={{ fontSize: 20, fontWeight: 700 }}>{formatBytes(originalSize)}</div>
                </div>
                <div style={statBoxStyle}>
                  <div className="eyebrow">Compressed</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--color-accent)' }}>
                    {estimatedSize != null ? formatBytes(estimatedSize) : '…'}
                  </div>
                </div>
                <div style={statBoxStyle}>
                  <div className="eyebrow">Saved</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: savings != null && savings > 0 ? 'var(--color-success, #16a34a)' : 'var(--color-text)' }}>
                    {savings != null ? `${savings > 0 ? savings : 0}%` : '…'}
                  </div>
                </div>
              </div>

              {/* Controls */}
              <div style={{ marginTop: 24 }}>
                <div style={{ marginBottom: 18 }}>
                  <label className="eyebrow" style={{ display: 'block', marginBottom: 8 }}>Format</label>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {FORMATS.map(f => (
                      <button
                        key={f.id}
                        className={`btn ${format === f.id ? 'btn-primary' : 'btn-secondary'} btn-block`}
                        onClick={() => setFormat(f.id)}
                        aria-pressed={format === f.id}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="slider-row">
                  <div className="slider-head">
                    <label htmlFor="quality-slider">Quality {format === 'png' ? '(PNG re-encode)' : ''}</label>
                    <span className="val">{quality}</span>
                  </div>
                  <input
                    id="quality-slider"
                    type="range"
                    min={1}
                    max={100}
                    value={quality}
                    onChange={(e) => setQuality(Number(e.target.value))}
                    aria-label="Compression quality"
                  />
                </div>

                <button
                  className="btn btn-primary btn-block btn-lg"
                  onClick={handleDownload}
                  disabled={busy}
                  style={{ marginTop: 20 }}
                >
                  <DownloadIcon size={18} /> {busy ? 'Processing…' : 'Download Compressed Image'}
                </button>
              </div>
            </div>
          )}

          <p className="text-muted" style={{ fontSize: 13, textAlign: 'center', marginTop: 28 }}>
            Need to crop into a shape too? <a href="/editor" onClick={(e) => nav(e, '/editor')}>Open the Shape Editor →</a>
          </p>
        </div>
      </section>

      {/* SEO content section */}
      <section className="page-section" style={{ paddingTop: 40, borderTop: '1px solid var(--color-border)' }}>
        <div className="container-narrow">
          <h2 style={{ fontSize: 22, marginBottom: 16 }}>How to Compress an Image Online for Free</h2>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--color-text-muted)', marginBottom: 24 }}>
            Drop your JPEG, WebP, or PNG onto the tool above, choose your output format, and drag the quality
            slider until the live "Compressed" size sits under your target. The preview updates in real time
            so you can judge quality before downloading. No signup, no watermark — and your file never leaves
            your device.
          </p>

          <h2 style={{ fontSize: 20, marginBottom: 12 }}>Compress an Image to a Specific File Size (20KB, 50KB, 100KB)</h2>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--color-text-muted)', marginBottom: 12 }}>
            Government forms, job portals, and upload fields often enforce strict file-size limits. Here are
            the typical quality settings to hit common targets with JPEG:
          </p>
          <ul style={{ fontSize: 15, lineHeight: 1.9, color: 'var(--color-text-muted)', marginBottom: 24, paddingLeft: 20 }}>
            <li><strong style={{ color: 'var(--color-text)' }}>Under 20 KB</strong> — quality 30–45. Best on a resized (smaller) image.</li>
            <li><strong style={{ color: 'var(--color-text)' }}>Around 50 KB</strong> — quality 50–65 for a standard photo.</li>
            <li><strong style={{ color: 'var(--color-text)' }}>Around 100 KB</strong> — quality 65–80.</li>
            <li><strong style={{ color: 'var(--color-text)' }}>Around 200 KB</strong> — quality 80–90.</li>
          </ul>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--color-text-muted)', marginBottom: 24 }}>
            For very small targets, <a href="/tools/resize" onClick={(e) => nav(e, '/tools/resize')}>resize the pixel dimensions first</a> — fewer
            pixels means more visual quality per KB at any compression level.
          </p>

          <h2 style={{ fontSize: 20, marginBottom: 12 }}>Compress an Image Without Losing Quality</h2>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--color-text-muted)', marginBottom: 24 }}>
            Use <strong>WebP at quality 75–85</strong> for the best balance of size and sharpness — WebP typically
            produces 25–34% smaller files than JPEG at equivalent visual quality. For photos that must stay
            as JPEG, quality 80 is a safe default. For logos and screenshots with flat colors, PNG re-encode
            at 100 quality keeps text and edges perfectly sharp.
          </p>

          <h2 style={{ fontSize: 20, marginBottom: 12 }}>Frequently Asked Questions</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 32 }}>
            {[
              { q: 'Is this image compressor free?', a: 'Yes — completely free, no account, no watermark, and no limits on how many images you compress.' },
              { q: 'Does my image get uploaded to a server?', a: 'No. Everything runs in your browser using the HTML5 Canvas API. Your image never leaves your device.' },
              { q: 'Which format gives the smallest file size?', a: 'WebP produces the smallest files for photos while keeping quality high. JPEG is the most compatible option for social media and email.' },
              { q: 'Can I compress a PNG without losing the transparent background?', a: 'Yes — select PNG or WebP as the output format. Both preserve transparency. JPEG removes transparency and replaces it with a white background.' },
            ].map(({ q, a }) => (
              <div key={q} style={{ padding: '16px 20px', background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 12 }}>
                <p style={{ fontSize: 15, fontWeight: 600, marginBottom: 6 }}>{q}</p>
                <p style={{ fontSize: 14, color: 'var(--color-text-muted)', margin: 0, lineHeight: 1.6 }}>{a}</p>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a href="/tools/resize" className="btn btn-secondary" onClick={(e) => nav(e, '/tools/resize')}>Resize an Image →</a>
            <a href="/editor" className="btn btn-secondary" onClick={(e) => nav(e, '/editor')}>Crop into a Shape →</a>
            <a href="/blog/compress-image-to-50kb" className="btn btn-ghost" onClick={(e) => nav(e, '/blog/compress-image-to-50kb')}>Compression Guide →</a>
          </div>
        </div>
      </section>
    </main>
  );
}

// Inline styles reuse design-system color variables (no new CSS classes added).
function dropzoneStyle(dragging: boolean): React.CSSProperties {
  return {
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    textAlign: 'center', padding: '56px 24px', borderRadius: 16, cursor: 'pointer',
    border: `2px dashed ${dragging ? 'var(--color-accent)' : 'var(--color-border)'}`,
    background: dragging ? 'color-mix(in srgb, var(--color-accent) 6%, transparent)' : 'var(--color-bg-elevated)',
    color: 'var(--color-text-muted)', transition: 'border-color 160ms, background 160ms',
  };
}

const previewBoxStyle: React.CSSProperties = {
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  background: 'var(--color-bg-muted)', border: '1px solid var(--color-border)',
  borderRadius: 12, padding: 16, minHeight: 200,
};

const comparisonRowStyle: React.CSSProperties = {
  display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 16,
};

const statBoxStyle: React.CSSProperties = {
  textAlign: 'center', padding: '14px 8px',
  background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 12,
};
