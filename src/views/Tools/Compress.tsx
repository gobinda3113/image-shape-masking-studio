import { useState, useEffect, useRef, useCallback } from 'react';
import { showToast, useDebouncedCallback, useMediaQuery } from '../../hooks';
import { navigateTo } from '../../nav';
import { ToastHost } from '../../components/ToastHost';
import { UploadIcon, DownloadIcon, CloseIcon } from '../../Icons';
import { useEncodeWorker } from '../../useEncodeWorker';
import {
  loadImageBlob, compressPng, detectInputFormat, computeFitRect, renderFittedCanvas,
  triggerDownload, formatBytes, MAX_FILE_SIZE,
} from '../../image-utils';

interface Props { onNavigate?: (r: string) => void; }

type OutFormat = 'jpeg' | 'webp' | 'png';

const FORMATS: { id: OutFormat; label: string; ext: string; mime: string }[] = [
  { id: 'jpeg', label: 'JPEG', ext: 'jpg', mime: 'image/jpeg' },
  { id: 'webp', label: 'WebP', ext: 'webp', mime: 'image/webp' },
  { id: 'png', label: 'PNG', ext: 'png', mime: 'image/png' },
];

const MAX_DIM = 8000;

export function CompressPage({ onNavigate }: Props) {
  const go = onNavigate ?? navigateTo;
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState('');
  const [originalSize, setOriginalSize] = useState(0);
  const [format, setFormat] = useState<OutFormat>('jpeg');
  const [quality, setQuality] = useState(80);
  const [downloaded, setDownloaded] = useState(false);
  const [showBackConfirm, setShowBackConfirm] = useState(false);
  const [estimatedSize, setEstimatedSize] = useState<number | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [busy, setBusy] = useState(false);

  const [naturalW, setNaturalW] = useState(0);
  const [naturalH, setNaturalH] = useState(0);
  const [width, setWidthState] = useState(0);
  const [height, setHeightState] = useState(0);
  const [widthInput, setWidthInput] = useState('');
  const [heightInput, setHeightInput] = useState('');
  const [aspectRatio, setAspectRatio] = useState(0);
  const [lockAspect, setLockAspect] = useState(true);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewUrlRef = useRef<string | null>(null);
  const estimateReqRef = useRef(0);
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

  // Render the source image onto a canvas at the chosen size and encode via WASM Web Worker.
  const encode = useCallback(async (): Promise<Blob | null> => {
    if (!img || width < 1 || height < 1) return null;
    const canvas = renderFittedCanvas(img, width, height, format === 'jpeg');
    if (!canvas) return null;

    if (format === 'png') {
      return workerEncode(canvas, 'png', quality, false)
        .catch(() => compressPng(canvas, quality));
    }
    const mime = format === 'jpeg' ? 'image/jpeg' : 'image/webp';
    return workerEncode(canvas, format, quality, false)
      .catch(() => new Promise<Blob | null>(res => canvas.toBlob(b => res(b), mime, quality / 100)));
  }, [img, width, height, format, quality, workerEncode]);

  const setWidth = useCallback((v: number) => { setWidthState(v); setWidthInput(String(v)); }, []);
  const setHeight = useCallback((v: number) => { setHeightState(v); setHeightInput(String(v)); }, []);

  const onWidthChange = useCallback((raw: string) => {
    setWidthInput(raw);
    const n = Number(raw);
    if (!isNaN(n) && n >= 1) {
      if (n > MAX_DIM) showToast(`Max size is ${MAX_DIM}px`, 'danger');
      const clamped = Math.min(n, MAX_DIM);
      setWidthState(clamped);
      setDownloaded(false);
      if (lockAspect && aspectRatio > 0) {
        const h = Math.max(1, Math.min(MAX_DIM, Math.round(clamped / aspectRatio)));
        setHeightState(h);
        setHeightInput(String(h));
      }
    }
  }, [lockAspect, aspectRatio]);

  const onHeightChange = useCallback((raw: string) => {
    setHeightInput(raw);
    const n = Number(raw);
    if (!isNaN(n) && n >= 1) {
      if (n > MAX_DIM) showToast(`Max size is ${MAX_DIM}px`, 'danger');
      const clamped = Math.min(n, MAX_DIM);
      setHeightState(clamped);
      setDownloaded(false);
      if (lockAspect && aspectRatio > 0) {
        const w = Math.max(1, Math.min(MAX_DIM, Math.round(clamped * aspectRatio)));
        setWidthState(w);
        setWidthInput(String(w));
      }
    }
  }, [lockAspect, aspectRatio]);

  const restoreWidth = useCallback(() => {
    setWidthInput(String(width));
  }, [width]);

  const restoreHeight = useCallback(() => {
    setHeightInput(String(height));
  }, [height]);

  const isMobile = useMediaQuery('(max-width: 560px)');

  const hasLetterbox = computeFitRect(naturalW, naturalH, width, height).hasPadding;

  useEffect(() => {
    if (format === 'jpeg' && hasLetterbox) {
      setFormat('png');
    }
  }, [hasLetterbox, format]);

  useEffect(() => {
    if (lockAspect && width > 0 && height > 0) {
      setAspectRatio(width / height);
    }
  }, [lockAspect]);

  // Live size estimate (debounced) + preview with stale-response cancellation
  const debouncedEstimate = useDebouncedCallback(() => {
    if (!img) return;
    const reqId = ++estimateReqRef.current;
    encode().then(blob => {
      if (!blob || reqId !== estimateReqRef.current) return;
      setEstimatedSize(blob.size);
      const nextUrl = URL.createObjectURL(blob);
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = nextUrl;
      setPreviewUrl(nextUrl);
    });
  }, 350);

  useEffect(() => {
    if (img) debouncedEstimate();
  }, [img, format, quality, width, height, debouncedEstimate]);

  // Cleanup preview URL on unmount
  useEffect(() => () => {
    estimateReqRef.current++;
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
      setEstimatedSize(null);
      setDownloaded(false);
      setNaturalW(loaded.naturalWidth);
      setNaturalH(loaded.naturalHeight);
      setWidth(loaded.naturalWidth);
      setHeight(loaded.naturalHeight);
      setAspectRatio(loaded.naturalWidth / loaded.naturalHeight);
      setLockAspect(true);
      setFormat(detectInputFormat(file.type));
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

  const reset = useCallback(() => {
    estimateReqRef.current++;
    setImg(null);
    setFileName('');
    setOriginalSize(0);
    setEstimatedSize(null);
    setDownloaded(false);
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
    setPreviewUrl(null);
  }, []);

  const handleDownload = useCallback(async () => {
    setBusy(true);
    try {
      const blob = await encode();
      if (!blob) { showToast('Compression failed', 'danger'); return; }
      const fmt = FORMATS.find(f => f.id === format)!;
      const base = fileName.replace(/\.[^.]+$/, '') || 'image';
      const dims = width !== naturalW || height !== naturalH ? `-${width}x${height}` : '';
      triggerDownload(blob, `changeimageshape.com-${base}${dims}-compressed.${fmt.ext}`);
      setDownloaded(true);
      showToast('Downloaded', 'success');
    } finally {
      setBusy(false);
    }
  }, [encode, format, fileName, width, height, naturalW, naturalH]);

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

  const savings = originalSize && estimatedSize != null
    ? Math.round((1 - estimatedSize / originalSize) * 100)
    : null;

  const nav = (e: React.MouseEvent, r: string) => { e.preventDefault(); go(r); };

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
            <div className="eyebrow" style={{ marginBottom: 8 }}>Free Tool · Client-side</div>
            <h1 className="display-md" style={{ marginBottom: 8 }}>Compress an Image Online</h1>
            <p className="text-muted" style={{ fontSize: 16 }}>
              Shrink JPEG, WebP, or PNG file size right in your browser. All processing stays local.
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

              {/* Before / after comparison */}
              <div style={isMobile ? { display: 'flex', gap: 8, marginTop: 6, flexWrap: 'wrap' } : { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 16 }}>
                <div style={isMobile ? { flex: 1, textAlign: 'center', padding: '6px 4px', minWidth: 90, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 8 } : { textAlign: 'center', padding: '14px 8px', background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 12 }}>
                  <div className="eyebrow">Original</div>
                  <div style={{ fontSize: 15, fontWeight: 700 }}>{formatBytes(originalSize)}</div>
                </div>
                <div style={isMobile ? { flex: 1, textAlign: 'center', padding: '6px 4px', minWidth: 90, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 8 } : { textAlign: 'center', padding: '14px 8px', background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 12 }}>
                  <div className="eyebrow">New Size</div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-accent)' }}>
                    {estimatedSize != null ? formatBytes(estimatedSize) : '…'}
                  </div>
                </div>
                <div style={isMobile ? { flex: 1, textAlign: 'center', padding: '6px 4px', minWidth: 90, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 8 } : { textAlign: 'center', padding: '14px 8px', background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 12 }}>
                  <div className="eyebrow">Changes</div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: savings != null ? (savings > 0 ? 'var(--color-success, #16a34a)' : savings < 0 ? 'var(--color-danger, #ef4444)' : 'var(--color-text)') : 'var(--color-text)' }}>
                    {savings != null ? `${savings > 0 ? '-' : '+'}${Math.abs(savings)}%` : '…'}
                  </div>
                </div>
              </div>

              {/* Controls */}
              <div style={{ marginTop: 4 }}>
                {/* Dimensions */}
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto minmax(0, 1fr)', gap: 6, alignItems: 'end', marginBottom: 4 }}>
                  <div style={{ minWidth: 0 }}>
                    <label className="eyebrow" htmlFor="c-w" style={{ display: 'block', marginBottom: 4 }}>Width (px)</label>
                    <input id="c-w" className="input-base" type="number" min={1} value={widthInput} onChange={(e) => onWidthChange(e.target.value)} onBlur={restoreWidth} style={{ minWidth: 0 }} />
                  </div>
                  <button
                    onClick={() => setLockAspect(c => !c)}
                    className="btn btn-icon btn-secondary"
                    aria-label={lockAspect ? 'Unlock aspect ratio' : 'Lock aspect ratio'}
                    style={{ marginBottom: 1 }}
                  >
                    <span style={{ fontSize: 22, lineHeight: 1 }}>{lockAspect ? '🔗' : '⛓️‍💥'}</span>
                  </button>
                  <div style={{ minWidth: 0 }}>
                    <label className="eyebrow" htmlFor="c-h" style={{ display: 'block', marginBottom: 4 }}>Height (px)</label>
                    <input id="c-h" className="input-base" type="number" min={1} value={heightInput} onChange={(e) => onHeightChange(e.target.value)} onBlur={restoreHeight} style={{ minWidth: 0 }} />
                  </div>
                </div>
                <div style={{ marginBottom: 4 }}>
                  <button className="btn btn-ghost btn-sm" onClick={() => { setLockAspect(true); setWidth(naturalW); setHeight(naturalH); }}>
                    ↺ Original
                  </button>
                </div>

                <div style={{ marginBottom: 4 }}>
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

                <div className="slider-row" style={{ marginBottom: 2 }}>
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
                    onChange={(e) => { setQuality(Number(e.target.value)); setDownloaded(false); }}
                    aria-label="Compression quality"
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>
                    <span>Decrease size</span>
                    <span>Increase size</span>
                  </div>
                </div>
                {format === 'png' && quality >= 99 && (
                  <p style={{ fontSize: 12, color: 'var(--color-text-muted)', margin: '4px 0 0', lineHeight: 1.4 }}>
                    PNG at 100 is lossless — file may be larger than original for photos. Lower quality quantizes colours to a smaller PNG palette for a smaller file.
                  </p>
                )}

                <button
                  className="btn btn-primary btn-block btn-lg"
                  onClick={handleDownload}
                  disabled={busy || width < 1 || height < 1}
                  style={{ marginTop: 4, minHeight: 40 }}
                >
                  <DownloadIcon size={18} /> {busy ? 'Processing…' : `Download ${width}×${height}`}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {!img && (
      <section className="page-section" style={{ paddingTop: 40, borderTop: '1px solid var(--color-border)' }}>
        <div className="container-narrow">
          <h2 style={{ fontSize: 22, marginBottom: 16 }}>How to Compress an Image Online for Free</h2>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--color-text-muted)', marginBottom: 24 }}>
            Drop your JPEG, WebP, or PNG onto the tool above, choose your output format, and drag the quality
            slider until the live "Compressed" size sits under your target. The preview updates in real time
            so you can judge quality before downloading. Your file never leaves
            your device.
          </p>

          <h2 style={{ fontSize: 20, marginBottom: 12 }}>Compress an Image to a Specific File Size (20KB, 50KB, 100KB, 200KB)</h2>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--color-text-muted)', marginBottom: 12 }}>
            Government forms, visa applications, passport portals, and job uploads often enforce strict caps like
            20 KB, 50 KB, 100 KB, or 200 KB. Pairing a sensible width downscale with the right format keeps skin tones
            and ID text crisp instead of crushing quality down to blocky artifacts:
          </p>
          <div className="table-wrap">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>Target Ceiling</th>
                  <th>Best Format</th>
                  <th>Suggested Max Width</th>
                  <th>Quality Slider</th>
                  <th>Common Portal Use</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Under 20 KB</strong></td>
                  <td>JPEG or WebP</td>
                  <td>300–500 px</td>
                  <td>45–60%</td>
                  <td>Scanned signatures, small portal avatars</td>
                </tr>
                <tr>
                  <td><strong>Under 50 KB</strong></td>
                  <td>JPEG</td>
                  <td>600–900 px</td>
                  <td>55–70%</td>
                  <td>Passport photos, exam &amp; job forms</td>
                </tr>
                <tr>
                  <td><strong>Under 100 KB</strong></td>
                  <td>WebP or JPEG</td>
                  <td>1000–1400 px</td>
                  <td>68–80%</td>
                  <td>Blog thumbnails, eCommerce cards</td>
                </tr>
                <tr>
                  <td><strong>Under 200 KB</strong></td>
                  <td>WebP or JPEG</td>
                  <td>1600–2000 px</td>
                  <td>78–88%</td>
                  <td>Hero banners, scanned PDF exhibits</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--color-text-muted)', marginBottom: 24 }}>
            For tight 20 KB or 50 KB targets on camera photos, adjust the Width input right in the compressor (or{' '}
            <a href="/tools/resize/" onClick={(e) => nav(e, '/tools/resize/')}>open the resize tool first</a>) — fewer
            pixels leaves far cleaner detail at any quality level. Sensitive IDs and documents process strictly locally
            via WebAssembly in your browser.
          </p>

          <h2 style={{ fontSize: 20, marginBottom: 12 }}>Compress an Image Without Losing Quality</h2>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--color-text-muted)', marginBottom: 24 }}>
            Use <strong>WebP at quality 75–85</strong> for the best balance of size and sharpness — WebP typically
            produces 25–34% smaller files than JPEG at equivalent visual quality. For photos that must stay
            as JPEG, quality 80 is a safe default. For logos and screenshots with flat colors, PNG re-encode
            at 100 quality keeps text and edges perfectly sharp.
          </p>

          <h2 style={{ fontSize: 20, marginBottom: 12 }}>Format-Specific Compression Tips</h2>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--color-text-muted)', marginBottom: 24 }}>
            Each format handles compression differently. Here is how to get the best results from each one:
          </p>
          <ul style={{ fontSize: 15, lineHeight: 1.9, color: 'var(--color-text-muted)', marginBottom: 24, paddingLeft: 20 }}>
             <li><strong style={{ color: 'var(--color-text)' }}>JPEG</strong> — best for photos with smooth gradients. Quality 70 preserves most detail while cutting file size by 60-80%. Avoid going below quality 30, which introduces visible block artifacts.</li>
             <li><strong style={{ color: 'var(--color-text)' }}>WebP</strong> — ideal for web use. Quality 75 matches JPEG quality 85 at roughly half the file size. Chrome, Firefox, Edge, and Safari all support WebP as of 2025.</li>
             <li><strong style={{ color: 'var(--color-text)' }}>PNG</strong> — use for screenshots, logos, and images with text. PNG uses lossless compression, so lowering quality has less effect. For flat-color graphics, PNG often beats JPEG and WebP in file size.</li>
           </ul>

          <h2 style={{ fontSize: 20, marginBottom: 12 }}>Frequently Asked Questions</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 32 }}>
            {[
              { q: 'Is this image compressor free?', a: 'Yes — completely free, no account or watermark required, and unlimited images.' },
              { q: 'Does my image get uploaded to a server?', a: 'No. Everything runs in your browser using the HTML5 Canvas API. Your image never leaves your device.' },
              { q: 'Which format gives the smallest file size?', a: 'WebP produces the smallest files for photos while keeping quality high. JPEG is the most compatible option for social media and email.' },
              { q: 'Can I compress a PNG without losing the transparent background?', a: 'Yes — select PNG or WebP as the output format. Both preserve transparency. JPEG removes transparency and replaces it with a white background.' },
              { q: 'What quality setting should I use for email attachments?', a: 'For email attachments, aim for 100-200 KB per image. Set quality to 60-75 for JPEG or 50-65 for WebP. Most email clients display images up to 1200 px wide. Resize to 1200 px on the longest side before compressing.' },
            ].map(({ q, a }) => (
              <div key={q} style={{ padding: '16px 20px', background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 12 }}>
                <p style={{ fontSize: 15, fontWeight: 600, marginBottom: 6 }}>{q}</p>
                <p style={{ fontSize: 14, color: 'var(--color-text-muted)', margin: 0, lineHeight: 1.6 }}>{a}</p>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a href="/tools/resize/" className="btn btn-secondary" onClick={(e) => nav(e, '/tools/resize/')}>Resize an Image →</a>
            <a href="/editor/" className="btn btn-secondary" onClick={(e) => nav(e, '/editor/')}>Crop into a Shape →</a>
            <a href="/learn/export-quality/" className="btn btn-ghost" onClick={(e) => nav(e, '/learn/export-quality/')}>Export &amp; Quality Guide →</a>
          </div>
        </div>
      </section>)}

      {showBackConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="leave-compress-title"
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
            <p id="leave-compress-title" style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>Leave the Compress tool?</p>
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
