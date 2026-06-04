import { useState, useEffect, useRef, useCallback } from 'react';
import { SHAPES, SHAPE_CATEGORIES, getShapeById, generateBlobPath, type CategoryName } from '../shapes';
import { showToast, useMediaQuery, useDebouncedCallback } from '../hooks';
import {
  UploadIcon, DownloadIcon, PlusIcon, ZoomInIcon, ZoomOutIcon, FitIcon,
  ShapesIcon, SlidersIcon, SparklesIcon, ImageIcon, CloseIcon, CheckIcon,
} from '../Icons';

// ============================================
// TYPES
// ============================================
interface BgConfig {
  type: 'transparent' | 'solid' | 'gradient';
  color: string;
  color2: string;
  angle: number;
}

interface EffectConfig {
  border: boolean;
  borderSize: number;
  borderColor: string;
  shadow: boolean;
  shadowBlur: number;
  shadowColor: string;
  shadowOffsetX: number;
  shadowOffsetY: number;
  glow: boolean;
  glowSize: number;
  glowColor: string;
}

type FilterPresetId = 'none' | 'grayscale' | 'sepia' | 'vintage' | 'cool' | 'warm';

interface AdjustConfig {
  scale: number;       // 10-300 (percent)
  rotation: number;    // -180 to 180
  offsetX: number;     // -100 to 100 (% of canvas)
  offsetY: number;
  brightness: number;  // 0-200
  contrast: number;    // 0-200
  saturation: number;  // 0-200
  blur: number;        // 0-20
  filter: FilterPresetId;
}

interface FilterPreset {
  id: FilterPresetId;
  label: string;
  filter: string;
  overlay?: { color: string; alpha: number; mode: GlobalCompositeOperation };
  swatch: string;
}

const FILTER_PRESETS: FilterPreset[] = [
  { id: 'none',      label: 'Original',  filter: '',                                                                  swatch: 'linear-gradient(135deg, #d1d5db, #6b7280)' },
  { id: 'grayscale', label: 'B&W',       filter: 'grayscale(100%)',                                                   swatch: 'linear-gradient(135deg, #e5e7eb, #1f2937)' },
  { id: 'sepia',     label: 'Sepia',     filter: 'sepia(100%) contrast(95%) brightness(105%)',                        swatch: 'linear-gradient(135deg, #d6b178, #6b4423)' },
  { id: 'vintage',   label: 'Vintage',   filter: 'sepia(45%) contrast(85%) brightness(108%) saturate(80%)',           swatch: 'linear-gradient(135deg, #e8c39e, #8b6f47)' },
  { id: 'cool',      label: 'Cool',      filter: 'saturate(110%) brightness(98%)',
    overlay: { color: '#4a90e2', alpha: 0.28, mode: 'source-atop' as GlobalCompositeOperation },                      swatch: 'linear-gradient(135deg, #93c5fd, #1e40af)' },
  { id: 'warm',      label: 'Warm',      filter: 'saturate(110%) brightness(102%)',
    overlay: { color: '#ff7a3d', alpha: 0.28, mode: 'source-atop' as GlobalCompositeOperation },                      swatch: 'linear-gradient(135deg, #fdba74, #c2410c)' },
];

function getFilterPreset(id: FilterPresetId): FilterPreset {
  return FILTER_PRESETS.find(p => p.id === id) || FILTER_PRESETS[0];
}

interface ImageItem {
  id: string;
  name: string;
  src: string;          // object URL
  img: HTMLImageElement | null;
  shapeId: string;
  customSvgPath?: string;
  adjust: AdjustConfig;
  effects: EffectConfig;
  bg: BgConfig;
}

const DEFAULT_ADJUST: AdjustConfig = {
  scale: 100, rotation: 0, offsetX: 0, offsetY: 0,
  brightness: 100, contrast: 100, saturation: 100, blur: 0,
  filter: 'none',
};
const DEFAULT_EFFECTS: EffectConfig = {
  border: false, borderSize: 4, borderColor: '#ffffff',
  shadow: false, shadowBlur: 20, shadowColor: '#000000', shadowOffsetX: 0, shadowOffsetY: 8,
  glow: false, glowSize: 20, glowColor: '#fa5d29',
};
const DEFAULT_BG: BgConfig = {
  type: 'transparent', color: '#ffffff', color2: '#fa5d29', angle: 135,
};

const CANVAS_SIZE = 1000; // logical px (output)
const MAX_IMAGES = 5;

// ============================================
// HELPERS
// ============================================
function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Image failed to load'));
    img.src = src;
  });
}

function applyCustomSvgPath(rawPath: string, _ctx: CanvasRenderingContext2D, size: number): Path2D {
  try {
    const parsed = JSON.parse(rawPath);
    if (parsed._svgMeta) {
      const { vbX, vbY, vbW, vbH, d } = parsed;
      const scale = size / Math.max(vbW, vbH);
      const offsetX = (size - vbW * scale) / 2 - vbX * scale;
      const offsetY = (size - vbH * scale) / 2 - vbY * scale;
      const m = new DOMMatrix().translate(offsetX, offsetY).scale(scale, scale);
      const p = new Path2D();
      p.addPath(new Path2D(d), m);
      return p;
    }
  } catch {}
  try {
    const scale = size / 100;
    const m = new DOMMatrix().scale(scale, scale);
    const p = new Path2D();
    p.addPath(new Path2D(rawPath), m);
    return p;
  } catch {
    const r = size / 2;
    const p = new Path2D();
    p.addPath(new Path2D(`M${r},0 A${r},${r} 0 1,0 ${r},${size} A${r},${r} 0 1,0 ${r},0 Z`));
    return p;
  }
}

