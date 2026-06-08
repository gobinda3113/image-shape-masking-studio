import { useState, useEffect, useRef, useCallback } from 'react';
import { showToast } from '../../hooks';
import { UploadIcon, DownloadIcon, CloseIcon } from '../../Icons';
import { Breadcrumbs } from '../../components/Layout';
import {
  loadImageBlob, compressPng, encodeJpegWasm, encodeWebpWasm, triggerDownload, formatBytes, MAX_FILE_SIZE,
} from '../../image-utils';

interface Props { onNavigate: (r: string) => void; }

type OutFormat = 'png' | 'jpeg' | 'webp';

const FORMATS: { id: OutFormat; label: string; ext: string; mime: string }[] = [
  { id: 'png', label: 'PNG', ext: 'png', mime: 'image/png' },
  { id: 'jpeg', label: 'JPEG', ext: 'jpg', mime: 'image/jpeg' },
  { id: 'webp', label: 'WebP', ext: 'webp', mime: 'image/webp' },
];

const RATIOS: { label: string; w: number; h: number }[] = [
  { label: '1:1', w: 1, h: 1 },
  { label: '16:9', w: 16, h: 9 },
  { label: '4:3', w: 4, h: 3 },
  { label: '3:2', w: 3, h: 2 },
  { label: '9:16', w: 9, h: 16 },
];

const MAX_DIM = 8000;

