import { useState, useEffect, useRef, useCallback } from 'react';
import { showToast } from '../../hooks';
import { UploadIcon, DownloadIcon, CloseIcon } from '../../Icons';
import { Breadcrumbs } from '../../components/Layout';
import {
  loadImageBlob, compressPng, triggerDownload, MAX_FILE_SIZE,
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
    return () => { document.getElementById(id)?.remove(); };
  }, []);

  const setWidth = useCallback((v: number) => { setWidthState(v); setWidthInput(String(v)); }, []);
  const setHeight = useCallback((v: number) => { setHeightState(v); setHeightInput(String(v)); }, []);

  // Render the resized image to a canvas
  const encode = useCallback(async (): Promise<Blob | null> => {
    if (!img || width < 1 || height < 1) return null;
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
    const mime = format === 'jpeg' ? 'image/jpeg' : 'image/webp';
    return new Promise(res => canvas.toBlob(b => res(b), mime, 0.92));
  }, [img, width, height, format]);

  // Update preview when dimensions/format change
  useEffect(() => {
    if (!img || width < 1 || height < 1) return;
    let cancelled = false;
    const t = setTimeout(() => {
      encode().then(blob => {
        if (cancelled || !blob) return;
        setPreviewUrl(prev => {
          if (prev) URL.revokeObjectURL(prev);
          return URL.createObjectURL(blob);
        });
      });
    }, 250);
    return () => { cancelled = true; clearTimeout(t); };
  }, [img, width, height, format, encode]);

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
      setNaturalW(loaded.naturalWidth);
      setNaturalH(loaded.naturalHeight);
      setWidth(loaded.naturalWidth);
      setHeight(loaded.naturalHeight);
      setLockAspect(true);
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
                <DownloadIcon size={18} /> {busy ? 'Processing…' : `Download ${width}×${height} Image`}
              </button>
            </div>
          )}

          <p className="text-muted" style={{ fontSize: 13, textAlign: 'center', marginTop: 28 }}>
            Want to crop into a shape? <a href="/editor" onClick={(e) => nav(e, '/editor')}>Open the Shape Editor →</a>
          </p>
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
