import { useState, useEffect, useRef, useCallback } from 'react';
import { showToast, useMediaQuery } from '../../hooks';
import { navigateTo } from '../../nav';
import { ToastHost } from '../../components/ToastHost';
import { UploadIcon, DownloadIcon, CloseIcon } from '../../Icons';
import { useEncodeWorker } from '../../useEncodeWorker';
import {
  loadImageBlob, compressPng, detectInputFormat, computeFitRect, renderFittedCanvas,
  encodeCanvasAsSvgBlob, triggerDownload, formatBytes, MAX_FILE_SIZE,
} from '../../image-utils';

interface Props { onNavigate?: (r: string) => void; }

type OutFormat = 'png' | 'jpeg' | 'webp' | 'svg';

const FORMATS: { id: OutFormat; label: string; ext: string; mime: string }[] = [
  { id: 'png', label: 'PNG', ext: 'png', mime: 'image/png' },
  { id: 'jpeg', label: 'JPEG', ext: 'jpg', mime: 'image/jpeg' },
  { id: 'webp', label: 'WebP', ext: 'webp', mime: 'image/webp' },
  { id: 'svg', label: 'SVG', ext: 'svg', mime: 'image/svg+xml' },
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
  const go = onNavigate ?? navigateTo;
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState('');
  const [naturalW, setNaturalW] = useState(0);
  const [naturalH, setNaturalH] = useState(0);

  const [width, setWidthState] = useState(0);
  const [height, setHeightState] = useState(0);
  const [widthInput, setWidthInput] = useState('');
  const [heightInput, setHeightInput] = useState('');
  const [lockAspect, setLockAspect] = useState(true);
  const [downloaded, setDownloaded] = useState(false);
  const [showBackConfirm, setShowBackConfirm] = useState(false);
  const [format, setFormat] = useState<OutFormat>('png');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const [estimatedSize, setEstimatedSize] = useState<number | null>(null);
  const [originalSize, setOriginalSize] = useState<number>(0);
  const [originalBlob, setOriginalBlob] = useState<Blob | null>(null);
  const [originalFormat, setOriginalFormat] = useState<OutFormat>('png');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewUrlRef = useRef<string | null>(null);
  const isLeavingRef = useRef(false);
  const { encode: workerEncode } = useEncodeWorker();

  const hasUnsaved = Boolean(img && !downloaded);
  const hasUnsavedRef = useRef(hasUnsaved);
  hasUnsavedRef.current = hasUnsaved;

  useEffect(() => {
    if (!hasUnsaved) return;
    const handler = (e: BeforeUnloadEvent) => {
      if (isLeavingRef.current) return;
      e.preventDefault();
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [hasUnsaved]);

  useEffect(() => {
    if (!showBackConfirm) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setShowBackConfirm(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showBackConfirm]);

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

  // Render the resized image onto a canvas and encode via WASM Web Worker when needed
  const encode = useCallback(async (): Promise<Blob | null> => {
    if (!img || width < 1 || height < 1) return null;
    // If nothing changed, return the original file as-is
    if (width === naturalW && height === naturalH && format === originalFormat && originalBlob) {
      return originalBlob;
    }
    const canvas = renderFittedCanvas(img, width, height, format === 'jpeg');
    if (!canvas) return null;

    if (format === 'svg') {
      return encodeCanvasAsSvgBlob(canvas, width, height);
    }
    if (format === 'png') {
      return workerEncode(canvas, 'png', 100, true).catch(() => compressPng(canvas, 100, true));
    }
    const q = format === 'jpeg' ? 92 : 90;
    const mime = format === 'jpeg' ? 'image/jpeg' : 'image/webp';
    return workerEncode(canvas, format, q, false)
      .catch(() => new Promise<Blob | null>(res => canvas.toBlob(b => res(b), mime, q / 100)));
  }, [img, width, height, format, naturalW, naturalH, originalFormat, originalBlob, workerEncode]);

  // Update preview when dimensions/format change
  useEffect(() => {
    if (!img || width < 1 || height < 1) return;
    let cancelled = false;
    const t = setTimeout(() => {
      // If unchanged, just show original size without re-encoding for preview
      if (width === naturalW && height === naturalH && format === originalFormat && originalBlob) {
        if (!cancelled) {
          setEstimatedSize(originalBlob.size);
          const nextUrl = URL.createObjectURL(originalBlob);
          if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
          previewUrlRef.current = nextUrl;
          setPreviewUrl(nextUrl);
        }
        return;
      }
      encode().then(blob => {
        if (cancelled || !blob) return;
        setEstimatedSize(blob.size);
        const nextUrl = URL.createObjectURL(blob);
        if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
        previewUrlRef.current = nextUrl;
        setPreviewUrl(nextUrl);
      });
    }, 250);
    return () => { cancelled = true; clearTimeout(t); };
  }, [img, width, height, format, encode, naturalW, naturalH, originalFormat, originalBlob]);

  useEffect(() => () => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
  }, []);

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
      setDownloaded(false);
      setNaturalW(loaded.naturalWidth);
      setNaturalH(loaded.naturalHeight);
      setWidth(loaded.naturalWidth);
      setHeight(loaded.naturalHeight);
      setLockAspect(true);
      const detected = detectInputFormat(file.type);
      setFormat(detected);
      setOriginalFormat(detected);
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
      if (n > MAX_DIM) { showToast(`Max size is ${MAX_DIM}px`, 'danger'); }
      const clamped = Math.min(n, MAX_DIM);
      setWidthState(clamped);
      setDownloaded(false);
      if (lockAspect && width > 0 && height > 0) {
        const ratio = height / width;
        const h = Math.max(1, Math.min(MAX_DIM, Math.round(clamped * ratio)));
        setHeightState(h);
        setHeightInput(String(h));
      }
    }
  }, [lockAspect, width, height]);

  const hasLetterbox = computeFitRect(naturalW, naturalH, width, height).hasPadding;

  useEffect(() => {
    if (format === 'jpeg' && hasLetterbox) {
      setFormat('png');
    }
  }, [hasLetterbox, format]);

  const onHeightChange = useCallback((raw: string) => {
    setHeightInput(raw);
    const n = Number(raw);
    if (!isNaN(n) && n >= 1) {
      if (n > MAX_DIM) { showToast(`Max size is ${MAX_DIM}px`, 'danger'); }
      const clamped = Math.min(n, MAX_DIM);
      setHeightState(clamped);
      setDownloaded(false);
      if (lockAspect && width > 0 && height > 0) {
        const ratio = width / height;
        const w = Math.max(1, Math.min(MAX_DIM, Math.round(clamped * ratio)));
        setWidthState(w);
        setWidthInput(String(w));
      }
    }
  }, [lockAspect, width, height]);

  const restoreWidth = useCallback(() => {
    setWidthInput(String(width));
  }, [width]);

  const restoreHeight = useCallback(() => {
    setHeightInput(String(height));
  }, [height]);

  // Apply a preset aspect ratio — keep current width, derive height
  const applyRatio = useCallback((rw: number, rh: number) => {
    const base = width || naturalW;
    const h = Math.max(1, Math.min(MAX_DIM, Math.round(base * (rh / rw))));
    setWidth(base);
    setHeight(h);
    setWidthInput(String(base));
    setHeightInput(String(h));
    setDownloaded(false);
  }, [width, naturalW, setWidth, setHeight]);

  const reset = useCallback(() => {
    setImg(null);
    setFileName('');
    setDownloaded(false);
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
    setPreviewUrl(null);
  }, []);

  const isRatio916 = width > 0 && height > 0 && Math.abs(width / height - 9 / 16) < 0.01;
  const ratio916WidthExceeded = isRatio916 && width > 4500;

  const handleDownload = useCallback(async () => {
    setBusy(true);
    try {
      const blob = await encode();
      if (!blob) { showToast('Resize failed', 'danger'); return; }
      const fmt = FORMATS.find(f => f.id === format)!;
      const base = fileName.replace(/\.[^.]+$/, '') || 'image';
      triggerDownload(blob, `changeimageshape.com-${base}-${width}x${height}.${fmt.ext}`);
      setDownloaded(true);
      showToast('Downloaded', 'success');
    } finally {
      setBusy(false);
    }
  }, [encode, format, fileName, width, height]);

  const handleBackClick = useCallback(() => {
    if (!hasUnsavedRef.current) {
      isLeavingRef.current = true;
      go('/tools/');
    } else {
      setShowBackConfirm(true);
    }
  }, [go]);

  const confirmLeave = useCallback(() => {
    isLeavingRef.current = true;
    setShowBackConfirm(false);
    go('/tools/');
  }, [go]);

  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); go(r); };

  const isMobile = useMediaQuery('(max-width: 560px)');

   return (
    <>
      {img && <div style={{ position: 'fixed', inset: 0, zIndex: 9998, background: 'var(--color-bg)' }} />}
      <div style={img ? { position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', flexDirection: 'column', background: 'var(--color-bg)', overflowY: 'auto', overflowX: 'hidden' } : {}}>
        <main style={img ? { flex: '1 0 auto', display: 'flex', flexDirection: 'column' } : {}}>
          <section className="page-section" style={img ? { flex: 1, display: 'flex', flexDirection: 'column', padding: isMobile ? '14px 16px 24px' : '16px 20px 24px', boxSizing: 'border-box' } : { paddingBottom: 32 }}>
            <div className="container-narrow" style={img ? { flex: 1, display: 'flex', flexDirection: 'column', width: '100%', minWidth: 0 } : {}}>
              <div style={{ marginBottom: 4, marginLeft: -8 }}>
                <button className="btn btn-ghost btn-sm" onClick={handleBackClick}>
                  ← Back to Tools
                </button>
          </div>
          <div style={{ textAlign: 'center', marginBottom: img ? 0 : 28 }}>
            <div className="eyebrow" style={{ marginBottom: 8 }}>Free Tool · 100% Private</div>
            <h1 className="display-md" style={{ marginBottom: 8 }}>Resize an Image Online</h1>
            <p className="text-muted" style={{ fontSize: 16 }}>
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
              <p className="text-muted" style={{ fontSize: 14 }}>or click to browse · JPG, PNG, WebP · supports files up to 25 MB</p>
              <input ref={fileInputRef} type="file" accept="image/*" onChange={onFileInput} style={{ display: 'none' }} />
            </div>
          ) : (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4, gap: 8, minWidth: 0 }}>
                <span className="mono" style={{ fontSize: isMobile ? 11 : 13, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0, flex: 1 }}>
                  {fileName} · {naturalW}×{naturalH}
                </span>
                <button className="btn btn-secondary btn-sm" onClick={reset} aria-label="Remove image" style={{ flexShrink: 0, whiteSpace: 'nowrap', padding: isMobile ? '6px 10px' : undefined }}>
                  <CloseIcon size={14} /> Change
                </button>
              </div>

              <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'var(--color-bg-muted)', border: '1px solid var(--color-border)',
                borderRadius: 12, padding: 12, overflow: 'hidden', minHeight: isMobile ? 140 : 180 }}>
                {previewUrl && <img src={previewUrl} alt="Preview" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', borderRadius: 8 }} />}
{!previewUrl && <div style={{ aspectRatio: '16/9', width: '100%' }} />}
              </div>

              {/* File size info */}
              {estimatedSize !== null && (
                <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 8, fontSize: 12, flexWrap: 'wrap' }}>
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
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto minmax(0, 1fr)', gap: 8, alignItems: 'end', marginTop: 8 }}>
                  <div style={{ minWidth: 0 }}>
                    <label className="eyebrow" htmlFor="resize-w" style={{ display: 'block', marginBottom: 4 }}>Width (px)</label>
                    <input id="resize-w" className="input-base" type="number" min={1} value={widthInput} onChange={(e) => onWidthChange(e.target.value)} onBlur={restoreWidth} style={{ minWidth: 0 }} />
                    {ratio916WidthExceeded && (
                      <div style={{ color: 'var(--color-danger, #ef4444)', fontSize: 11, marginTop: 2 }}>Max 4500px for 9:16</div>
                    )}
                  </div>
                <button
                  onClick={() => setLockAspect(c => !c)}
                  className="btn btn-icon btn-secondary"
                  aria-label={lockAspect ? 'Unlock aspect ratio' : 'Lock aspect ratio'}
                  title={lockAspect ? 'Aspect ratio locked' : 'Aspect ratio unlocked'}
                  style={{ marginBottom: 1 }}
                >
                  <span style={{ fontSize: 22, lineHeight: 1 }}>{lockAspect ? '🔗' : '⛓️‍💥'}</span>
                </button>
                <div style={{ minWidth: 0 }}>
                  <label className="eyebrow" htmlFor="resize-h" style={{ display: 'block', marginBottom: 4 }}>Height (px)</label>
                  <input id="resize-h" className="input-base" type="number" min={1} value={heightInput} onChange={(e) => onHeightChange(e.target.value)} onBlur={restoreHeight} style={{ minWidth: 0 }} />
                </div>
              </div>

              {/* Preset ratios */}
              <div style={{ marginTop: 8 }}>
                <label className="eyebrow" style={{ display: 'block', marginBottom: 4 }}>Aspect Ratio</label>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {RATIOS.map(r => {
                    const ratio = height > 0 ? width / height : (naturalW / naturalH);
                    const target = r.w / r.h;
                    const active = Math.abs(ratio - target) < 0.01;
                    return (
                      <button key={r.label} className={`btn ${active ? 'btn-primary' : 'btn-secondary'} btn-sm`} onClick={() => applyRatio(r.w, r.h)}>
                        {r.label}
                      </button>
                    );
                  })}
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => { setLockAspect(true); setWidth(naturalW); setHeight(naturalH); }}
                  >
                    ↺ Original
                  </button>
                </div>
              </div>

              {/* Format */}
              <div style={{ marginTop: 8 }}>
                <label className="eyebrow" style={{ display: 'block', marginBottom: 4 }}>Format</label>
                <div style={{ display: 'flex', gap: 6, flexWrap: isMobile ? 'wrap' : undefined }}>
                  {FORMATS.filter(f => f.id !== 'jpeg' || !hasLetterbox).map(f => (
                    <button
                      key={f.id}
                      className={`btn ${format === f.id ? 'btn-primary' : 'btn-secondary'} btn-block`}
                      onClick={() => { setFormat(f.id); setDownloaded(false); }}
                      aria-pressed={format === f.id}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {ratio916WidthExceeded && (
                <div style={{ color: 'var(--color-danger, #ef4444)', fontSize: 13, marginTop: 8, textAlign: 'center' }}>
                  Cannot put more than 4500px width for 9:16 ratio — reduce width to download
                </div>
              )}

              <button
                className="btn btn-primary btn-block btn-lg"
                onClick={handleDownload}
                disabled={busy || width < 1 || height < 1 || ratio916WidthExceeded}
                style={{ marginTop: 8, minHeight: 44 }}
              >
                <DownloadIcon size={18} /> {busy ? 'Processing…' : ratio916WidthExceeded ? `Reduce width to download` : `Download ${width}×${height}`}
              </button>
            </div>
          )}
        </div>
      </section>

      {!img && (
      <section className="page-section" style={{ paddingTop: 40, borderTop: '1px solid var(--color-border)' }}>
        <div className="container-narrow">
          <h2 style={{ fontSize: 22, marginBottom: 16 }}>How to Resize an Image Online for Free</h2>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--color-text-muted)', marginBottom: 24 }}>
            Drop your image above, enter the exact pixel dimensions you need, and click Download. The aspect-ratio
            lock keeps proportions intact so nothing looks stretched. Everything runs in your browser.
          </p>

          <h2 style={{ fontSize: 20, marginBottom: 12 }}>Resize an Image in Exact Pixels</h2>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--color-text-muted)', marginBottom: 12 }}>
            Type a width and height, or use the preset aspect-ratio buttons to fit common formats:
          </p>
          <ul style={{ fontSize: 15, lineHeight: 1.9, color: 'var(--color-text-muted)', marginBottom: 24, paddingLeft: 20 }}>
             <li><strong style={{ color: 'var(--color-text)' }}>1080 × 1080</strong> — Instagram's native square size for feed posts</li>
             <li><strong style={{ color: 'var(--color-text)' }}>1200 × 630</strong> — standard Open Graph ratio for link previews</li>
             <li><strong style={{ color: 'var(--color-text)' }}>1920 × 1080</strong> — Full HD widescreen for wallpaper and YouTube</li>
             <li><strong style={{ color: 'var(--color-text)' }}>400 × 400</strong> — the recommended dimension for LinkedIn and X/Twitter avatars</li>
             <li><strong style={{ color: 'var(--color-text)' }}>800 × 600</strong> — lightweight web previews that load fast on any connection</li>
           </ul>

          <h2 style={{ fontSize: 20, marginBottom: 12 }}>Print-to-Pixel Conversion Table (300 DPI)</h2>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--color-text-muted)', marginBottom: 12 }}>
            Printers and photo labs ask for physical inches, while digital screens use pixels. Multiply print inches
            by <strong>300 DPI</strong> for lab-grade photo prints (or 150 DPI for wall posters viewed from a distance):
          </p>
          <div className="table-wrap">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>Print Size (Inches)</th>
                  <th>Aspect Ratio</th>
                  <th>Minimum (150 DPI)</th>
                  <th>Sharp Photo Lab (300 DPI)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>4 × 6 in</strong></td>
                  <td>2:3</td>
                  <td>600 × 900 px</td>
                  <td>1200 × 1800 px</td>
                </tr>
                <tr>
                  <td><strong>5 × 7 in</strong></td>
                  <td>5:7</td>
                  <td>750 × 1050 px</td>
                  <td>1500 × 2100 px</td>
                </tr>
                <tr>
                  <td><strong>8 × 10 in</strong></td>
                  <td>4:5</td>
                  <td>1200 × 1500 px</td>
                  <td>2400 × 3000 px</td>
                </tr>
                <tr>
                  <td><strong>US Letter (8.5 × 11 in)</strong></td>
                  <td>17:22</td>
                  <td>1275 × 1650 px</td>
                  <td>2550 × 3300 px</td>
                </tr>
                <tr>
                  <td><strong>A4 (8.3 × 11.7 in)</strong></td>
                  <td>1:1.414</td>
                  <td>1240 × 1754 px</td>
                  <td>2480 × 3508 px</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 style={{ fontSize: 20, marginBottom: 12 }}>Resize an Image to a Specific Size in KB</h2>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--color-text-muted)', marginBottom: 24 }}>
            Resize the pixel dimensions here first, then open the{' '}
            <a href="/tools/compress/" onClick={(e) => nav(e, '/tools/compress/')}>compress tool</a> and drag the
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

          <h2 style={{ fontSize: 20, marginBottom: 12 }}>Resize for Specific Platforms</h2>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--color-text-muted)', marginBottom: 24 }}>
            Each platform has recommended image dimensions for the best display quality:
          </p>
          <ul style={{ fontSize: 15, lineHeight: 1.9, color: 'var(--color-text-muted)', marginBottom: 24, paddingLeft: 20 }}>
             <li><strong style={{ color: 'var(--color-text)' }}>Instagram feed</strong> — 1080x1080 px for square, 1080x1350 px for portrait, 1080x566 px for landscape.</li>
             <li><strong style={{ color: 'var(--color-text)' }}>LinkedIn banner</strong> — 1584x396 px. Keep text and logos in the safe zone, which is the center 70% of the image.</li>
             <li><strong style={{ color: 'var(--color-text)' }}>YouTube thumbnail</strong> — 1280x720 px. Bold text and high-contrast subjects work best at this resolution.</li>
             <li><strong style={{ color: 'var(--color-text)' }}>X/Twitter post</strong> — 1600x800 px for single images. The 2:1 ratio prevents unwanted cropping in the timeline.</li>
             <li><strong style={{ color: 'var(--color-text)' }}>Shopify product</strong> — 2048x2048 px with a square aspect ratio to support the zoom feature.</li>
           </ul>

          <h2 style={{ fontSize: 20, marginBottom: 12 }}>Frequently Asked Questions</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 32 }}>
            {[
              { q: 'Is this image resizer free?', a: 'Yes — completely free. No account or watermark required. The tool works offline once the page has loaded.' },
              { q: 'Does my photo get uploaded to a server?', a: 'No. Resizing runs entirely in your browser using the HTML5 Canvas API. Your image stays on your device.' },
              { q: 'Can I resize a PNG without losing the transparent background?', a: 'Yes — choose PNG or WebP as the output format. Both preserve transparency. JPEG does not support transparency.' },
              { q: 'What is the maximum output resolution?', a: 'You can set a custom width or height up to 8000 px. For most use cases, 4000 px gives excellent print-quality results.' },
              { q: 'Can I resize multiple images at once?', a: 'This tool resizes one image at a time. For batch resizing, desktop image processors handle many files at once. This tool processes each image locally in your browser with zero server uploads.' },
            ].map(({ q, a }) => (
              <div key={q} style={{ padding: '16px 20px', background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 12 }}>
                <p style={{ fontSize: 15, fontWeight: 600, marginBottom: 6 }}>{q}</p>
                <p style={{ fontSize: 14, color: 'var(--color-text-muted)', margin: 0, lineHeight: 1.6 }}>{a}</p>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a href="/tools/compress/" className="btn btn-secondary" onClick={(e) => nav(e, '/tools/compress/')}>Compress an Image →</a>
            <a href="/editor/" className="btn btn-secondary" onClick={(e) => nav(e, '/editor/')}>Crop into a Shape →</a>
            <a href="/blog/3x4-and-passport-photo-crop-dimensions/" className="btn btn-ghost" onClick={(e) => nav(e, '/blog/3x4-and-passport-photo-crop-dimensions/')}>Passport &amp; 300 DPI Sizes →</a>
          </div>
        </div>
      </section>)}

      {showBackConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="leave-resize-title"
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(0,0,0,0.5)',
          }}
          onClick={() => setShowBackConfirm(false)}
        >
          <div style={{
            background: 'var(--color-bg-elevated)', borderRadius: 16, padding: 32,
            maxWidth: 380, width: '90%', textAlign: 'center',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          }} onClick={e => e.stopPropagation()}>
            <p id="leave-resize-title" style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>Leave the Resize tool?</p>
            <p className="text-muted" style={{ fontSize: 14, marginBottom: 24 }}>Changes will be lost.</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <button className="btn btn-secondary" onClick={() => setShowBackConfirm(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={confirmLeave}>Leave</button>
            </div>
          </div>
        </div>
      )}
      <ToastHost variant="corner" />
    </main>
      </div>
    </>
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