export function ResizePage({ onNavigate }: Props) {
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState('');
  const [naturalW, setNaturalW] = useState(0);
  const [naturalH, setNaturalH] = useState(0);

  const [width, setWidthState] = useState(0);
  const [height, setHeightState] = useState(0);
  const [widthInput, setWidthInput] = useState('');
  const [heightInput, setHeightInput] = useState('');
  const [lockAspect, setLockAspect] = useState(true);
  const [format, setFormat] = useState<OutFormat>('png');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const [estimatedSize, setEstimatedSize] = useState<number | null>(null);
  const [originalSize, setOriginalSize] = useState<number>(0);
  const [originalBlob, setOriginalBlob] = useState<Blob | null>(null);
  const [originalFormat, setOriginalFormat] = useState<OutFormat>('png');

  const fileInputRef = useRef<HTMLInputElement>(null);

  // JSON-LD structured data
  useEffect(() => {
    const id = 'resize-tool-schema';
    if (document.getElementById(id)) return;
    const script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Image Resizer — Change Image Shape',
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      description: 'Free online image resizer. Resize photos by pixel dimensions or aspect ratio in your browser. 100% private, no uploads.',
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
        { '@type': 'ListItem', position: 3, name: 'Resize Image', item: 'https://changeimageshape.com/tools/resize' },
      ],
    });
    document.head.appendChild(bc);

    return () => {
      document.getElementById(id)?.remove();
      document.getElementById(`${id}-breadcrumb`)?.remove();
    };
  }, []);

  const setWidth = useCallback((v: number) => { setWidthState(v); setWidthInput(String(v)); }, []);
  const setHeight = useCallback((v: number) => { setHeightState(v); setHeightInput(String(v)); }, []);

  // Check if output matches original (no re-encoding needed)
  const isUnchanged = width === naturalW && height === naturalH && format === originalFormat;

  // Render the resized image to a canvas
  const encode = useCallback(async (): Promise<Blob | null> => {
    if (!img || width < 1 || height < 1) return null;
    // If nothing changed, return the original file as-is
    if (width === naturalW && height === naturalH && format === originalFormat && originalBlob) {
      return originalBlob;
    }
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.imageSmoothingQuality = 'high';
    if (format === 'jpeg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);
    }
    ctx.drawImage(img, 0, 0, width, height);

    if (format === 'png') return compressPng(canvas, 100, true);
    if (format === 'jpeg') return encodeJpegWasm(canvas, 92);
    return encodeWebpWasm(canvas, 90);
  }, [img, width, height, format, naturalW, naturalH, originalFormat, originalBlob]);

  // Update preview when dimensions/format change
  useEffect(() => {
    if (!img || width < 1 || height < 1) return;
    let cancelled = false;
    const t = setTimeout(() => {
      // If unchanged, just show original size without re-encoding for preview
      if (width === naturalW && height === naturalH && format === originalFormat && originalBlob) {
        if (!cancelled) {
          setEstimatedSize(originalBlob.size);
          setPreviewUrl(prev => {
            if (prev) URL.revokeObjectURL(prev);
            return URL.createObjectURL(originalBlob);
          });
        }
        return;
      }
      encode().then(blob => {
        if (cancelled || !blob) return;
        setEstimatedSize(blob.size);
        setPreviewUrl(prev => {
          if (prev) URL.revokeObjectURL(prev);
          return URL.createObjectURL(blob);
        });
      });
    }, 250);
    return () => { cancelled = true; clearTimeout(t); };
  }, [img, width, height, format, encode, naturalW, naturalH, originalFormat, originalBlob]);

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
      setOriginalBlob(file);
      setNaturalW(loaded.naturalWidth);
      setNaturalH(loaded.naturalHeight);
      setWidth(loaded.naturalWidth);
      setHeight(loaded.naturalHeight);
      setLockAspect(true);
      // Auto-detect output format from input file type
      if (file.type === 'image/jpeg' || file.type === 'image/jpg') {
        setFormat('jpeg');
        setOriginalFormat('jpeg');
      } else if (file.type === 'image/webp') {
        setFormat('webp');
        setOriginalFormat('webp');
      } else {
        setFormat('png');
        setOriginalFormat('png');
      }
      showToast('Image loaded', 'success');
    } catch {
      showToast(`Failed to load "${file.name}"`, 'danger');
    }
  }, [setWidth, setHeight]);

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

  // Width input with aspect lock (logic mirrors Editor.tsx)
  const onWidthChange = useCallback((raw: string) => {
    setWidthInput(raw);
    const n = Number(raw);
    if (!isNaN(n) && n >= 1) {
      const clamped = Math.min(n, MAX_DIM);
      setWidthState(clamped);
      if (lockAspect && naturalW > 0) {
        const ratio = naturalH / naturalW;
        const h = Math.max(1, Math.round(clamped * ratio));
        setHeightState(h);
        setHeightInput(String(h));
      }
    }
  }, [lockAspect, naturalW, naturalH]);

  const onHeightChange = useCallback((raw: string) => {
    setHeightInput(raw);
    const n = Number(raw);
    if (!isNaN(n) && n >= 1) {
      const clamped = Math.min(n, MAX_DIM);
      setHeightState(clamped);
      if (lockAspect && naturalH > 0) {
        const ratio = naturalW / naturalH;
        const w = Math.max(1, Math.round(clamped * ratio));
        setWidthState(w);
        setWidthInput(String(w));
      }
    }
  }, [lockAspect, naturalW, naturalH]);

  // Apply a preset aspect ratio — keep current width, derive height
  const applyRatio = useCallback((rw: number, rh: number) => {
    const base = width || naturalW;
    const h = Math.max(1, Math.round(base * (rh / rw)));
    setLockAspect(false);
    setWidth(base);
    setHeight(h);
  }, [width, naturalW, setWidth, setHeight]);

  const reset = useCallback(() => {
    setImg(null);
    setFileName('');
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
  }, [previewUrl]);

  const handleDownload = useCallback(async () => {
    setBusy(true);
    try {
      const blob = await encode();
      if (!blob) { showToast('Resize failed', 'danger'); return; }
      const fmt = FORMATS.find(f => f.id === format)!;
      const base = fileName.replace(/\.[^.]+$/, '') || 'image';
      triggerDownload(blob, `changeimageshape.com-${base}-${width}x${height}.${fmt.ext}`);
      showToast('Downloaded', 'success');
    } finally {
      setBusy(false);
    }
  }, [encode, format, fileName, width, height]);

  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); onNavigate(r); };

  return (
    <main>
      <section className="page-section" style={{ paddingBottom: 32 }}>
        <div className="container-narrow">
          <Breadcrumbs route="/tools/resize" onNavigate={onNavigate} />
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Free Tool · 100% Private</div>
            <h1 className="display-md" style={{ marginBottom: 12 }}>Resize an Image Online</h1>
            <p className="text-muted" style={{ fontSize: 17 }}>
              Resize photos by exact pixel dimensions or a preset aspect ratio — all in your browser, nothing uploaded.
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
              aria-label="Upload an image to resize"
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
                <span className="mono" style={{ fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {fileName} · {naturalW}×{naturalH}
                </span>
                <button className="btn btn-ghost btn-sm" onClick={reset} aria-label="Remove image">
                  <CloseIcon size={16} /> Change
                </button>
              </div>

              <div style={previewBoxStyle}>
                {previewUrl && <img src={previewUrl} alt="Preview" style={{ maxWidth: '100%', maxHeight: 360, borderRadius: 8 }} />}
              </div>

              {/* File size info */}
              {estimatedSize !== null && (
                <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginTop: 12, fontSize: 13 }}>
                  <span className="text-muted">Original: <strong style={{ color: 'var(--color-text)' }}>{formatBytes(originalSize)}</strong></span>
                  <span className="text-muted">Output: <strong style={{ color: estimatedSize <= originalSize ? 'var(--color-success, #22c55e)' : 'var(--color-accent)' }}>{formatBytes(estimatedSize)}</strong></span>
                  {originalSize > 0 && (
                    <span className="text-muted">
                      {estimatedSize < originalSize
                        ? `↓ ${Math.round((1 - estimatedSize / originalSize) * 100)}% smaller`
                        : estimatedSize > originalSize
                          ? `↑ ${Math.round((estimatedSize / originalSize - 1) * 100)}% larger`
                          : '= same size'}
                    </span>
                  )}
                </div>
              )}

              {/* Dimension inputs */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 12, alignItems: 'end', marginTop: 20 }}>
                <div>
                  <label className="eyebrow" htmlFor="resize-w" style={{ display: 'block', marginBottom: 6 }}>Width (px)</label>
                  <input id="resize-w" className="input-base" type="number" min={1} value={widthInput} onChange={(e) => onWidthChange(e.target.value)} />
                </div>
                <button
                  onClick={() => setLockAspect(c => !c)}
                  className="btn btn-icon btn-secondary"
                  aria-label={lockAspect ? 'Unlock aspect ratio' : 'Lock aspect ratio'}
                  title={lockAspect ? 'Aspect ratio locked' : 'Aspect ratio unlocked'}
                  style={{ marginBottom: 1 }}
                >
                  {lockAspect ? '🔗' : '⛓️‍💥'}
                </button>
                <div>
                  <label className="eyebrow" htmlFor="resize-h" style={{ display: 'block', marginBottom: 6 }}>Height (px)</label>
                  <input id="resize-h" className="input-base" type="number" min={1} value={heightInput} onChange={(e) => onHeightChange(e.target.value)} />
                </div>
              </div>

              {/* Preset ratios */}
              <div style={{ marginTop: 18 }}>
                <label className="eyebrow" style={{ display: 'block', marginBottom: 8 }}>Aspect Ratio</label>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {RATIOS.map(r => (
                    <button key={r.label} className="btn btn-secondary btn-sm" onClick={() => applyRatio(r.w, r.h)}>
                      {r.label}
                    </button>
                  ))}
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => { setLockAspect(true); setWidth(naturalW); setHeight(naturalH); }}
                  >
                    ↺ Original
                  </button>
                </div>
              </div>

              {/* Format */}
              <div style={{ marginTop: 18 }}>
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

              <button
                className="btn btn-primary btn-block btn-lg"
                onClick={handleDownload}
                disabled={busy || width < 1 || height < 1}
                style={{ marginTop: 20 }}
              >
                <DownloadIcon size={18} /> {busy ? 'Processing…' : `Download ${width}×${height}${estimatedSize ? ` (${formatBytes(estimatedSize)})` : ''}`}
              </button>
            </div>
          )}

          <p className="text-muted" style={{ fontSize: 13, textAlign: 'center', marginTop: 28 }}>
            Want to crop into a shape? <a href="/editor" onClick={(e) => nav(e, '/editor')}>Open the Shape Editor →</a>
          </p>
        </div>
      </section>

      {/* SEO content section */}
      <section className="page-section" style={{ paddingTop: 40, borderTop: '1px solid var(--color-border)' }}>
        <div className="container-narrow">
          <h2 style={{ fontSize: 22, marginBottom: 16 }}>How to Resize an Image Online for Free</h2>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--color-text-muted)', marginBottom: 24 }}>
            Drop your image above, enter the exact pixel dimensions you need, and click Download. The aspect-ratio
            lock keeps proportions intact so nothing looks stretched. Everything runs in your browser — no
            uploads, no sign up, and no watermark on the result.
          </p>

          <h2 style={{ fontSize: 20, marginBottom: 12 }}>Resize an Image in Exact Pixels</h2>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--color-text-muted)', marginBottom: 12 }}>
            Type a width and height, or use the preset aspect-ratio buttons to fit common formats:
          </p>
          <ul style={{ fontSize: 15, lineHeight: 1.9, color: 'var(--color-text-muted)', marginBottom: 24, paddingLeft: 20 }}>
            <li><strong style={{ color: 'var(--color-text)' }}>1080 × 1080</strong> — Instagram square post</li>
            <li><strong style={{ color: 'var(--color-text)' }}>1200 × 630</strong> — Facebook / Open Graph share image</li>
            <li><strong style={{ color: 'var(--color-text)' }}>1920 × 1080</strong> — Full HD wallpaper or YouTube thumbnail</li>
            <li><strong style={{ color: 'var(--color-text)' }}>400 × 400</strong> — LinkedIn / Twitter profile picture</li>
            <li><strong style={{ color: 'var(--color-text)' }}>800 × 600</strong> — lightweight web image</li>
          </ul>

          <h2 style={{ fontSize: 20, marginBottom: 12 }}>Resize an Image to a Specific Size in KB</h2>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--color-text-muted)', marginBottom: 24 }}>
            Resize the pixel dimensions here first, then open the{' '}
            <a href="/tools/compress" onClick={(e) => nav(e, '/tools/compress')}>compress tool</a> and drag the
            quality slider until the live size estimate hits your target — 20 KB, 50 KB, 100 KB, or 200 KB.
            Combining resize + compress gives you the best quality at any file-size limit.
          </p>

          <h2 style={{ fontSize: 20, marginBottom: 12 }}>Resize Without Losing Quality</h2>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--color-text-muted)', marginBottom: 24 }}>
            Quality loss usually comes from upscaling a small image or over-compressing. To stay crisp:
          </p>
          <ul style={{ fontSize: 15, lineHeight: 1.9, color: 'var(--color-text-muted)', marginBottom: 24, paddingLeft: 20 }}>
            <li><strong style={{ color: 'var(--color-text)' }}>Scale down, not up</strong> — reducing dimensions stays sharp; enlarging a small source adds blur.</li>
            <li><strong style={{ color: 'var(--color-text)' }}>Use PNG or WebP</strong> for graphics and screenshots to avoid JPEG compression artifacts.</li>
            <li><strong style={{ color: 'var(--color-text)' }}>Resize once</strong> — repeated JPEG re-saves compound quality loss each time.</li>
          </ul>

          <h2 style={{ fontSize: 20, marginBottom: 12 }}>Frequently Asked Questions</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 32 }}>
            {[
              { q: 'Is this image resizer free with no sign up?', a: 'Yes — completely free. No account, no watermark, no email required. The tool works offline once the page has loaded.' },
              { q: 'Does my photo get uploaded to a server?', a: 'No. Resizing runs entirely in your browser using the HTML5 Canvas API. Your image stays on your device.' },
              { q: 'Can I resize a PNG without losing the transparent background?', a: 'Yes — choose PNG or WebP as the output format. Both preserve transparency. JPEG does not support transparency.' },
              { q: 'What is the maximum output resolution?', a: 'You can set a custom width or height up to 8000 px. For most use cases, 4000 px gives excellent print-quality results.' },
            ].map(({ q, a }) => (
              <div key={q} style={{ padding: '16px 20px', background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 12 }}>
                <p style={{ fontSize: 15, fontWeight: 600, marginBottom: 6 }}>{q}</p>
                <p style={{ fontSize: 14, color: 'var(--color-text-muted)', margin: 0, lineHeight: 1.6 }}>{a}</p>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a href="/tools/compress" className="btn btn-secondary" onClick={(e) => nav(e, '/tools/compress')}>Compress an Image →</a>
            <a href="/editor" className="btn btn-secondary" onClick={(e) => nav(e, '/editor')}>Crop into a Shape →</a>
            <a href="/blog/resize-image-online-free" className="btn btn-ghost" onClick={(e) => nav(e, '/blog/resize-image-online-free')}>Resize Guide →</a>
          </div>
        </div>
      </section>
    </main>
  );
}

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