// Override renderer to use custom svg path when needed
function renderItem(item: ImageItem, ctx: CanvasRenderingContext2D, size: number) {
  ctx.save();
  ctx.clearRect(0, 0, size, size);

  // BG
  if (item.bg.type === 'solid') {
    ctx.fillStyle = item.bg.color;
    ctx.fillRect(0, 0, size, size);
  } else if (item.bg.type === 'gradient') {
    const rad = (item.bg.angle * Math.PI) / 180;
    const x1 = size / 2 - Math.cos(rad) * size / 2;
    const y1 = size / 2 - Math.sin(rad) * size / 2;
    const x2 = size / 2 + Math.cos(rad) * size / 2;
    const y2 = size / 2 + Math.sin(rad) * size / 2;
    const grad = ctx.createLinearGradient(x1, y1, x2, y2);
    grad.addColorStop(0, item.bg.color);
    grad.addColorStop(1, item.bg.color2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  if (!item.img) { ctx.restore(); return; }

  // Build path
  let path: Path2D;
  if (item.shapeId === 'custom' && item.customSvgPath) {
    path = applyCustomSvgPath(item.customSvgPath, ctx, size);
  } else {
    const shape = getShapeById(item.shapeId);
    if (!shape) { ctx.restore(); return; }
    path = applyCustomSvgPath(shape.path, ctx, size);
  }

  // Shadow
  if (item.effects.shadow) {
    ctx.save();
    ctx.shadowColor = item.effects.shadowColor;
    ctx.shadowBlur = item.effects.shadowBlur;
    ctx.shadowOffsetX = item.effects.shadowOffsetX;
    ctx.shadowOffsetY = item.effects.shadowOffsetY;
    ctx.fillStyle = '#000';
    ctx.fill(path);
    ctx.restore();
  }

  // Glow
  if (item.effects.glow) {
    ctx.save();
    ctx.shadowColor = item.effects.glowColor;
    ctx.shadowBlur = item.effects.glowSize;
    ctx.fillStyle = item.effects.glowColor;
    ctx.fill(path);
    ctx.shadowBlur = item.effects.glowSize * 1.5;
    ctx.fill(path);
    ctx.restore();
  }

  // Clip + draw image
  ctx.save();
  ctx.clip(path);

  const preset = getFilterPreset(item.adjust.filter);
  const filters: string[] = [];
  if (item.adjust.brightness !== 100) filters.push(`brightness(${item.adjust.brightness}%)`);
  if (item.adjust.contrast !== 100) filters.push(`contrast(${item.adjust.contrast}%)`);
  if (item.adjust.saturation !== 100) filters.push(`saturate(${item.adjust.saturation}%)`);
  if (item.adjust.blur > 0) filters.push(`blur(${item.adjust.blur}px)`);
  if (preset.filter) filters.push(preset.filter);
  ctx.filter = filters.length ? filters.join(' ') : 'none';

  const img = item.img;
  const baseScale = Math.max(size / img.width, size / img.height);
  const userScale = item.adjust.scale / 100;
  const finalScale = baseScale * userScale;
  const drawW = img.width * finalScale;
  const drawH = img.height * finalScale;
  const cx = size / 2 + (item.adjust.offsetX / 100) * (size / 2);
  const cy = size / 2 + (item.adjust.offsetY / 100) * (size / 2);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((item.adjust.rotation * Math.PI) / 180);
  ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
  ctx.restore();

  // Color overlay for warm/cool tints (paints only over existing pixels in clipped area)
  if (preset.overlay) {
    ctx.filter = 'none';
    ctx.globalCompositeOperation = preset.overlay.mode;
    ctx.globalAlpha = preset.overlay.alpha;
    ctx.fillStyle = preset.overlay.color;
    ctx.fillRect(0, 0, size, size);
  }

  ctx.restore();

  // Border
  if (item.effects.border) {
    ctx.save();
    ctx.strokeStyle = item.effects.borderColor;
    ctx.lineWidth = item.effects.borderSize;
    ctx.lineJoin = 'round';
    ctx.stroke(path);
    ctx.restore();
  }

  ctx.restore();
}

// ============================================
// EDITOR COMPONENT
// ============================================
type MobileTab = 'shapes' | 'adjust' | 'effects' | 'bg' | 'export';

export function EditorPage() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [shapeCat, setShapeCat] = useState<CategoryName>('Popular');
  const [zoom, setZoom] = useState(1);
  const [exportFormat, setExportFormat] = useState<'png' | 'webp' | 'jpeg' | 'svg'>('png');
  const [exportQuality, setExportQuality] = useState(92);
  const [exportMultiplier, setExportMultiplier] = useState(1);
  const [exportSizeEstimate, setExportSizeEstimate] = useState<string>('—');
  const [isDragging, setIsDragging] = useState(false);
  const [imgDragging, setImgDragging] = useState(false);
  const [mobileTab, setMobileTab] = useState<MobileTab | null>(null);
  const [sheetCompact, setSheetCompact] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);
  const exportPreviewRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null);

  const isMobile = useMediaQuery('(max-width: 1024px)');

  // Track wrap size for responsive canvas
  const [wrapSize, setWrapSize] = useState({ w: 600, h: 600 });
  useEffect(() => {
    const wrap = canvasWrapRef.current;
    if (!wrap) return;
    const ro = new ResizeObserver((entries) => {
      const e = entries[0];
      setWrapSize({ w: e.contentRect.width, h: e.contentRect.height });
    });
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);

  // Active image
  const active = images.find(i => i.id === activeId) || null;

  // ============================================
  // FILE HANDLING
  // ============================================
  const imagesLenRef = useRef(images.length);
  imagesLenRef.current = images.length;

  const addFiles = useCallback(async (files: FileList | File[]) => {
    const arr = Array.from(files);
    let added = 0;
    for (const file of arr) {
      if (imagesLenRef.current + added >= MAX_IMAGES) {
        showToast(`Max ${MAX_IMAGES} images. Remove one to add more.`, 'danger');
        break;
      }
      if (!file.type.startsWith('image/')) {
        showToast(`"${file.name}" is not an image.`, 'danger');
        continue;
      }

      if (file.size > 25 * 1024 * 1024) {
        showToast(`"${file.name}" is over 25 MB.`, 'danger');
        continue;
      }
      const url = URL.createObjectURL(file);
      try {
        const img = await loadImage(url);
        const item: ImageItem = {
          id: `img-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          name: file.name,
          src: url,
          img,
          shapeId: 'circle',
          adjust: { ...DEFAULT_ADJUST },
          effects: { ...DEFAULT_EFFECTS },
          bg: { ...DEFAULT_BG },
        };
        setImages(prev => {
          const next = [...prev, item];
          if (!activeId) setActiveId(item.id);
          return next;
        });
        added++;
      } catch (e) {
        URL.revokeObjectURL(url);
        showToast(`Failed to load "${file.name}"`, 'danger');
      }
    }
    if (added > 0) showToast(`Added ${added} image${added === 1 ? '' : 's'}`, 'success');
  }, [activeId]);

  const removeImage = useCallback((id: string) => {
    setImages(prev => {
      const item = prev.find(i => i.id === id);
      if (item) URL.revokeObjectURL(item.src);
      const next = prev.filter(i => i.id !== id);
      if (activeId === id) setActiveId(next[0]?.id || null);
      return next;
    });
  }, [activeId]);

  // Cleanup blob URLs on unmount — track via ref so cleanup sees current images
  const imagesRef = useRef(images);
  imagesRef.current = images;
  useEffect(() => {
    return () => { imagesRef.current.forEach(i => URL.revokeObjectURL(i.src)); };
  }, []);

  // ============================================
  // UPDATE HELPERS
  // ============================================
  const updateActive = useCallback((patch: Partial<ImageItem>) => {
    if (!activeId) return;
    setImages(prev => prev.map(i => i.id === activeId ? { ...i, ...patch } : i));
  }, [activeId]);

  const updateAdjust = useCallback((patch: Partial<AdjustConfig>) => {
    if (!activeId) return;
    setImages(prev => prev.map(i => i.id === activeId ? { ...i, adjust: { ...i.adjust, ...patch } } : i));
  }, [activeId]);

  const updateEffects = useCallback((patch: Partial<EffectConfig>) => {
    if (!activeId) return;
    setImages(prev => prev.map(i => i.id === activeId ? { ...i, effects: { ...i.effects, ...patch } } : i));
  }, [activeId]);

  const updateBg = useCallback((patch: Partial<BgConfig>) => {
    if (!activeId) return;
    setImages(prev => prev.map(i => i.id === activeId ? { ...i, bg: { ...i.bg, ...patch } } : i));
  }, [activeId]);

  // ============================================
  // RENDER LOOPS
  // ============================================
  // Main canvas render
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = CANVAS_SIZE;
    canvas.height = CANVAS_SIZE;
    if (active) {
      renderItem(active, ctx, CANVAS_SIZE);
    } else {
      ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    }
  }, [active]);

  // Preview thumbnail (mobile modal)
  const updatePreview = useCallback(() => {
    const c = previewCanvasRef.current;
    if (!c || !active) return;
    c.width = 200;
    c.height = 200;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    renderItem(active, ctx, 200);
  }, [active]);

  useEffect(() => {
    updatePreview();
  }, [active, updatePreview]);

  // Export preview
  const debouncedUpdateExportPreview = useDebouncedCallback(() => {
    const c = exportPreviewRef.current;
    if (!c || !active) return;
    c.width = 240;
    c.height = 240;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    renderItem(active, ctx, 240);

    // Estimate size
    const fullSize = CANVAS_SIZE * exportMultiplier;
    if (exportFormat === 'svg') {
      const stmp = document.createElement('canvas');
      stmp.width = Math.min(fullSize, 400);
      stmp.height = Math.min(fullSize, 400);
      const sctx = stmp.getContext('2d');
      if (sctx) {
        renderItem(active, sctx, stmp.width);
        const dataUrl = stmp.toDataURL('image/png');
        let pathD = '';
        if (active.shapeId === 'custom' && active.customSvgPath) {
          try {
            const parsed = JSON.parse(active.customSvgPath);
            pathD = parsed._svgMeta ? parsed.d : active.customSvgPath;
          } catch { pathD = active.customSvgPath; }
        } else {
          const s = getShapeById(active.shapeId);
          pathD = s?.path || '';
        }
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${stmp.width} ${stmp.height}">` +
          `<clipPath id="m"><path d="${pathD}" transform="scale(${stmp.width / 100})"/></clipPath>` +
          `<image href="${dataUrl}" width="${stmp.width}" height="${stmp.height}" clip-path="url(#m)"/></svg>`;
        const ratio = (fullSize / stmp.width) ** 2;
        const estBytes = new Blob([svg]).size * ratio;
        setExportSizeEstimate(formatBytes(estBytes));
      }
    } else {
      const tmp = document.createElement('canvas');
      tmp.width = Math.min(fullSize, 800);
      tmp.height = Math.min(fullSize, 800);
      const tctx = tmp.getContext('2d');
      if (tctx) {
        renderItem(active, tctx, tmp.width);
        const q = exportQuality / 100;
        // For PNG with quality < 100, simulate via JPEG re-encode
        const fmt = exportFormat === 'png' && exportQuality < 100 ? 'jpeg' : exportFormat;
        const dataUrl = tmp.toDataURL(`image/${fmt}`, fmt === 'jpeg' ? q : undefined);
        const bytes = Math.round((dataUrl.length - 22) * 0.75);
        const ratio = (fullSize / tmp.width) ** 2;
        const estBytes = bytes * ratio;
        setExportSizeEstimate(formatBytes(estBytes));
      }
    }
  }, 150);

  useEffect(() => {
    debouncedUpdateExportPreview();
  }, [active, exportFormat, exportQuality, exportMultiplier, debouncedUpdateExportPreview]);

  // ============================================
  // CANVAS INTERACTION (drag image)
  // ============================================
  const handleCanvasPointerDown = useCallback((e: React.PointerEvent) => {
    if (!active) return;
    e.preventDefault();
    setImgDragging(true);
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  }, [active]);

  const handleCanvasPointerMove = useCallback((e: React.PointerEvent) => {
    if (!imgDragging || !active) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const last = lastPointerRef.current;
    if (!last) return;
    const dx = ((e.clientX - last.x) / rect.width) * 100 * 2;
    const dy = ((e.clientY - last.y) / rect.height) * 100 * 2;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    updateAdjust({
      offsetX: Math.max(-100, Math.min(100, active.adjust.offsetX + dx)),
      offsetY: Math.max(-100, Math.min(100, active.adjust.offsetY + dy)),
    });
  }, [imgDragging, active, updateAdjust]);

  const handleCanvasPointerUp = useCallback((e: React.PointerEvent) => {
    setImgDragging(false);
    (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
  }, []);

  // Canvas zoom (wheel + pinch) — preventDefault so page doesn't zoom
  useEffect(() => {
    const wrap = canvasWrapRef.current;
    if (!wrap) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = -e.deltaY * 0.001;
      setZoom(z => Math.max(0.2, Math.min(3, z + delta)));
    };

    wrap.addEventListener('wheel', onWheel, { passive: false });
    return () => wrap.removeEventListener('wheel', onWheel);
  }, []);

  // Drop zone
  const onDropFiles = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
  }, [addFiles]);

  // ============================================
  // EXPORT
  // ============================================
  const downloadCurrent = useCallback(async () => {
    if (!active) return;
    const size = CANVAS_SIZE * exportMultiplier;

    if (exportFormat === 'svg') {
      // Build an SVG that embeds the rendered raster
      const tmp = document.createElement('canvas');
      tmp.width = size; tmp.height = size;
      const tctx = tmp.getContext('2d');
      if (!tctx) return;
      renderItem(active, tctx, size);
      const dataUrl = tmp.toDataURL('image/png');
      // Get path
      let pathD = '';
      if (active.shapeId === 'custom' && active.customSvgPath) {
        try {
          const parsed = JSON.parse(active.customSvgPath);
          if (parsed._svgMeta) { pathD = parsed.d; }
          else { pathD = active.customSvgPath; }
        } catch {
          pathD = active.customSvgPath;
        }
      } else {
        const s = getShapeById(active.shapeId);
        pathD = s?.path || '';
      }
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
  <defs><clipPath id="m"><path d="${pathD}" transform="scale(${size / 100})"/></clipPath></defs>
  <image href="${dataUrl}" width="${size}" height="${size}" clip-path="url(#m)"/>
</svg>`;
      const blob = new Blob([svg], { type: 'image/svg+xml' });
      triggerDownload(blob, `${active.name.replace(/\.[^.]+$/, '')}-mask.svg`);
      showToast('SVG exported', 'success');
      return;
    }

    const tmp = document.createElement('canvas');
    tmp.width = size; tmp.height = size;
    const tctx = tmp.getContext('2d');
    if (!tctx) return;
    renderItem(active, tctx, size);

    const doExport = (canvas: HTMLCanvasElement, ext: string) => {
      canvas.toBlob((blob) => {
        if (!blob) { showToast('Export failed', 'danger'); return; }
        triggerDownload(blob, `${active.name.replace(/\.[^.]+$/, '')}-mask.${ext}`);
        showToast(`${exportFormat.toUpperCase()} exported`, 'success');
      }, `image/${exportFormat === 'jpeg' ? 'jpeg' : exportFormat}`);
    };

    if (exportFormat === 'png' && exportQuality < 100) {
      const q = exportQuality / 100;
      tmp.toBlob((jpegBlob) => {
        if (!jpegBlob) { showToast('Export failed', 'danger'); return; }
        const img = new Image();
        const url = URL.createObjectURL(jpegBlob);
        img.onload = () => {
          URL.revokeObjectURL(url);
          const pngCanvas = document.createElement('canvas');
          pngCanvas.width = size; pngCanvas.height = size;
          const pctx = pngCanvas.getContext('2d');
          if (!pctx) return;
          pctx.drawImage(img, 0, 0);
          doExport(pngCanvas, 'png');
        };
        img.src = url;
      }, 'image/jpeg', q);
    } else {
      doExport(tmp, exportFormat === 'jpeg' ? 'jpg' : exportFormat);
    }
  }, [active, exportFormat, exportQuality, exportMultiplier]);

  const downloadAllAsZip = useCallback(async () => {
    if (images.length === 0) return;
    try {
      const JSZip = (await import('jszip')).default;
      const zip = new JSZip();
      const size = CANVAS_SIZE * exportMultiplier;
      const actualFormat = exportFormat === 'svg' ? 'png' : exportFormat;
      const mime = `image/${actualFormat}`;
      const q = exportFormat === 'jpeg' || exportFormat === 'webp' ? exportQuality / 100 : undefined;
      const ext = actualFormat === 'jpeg' ? 'jpg' : actualFormat;

      for (let i = 0; i < images.length; i++) {
        const item = images[i];
        const tmp = document.createElement('canvas');
        tmp.width = size; tmp.height = size;
        const tctx = tmp.getContext('2d');
        if (!tctx) continue;
        renderItem(item, tctx, size);
        const blob: Blob | null = await new Promise(res => tmp.toBlob(b => res(b), mime, q));
        if (blob) {
          const safeName = item.name.replace(/\.[^.]+$/, '').replace(/[^\w\-]+/g, '_') || `image-${i + 1}`;
          zip.file(`${safeName}-mask.${ext}`, blob);
        }
      }
      const out = await zip.generateAsync({ type: 'blob' });
      triggerDownload(out, `shape-export-${Date.now()}.zip`);
      showToast(`Exported ${images.length} images as ZIP`, 'success');
    } catch (e) {
      console.error(e);
      showToast('ZIP export failed', 'danger');
    }
  }, [images, exportFormat, exportQuality, exportMultiplier]);

  // ============================================
  // TEMPLATE LOADING (from URL hash query, once)
  // ============================================
  const templateApplied = useRef(false);
  useEffect(() => {
    if (templateApplied.current || !active) return;
    const params = new URLSearchParams(window.location.search);
    const shape = params.get('shape');
    const bg = params.get('bg');
    const color = params.get('color');
    const color2 = params.get('color2');
    if (shape || bg || color) {
      templateApplied.current = true;
      const patch: Partial<ImageItem> = {};
      if (shape && getShapeById(shape)) patch.shapeId = shape;
      const bgPatch: Partial<BgConfig> = {};
      if (bg === 'solid' || bg === 'gradient' || bg === 'transparent') bgPatch.type = bg;
      if (color) bgPatch.color = color;
      if (color2) bgPatch.color2 = color2;
      if (Object.keys(patch).length) updateActive(patch);
      if (Object.keys(bgPatch).length) updateBg(bgPatch);
      window.location.hash = '/editor';
    }
  }, [active, updateActive, updateBg]);

  // ============================================
  // RANDOM BLOB
  // ============================================
  const randomBlob = useCallback(() => {
    if (!active) { showToast('Add an image first', 'info'); return; }
    const path = generateBlobPath(Math.floor(Math.random() * 1e6));
    updateActive({ shapeId: 'custom', customSvgPath: path });
    showToast('Random blob generated', 'success');
  }, [active, updateActive]);

  // ============================================
  // Auto-close mobile sheet on shape select
  // ============================================
  const applyShape = useCallback((shapeId: string) => {
    updateActive({ shapeId, customSvgPath: undefined });
    if (isMobile) {
      setTimeout(() => setMobileTab(null), 300);
    }
  }, [updateActive, isMobile]);

  // ============================================
  // RESET
  // ============================================
  const resetActive = useCallback(() => {
    if (!active) return;
    updateActive({
      adjust: { ...DEFAULT_ADJUST },
      effects: { ...DEFAULT_EFFECTS },
      bg: { ...DEFAULT_BG },
    });
    showToast('Reset to defaults', 'info');
  }, [active, updateActive]);

  // ============================================
  // RENDER PANELS (reusable)
  // ============================================
  const shapesPanel = (
    <div>
      <div className="cat-tabs">
        {SHAPE_CATEGORIES.map(c => (
          <button key={c} className={`cat-tab ${shapeCat === c ? 'active' : ''}`} onClick={() => setShapeCat(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="shape-grid">
        {SHAPES.filter(s => s.category === shapeCat).map(s => (
          <button
            key={s.id}
            className={`shape-item ${active?.shapeId === s.id ? 'active' : ''}`}
            onClick={() => applyShape(s.id)}
            title={s.name}
            aria-label={`Apply ${s.name} shape`}
          >
            <svg viewBox="0 0 100 100"><path d={s.path} fill="currentColor" /></svg>
          </button>
        ))}
      </div>

      <hr className="divider" />
      <div className="panel-section-title">Generate</div>
      <button className="btn btn-secondary btn-block btn-sm" onClick={randomBlob}>
        🎲 Random Blob
      </button>

    </div>
  );

  const adjustPanel = active ? (
    <div>
      <SliderRow label="Scale" value={active.adjust.scale} min={10} max={300} unit="%" onChange={(v) => updateAdjust({ scale: v })} />
      <SliderRow label="Rotation" value={active.adjust.rotation} min={-180} max={180} unit="°" onChange={(v) => updateAdjust({ rotation: v })} />
      <SliderRow label="Offset X" value={active.adjust.offsetX} min={-100} max={100} unit="%" onChange={(v) => updateAdjust({ offsetX: v })} />
      <SliderRow label="Offset Y" value={active.adjust.offsetY} min={-100} max={100} unit="%" onChange={(v) => updateAdjust({ offsetY: v })} />
      <hr className="divider" />
      <div className="panel-section-title">Filter presets</div>
      <div className="filter-presets">
        {FILTER_PRESETS.map(p => (
          <button
            key={p.id}
            type="button"
            className={`filter-preset ${active.adjust.filter === p.id ? 'active' : ''}`}
            onClick={() => updateAdjust({ filter: p.id })}
            aria-pressed={active.adjust.filter === p.id}
            aria-label={`Apply ${p.label} filter`}
            title={p.label}
          >
            <span className="filter-preset-swatch" style={{ background: p.swatch }} aria-hidden="true" />
            <span className="filter-preset-label">{p.label}</span>
          </button>
        ))}
      </div>
      <hr className="divider" />
      <div className="panel-section-title">Image filters</div>
      <SliderRow label="Brightness" value={active.adjust.brightness} min={0} max={200} unit="%" onChange={(v) => updateAdjust({ brightness: v })} />
      <SliderRow label="Contrast" value={active.adjust.contrast} min={0} max={200} unit="%" onChange={(v) => updateAdjust({ contrast: v })} />
      <SliderRow label="Saturation" value={active.adjust.saturation} min={0} max={200} unit="%" onChange={(v) => updateAdjust({ saturation: v })} />
      <SliderRow label="Blur" value={active.adjust.blur} min={0} max={20} step={0.5} unit="px" onChange={(v) => updateAdjust({ blur: v })} />

      <hr className="divider" />
      <button className="btn btn-secondary btn-block btn-sm" onClick={resetActive}>Reset all</button>
    </div>
  ) : <EmptyState />;

  const effectsPanel = active ? (
    <div>
      <ToggleRow label="Border" checked={active.effects.border} onChange={(v) => updateEffects({ border: v })} />
      {active.effects.border && (
        <>
          <SliderRow label="Width" value={active.effects.borderSize} min={1} max={30} unit="px" onChange={(v) => updateEffects({ borderSize: v })} />
          <ColorRow label="Color" value={active.effects.borderColor} onChange={(v) => updateEffects({ borderColor: v })} />
        </>
      )}
      <hr className="divider" />
      <ToggleRow label="Shadow" checked={active.effects.shadow} onChange={(v) => updateEffects({ shadow: v })} />
      {active.effects.shadow && (
        <>
          <SliderRow label="Blur" value={active.effects.shadowBlur} min={0} max={80} unit="px" onChange={(v) => updateEffects({ shadowBlur: v })} />
          <SliderRow label="Offset X" value={active.effects.shadowOffsetX} min={-40} max={40} unit="px" onChange={(v) => updateEffects({ shadowOffsetX: v })} />
          <SliderRow label="Offset Y" value={active.effects.shadowOffsetY} min={-40} max={40} unit="px" onChange={(v) => updateEffects({ shadowOffsetY: v })} />
          <ColorRow label="Color" value={active.effects.shadowColor} onChange={(v) => updateEffects({ shadowColor: v })} />
        </>
      )}
      <hr className="divider" />
      <ToggleRow label="Glow" checked={active.effects.glow} onChange={(v) => updateEffects({ glow: v })} />
      {active.effects.glow && (
        <>
          <SliderRow label="Size" value={active.effects.glowSize} min={0} max={80} unit="px" onChange={(v) => updateEffects({ glowSize: v })} />
          <ColorRow label="Color" value={active.effects.glowColor} onChange={(v) => updateEffects({ glowColor: v })} />
        </>
      )}
    </div>
  ) : <EmptyState />;

  const bgPanel = active ? (
    <div>
      <div className="format-grid">
        {(['transparent', 'solid', 'gradient'] as const).map(t => (
          <button
            key={t}
            className={`format-pill ${active.bg.type === t ? 'active' : ''}`}
            onClick={() => updateBg({ type: t })}
            style={{ gridColumn: 'span 4', width: 'auto' }}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>
      {active.bg.type !== 'transparent' && (
        <>
          <hr className="divider" />
          <ColorRow label="Color" value={active.bg.color} onChange={(v) => updateBg({ color: v })} />
          {active.bg.type === 'gradient' && (
            <>
              <ColorRow label="To" value={active.bg.color2} onChange={(v) => updateBg({ color2: v })} />
              <SliderRow label="Angle" value={active.bg.angle} min={0} max={360} unit="°" onChange={(v) => updateBg({ angle: v })} />
            </>
          )}
        </>
      )}
    </div>
  ) : <EmptyState />;

  const exportPanel = active ? (
    <div>
      <div className="preview-tile" style={{ marginBottom: 16 }}>
        <div className="thumb">
          <canvas ref={exportPreviewRef} aria-label="Export preview" />
        </div>
        <div className="meta">
          <span>{CANVAS_SIZE * exportMultiplier}×{CANVAS_SIZE * exportMultiplier} · {exportFormat.toUpperCase()}</span>
          <strong>{exportSizeEstimate}</strong>
        </div>
      </div>

      <div className="panel-section-title">Format</div>
      <div className="format-grid">
        {(['png', 'webp', 'jpeg', 'svg'] as const).map(f => (
          <button key={f} className={`format-pill ${exportFormat === f ? 'active' : ''}`} onClick={() => setExportFormat(f)}>
            {f.toUpperCase()}
          </button>
        ))}
      </div>

      {(exportFormat === 'jpeg' || exportFormat === 'webp' || exportFormat === 'png') && (
        <>
          <div className="panel-section-title" style={{ marginTop: 16 }}>Quality</div>
          <SliderRow label="Quality" value={exportQuality} min={20} max={100} unit="%" onChange={setExportQuality} />
        </>
      )}

      <div className="panel-section-title" style={{ marginTop: 16 }}>Resolution</div>
      <div className="format-grid">
        {[1, 2, 3].map(m => (
          <button key={m} className={`format-pill ${exportMultiplier === m ? 'active' : ''}`} onClick={() => setExportMultiplier(m)} style={{ gridColumn: 'span 1' }}>
            {m}×
          </button>
        ))}
        <div className="format-pill" style={{ background: 'transparent', border: 0, fontSize: 11, color: 'var(--color-text-muted)', textAlign: 'left', padding: '10px 0' }}>
          {CANVAS_SIZE * exportMultiplier}px
        </div>
      </div>

      <hr className="divider" />
      <button className="btn btn-dark btn-block" onClick={downloadCurrent}>
        <DownloadIcon size={16} /> Export current
      </button>
      {images.length > 1 && (
        <button className="btn btn-secondary btn-block" onClick={downloadAllAsZip} style={{ marginTop: 8 }}>
          Export all as ZIP ({images.length})
        </button>
      )}
    </div>
  ) : <EmptyState />;

  // ============================================
  // RENDER
  // ============================================
  return (
    <div className="editor-shell">
      <h1 className="sr-only">Editor</h1>
      <aside className="editor-panel" aria-label="Shapes panel">
        <div className="panel-header">
          <h2>Shapes</h2>
        </div>
        <div className="panel-content scrollbar-thin">
          {shapesPanel}
        </div>
      </aside>

      {/* CENTER: Canvas */}
      <div
        className="editor-canvas-wrap"
        ref={canvasWrapRef}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDropFiles}
      >
        {images.length === 0 ? (
          <div className="canvas-empty-state">
            <ImageIcon size={64} />
            <h2>Drop an image to begin</h2>
            <p>Or click upload. PNG, JPG, WebP, GIF — up to 25 MB. Process up to 5 at once.</p>
            <button className="btn btn-dark" onClick={() => fileInputRef.current?.click()}>
              <UploadIcon size={16} /> Upload Image
            </button>
          </div>
        ) : (
          <>
            {/* Canvas toolbar */}
            <div className="canvas-toolbar" role="toolbar" aria-label="Canvas controls">
              <button onClick={() => setZoom(z => Math.max(0.2, z - 0.1))} aria-label="Zoom out"><ZoomOutIcon /></button>
              <span className="zoom-val">{Math.round(zoom * 100)}%</span>
              <button onClick={() => setZoom(z => Math.min(3, z + 0.1))} aria-label="Zoom in"><ZoomInIcon /></button>
              <span className="divider" />
              <button onClick={() => setZoom(1)} aria-label="Fit to screen"><FitIcon /></button>
              <span className="divider" />
              <button onClick={() => fileInputRef.current?.click()} aria-label="Upload more"><UploadIcon size={16} /></button>
            </div>

            {/* Canvas */}
            <div
              className="canvas-stage no-select"
              style={{
                width: Math.min(wrapSize.w - 80, wrapSize.h - 160, 600) * zoom,
                height: Math.min(wrapSize.w - 80, wrapSize.h - 160, 600) * zoom,
                maxWidth: 'calc(100% - 32px)',
                maxHeight: 'calc(100% - 140px)',
                cursor: imgDragging ? 'grabbing' : (active ? 'grab' : 'default'),
              }}
              onPointerDown={handleCanvasPointerDown}
              onPointerMove={handleCanvasPointerMove}
              onPointerUp={handleCanvasPointerUp}
              onPointerCancel={handleCanvasPointerUp}
            >
              <canvas
                ref={canvasRef}
                style={{ width: '100%', height: '100%', display: 'block' }}
                aria-label="Image canvas"
              />
            </div>

            {/* Image strip */}
            <div className="image-strip">
              {images.map(img => (
                <div
                  key={img.id}
                  className={`image-strip-thumb ${activeId === img.id ? 'active' : ''}`}
                  onClick={() => setActiveId(img.id)}
                  title={img.name}
                >
                  <img src={img.src} alt={`${img.name} — preview in shape mask editor`} loading="lazy" width={64} height={64} />
                  <button
                    className="close-btn"
                    onClick={(e) => { e.stopPropagation(); removeImage(img.id); }}
                    aria-label={`Remove ${img.name}`}
                  >
                    <CloseIcon size={10} />
                  </button>
                </div>
              ))}
              {images.length < MAX_IMAGES && (
                <button className="image-strip-add" onClick={() => fileInputRef.current?.click()} aria-label="Add more images">
                  <PlusIcon size={20} />
                </button>
              )}
            </div>
          </>
        )}

        {/* Drop overlay */}
        <div className={`canvas-dropzone ${isDragging ? 'active' : ''}`}>
          <strong>Drop to add</strong>
        </div>
      </div>

      {/* RIGHT PANEL: Adjust / Effects / BG / Export (desktop only — accordion via tabs) */}
      <aside className="editor-panel right" aria-label="Properties panel">
        <RightPanelTabs
          adjustPanel={adjustPanel} effectsPanel={effectsPanel} bgPanel={bgPanel} exportPanel={exportPanel} />
      </aside>

      {/* Mobile bottom tabbar */}
      <nav className="mobile-tabbar" aria-label="Mobile controls">
        <div className="mobile-tabbar-row">
          <button className={`mobile-tab ${mobileTab === 'shapes' ? 'active' : ''}`} onClick={() => setMobileTab('shapes')}>
            <ShapesIcon size={22} /><span>Shapes</span>
          </button>
          <button className={`mobile-tab ${mobileTab === 'adjust' ? 'active' : ''}`} onClick={() => setMobileTab('adjust')}>
            <SlidersIcon size={22} /><span>Adjust</span>
          </button>
          <button className={`mobile-tab ${mobileTab === 'effects' ? 'active' : ''}`} onClick={() => setMobileTab('effects')}>
            <SparklesIcon size={22} /><span>Effects</span>
          </button>
          <button className={`mobile-tab ${mobileTab === 'bg' ? 'active' : ''}`} onClick={() => setMobileTab('bg')}>
            <ImageIcon size={22} /><span>BG</span>
          </button>
          <button className={`mobile-tab ${mobileTab === 'export' ? 'active' : ''}`} onClick={() => setMobileTab('export')}>
            <DownloadIcon size={22} /><span>Export</span>
          </button>
        </div>
      </nav>

      {/* Bottom-sheet modal (mobile) */}
      <BottomSheet
        open={mobileTab !== null}
        compact={sheetCompact}
        onClose={() => { setMobileTab(null); setSheetCompact(false); }}
        onToggleCompact={() => setSheetCompact(c => !c)}
        title={mobileTab ? mobileTab.charAt(0).toUpperCase() + mobileTab.slice(1) : ''}
        active={active}
        previewCanvasRef={previewCanvasRef}
      >
        {mobileTab === 'shapes' && shapesPanel}
        {mobileTab === 'adjust' && adjustPanel}
        {mobileTab === 'effects' && effectsPanel}
        {mobileTab === 'bg' && bgPanel}
        {mobileTab === 'export' && exportPanel}
      </BottomSheet>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        style={{ display: 'none' }}
        onChange={(e) => { if (e.target.files) addFiles(e.target.files); e.target.value = ''; }}
      />
    </div>
  );
}

// ============================================
// SUB-COMPONENTS
// ============================================

interface RightPanelProps {
  adjustPanel: React.ReactNode;
  effectsPanel: React.ReactNode;
  bgPanel: React.ReactNode;
  exportPanel: React.ReactNode;
}

function RightPanelTabs({ adjustPanel, effectsPanel, bgPanel, exportPanel }: RightPanelProps) {
  const [tab, setTab] = useState<'adjust' | 'effects' | 'bg' | 'export'>('adjust');
  return (
    <>
      <div className="panel-header" style={{ padding: 0, borderBottom: '1px solid var(--color-border)' }}>
        <div style={{ display: 'flex', width: '100%' }}>
          {(['adjust', 'effects', 'bg', 'export'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                flex: 1, padding: '14px 8px', fontSize: 12, fontWeight: 600,
                color: tab === t ? 'var(--color-text)' : 'var(--color-text-muted)',
                background: tab === t ? 'var(--color-bg-muted)' : 'transparent',
                borderBottom: tab === t ? '2px solid var(--color-accent)' : '2px solid transparent',
                textTransform: 'uppercase', letterSpacing: '0.06em',
              }}
            >
              {t === 'bg' ? 'BG' : t}
            </button>
          ))}
        </div>
      </div>
      <div className="panel-content scrollbar-thin">
        {tab === 'adjust' && adjustPanel}
        {tab === 'effects' && effectsPanel}
        {tab === 'bg' && bgPanel}
        {tab === 'export' && exportPanel}
      </div>
    </>
  );
}

function SliderRow({ label, value, min, max, step = 1, unit = '', onChange }:
  { label: string; value: number; min: number; max: number; step?: number; unit?: string; onChange: (v: number) => void }) {
  return (
    <div className="slider-row">
      <div className="slider-head">
        <label>{label}</label>
        <span className="val">{Math.round(value * 10) / 10}{unit}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(parseFloat(e.target.value))} aria-label={label} />
    </div>
  );
}

function ToggleRow({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="toggle-row">
      <label htmlFor={`tog-${label}`}>{label}</label>
      <label className="toggle-switch" htmlFor={`tog-${label}`}>
        <input id={`tog-${label}`} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} aria-label={label} />
        <span className="toggle-slider"></span>
      </label>
    </div>
  );
}

function ColorRow({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="slider-row">
      <div className="slider-head">
        <label>{label}</label>
        <span className="val mono" style={{ textTransform: 'uppercase', fontSize: 11 }}>{value}</span>
      </div>
      <div className="color-row">
        <input type="color" value={value} onChange={(e) => onChange(e.target.value)} aria-label={`${label} color`} />
        <input type="text" value={value} onChange={(e) => onChange(e.target.value)} className="input-base mono" style={{ flex: 1, padding: '6px 10px', fontSize: 12 }} aria-label={`${label} hex value`} />
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div style={{ textAlign: 'center', padding: 40, color: 'var(--color-text-muted)' }}>
      <ImageIcon size={32} />
      <p style={{ marginTop: 12, fontSize: 13 }}>Add an image to edit.</p>
    </div>
  );
}

// ============================================
// BOTTOM SHEET
// ============================================
interface BottomSheetProps {
  open: boolean;
  compact: boolean;
  onClose: () => void;
  onToggleCompact: () => void;
  title: string;
  active: ImageItem | null;
  previewCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  children: React.ReactNode;
}

function BottomSheet({ open, compact, onClose, onToggleCompact, title, active, previewCanvasRef, children }: BottomSheetProps) {
  const startYRef = useRef<number | null>(null);
  const heightStartRef = useRef<number>(0);
  const sheetRef = useRef<HTMLDivElement>(null);

  // Re-render preview when sheet opens
  useEffect(() => {
    if (!open || !active) return;
    const c = previewCanvasRef.current;
    if (!c) return;
    c.width = 200; c.height = 200;
    const ctx = c.getContext('2d');
    if (ctx) renderItem(active, ctx, 200);
  }, [open, active, previewCanvasRef]);

  // Drag handle
  const onHandleStart = (e: React.PointerEvent) => {
    startYRef.current = e.clientY;
    heightStartRef.current = sheetRef.current?.getBoundingClientRect().height || 0;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onHandleMove = (e: React.PointerEvent) => {
    if (startYRef.current === null) return;
    const dy = e.clientY - startYRef.current;
    const newH = heightStartRef.current - dy;
    if (sheetRef.current) {
      const vh = window.innerHeight;
      const h = Math.max(vh * 0.1, Math.min(vh * 0.85, newH));
      sheetRef.current.style.height = `${h}px`;
      sheetRef.current.style.maxHeight = `${h}px`;
    }
  };
  const onHandleEnd = (e: React.PointerEvent) => {
    if (startYRef.current === null) return;
    const dy = e.clientY - startYRef.current;
    startYRef.current = null;
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);

    if (sheetRef.current) {
      const vh = window.innerHeight;
      const h = sheetRef.current.getBoundingClientRect().height;
      // Reset inline styles
      sheetRef.current.style.height = '';
      sheetRef.current.style.maxHeight = '';

      if (dy > 200 || h < vh * 0.2) {
        onClose();
      } else if (dy > 80 || h < vh * 0.45) {
        if (!compact) onToggleCompact();
      } else if (dy < -50 && compact) {
        onToggleCompact();
      }
    }
  };

  return (
    <>
      <div className={`bottom-sheet-overlay ${open ? 'open' : ''}`} onClick={onClose} aria-hidden="true" />
      <div
        ref={sheetRef}
        className={`bottom-sheet ${open ? 'open' : ''} ${compact ? 'compact' : ''}`}
        role="dialog"
        aria-label={`${title} panel`}
        aria-modal="false"
      >
        <div
          className="bottom-sheet-handle"
          onPointerDown={onHandleStart}
          onPointerMove={onHandleMove}
          onPointerUp={onHandleEnd}
          onPointerCancel={onHandleEnd}
          role="button"
          aria-label="Drag to resize panel"
        >
          <span className="bar"></span>
        </div>
        <div className="bottom-sheet-header">
          <h3>{title}</h3>
          <div style={{ display: 'flex', gap: 6 }}>
            <button className="btn btn-icon btn-ghost" onClick={onToggleCompact} aria-label={compact ? 'Expand panel' : 'Minimize panel'} title={compact ? 'Expand' : 'Minimize'}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {compact ? <path d="M7 14l5-5 5 5" /> : <path d="M7 10l5 5 5-5" />}
              </svg>
            </button>
            <button className="btn btn-icon btn-ghost" onClick={onClose} aria-label="Close panel">
              <CloseIcon />
            </button>
          </div>
        </div>
        <div className="bottom-sheet-body scrollbar-thin">
          {/* LIVE PREVIEW */}
          {active && (
            <div className="live-preview">
              <div className="live-preview-canvas">
                <canvas ref={previewCanvasRef} aria-label="Live preview" />
              </div>
              <div className="live-preview-info">
                <div className="label">Live Preview</div>
                <div className="name">{active.name}</div>
              </div>
              <CheckIcon className="text-accent" />
            </div>
          )}
          {children}
        </div>
      </div>
    </>
  );
}

// ============================================
// UTILITIES
// ============================================
function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}


