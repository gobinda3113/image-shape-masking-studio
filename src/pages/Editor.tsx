import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { SHAPES, SHAPE_CATEGORIES, getShapeById, generateBlobPath, type CategoryName } from '../shapes';
import { showToast, useMediaQuery, useDebouncedCallback } from '../hooks';
import { loadImage, compressPng, triggerDownload, formatBytes } from '../image-utils';
import { useEncodeWorker } from '../useEncodeWorker';
import { useEditorHistory } from '../useEditorHistory';
import {
  UploadIcon, DownloadIcon, PlusIcon, ZoomInIcon, ZoomOutIcon, FitIcon,
  ShapesIcon, SlidersIcon, SparklesIcon, ImageIcon, CloseIcon,
} from '../Icons';

const SAMPLE_IMAGE_SRC = '/1780558576781-019e918f-8328-78da-943b-08cf63f194b9.jpeg';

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

function effectiveQuality(q: number): number {
  return Math.max(0, 200 - q) / 2;
}

// Quality threshold: at 80 on the slider, we're at 60% quality (visible loss)
// At 100+, we're below 50% quality (significant loss)
const QUALITY_LOSS_THRESHOLD = 80; // slider value where quality loss becomes noticeable
const MAX_SAFE_COMPRESSION = 120; // slider value - absolute max to prevent extreme loss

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

const EMPTY_ACTIVE: ImageItem = {
  id: '', name: '', src: '', img: null,
  shapeId: 'circle',
  adjust: { ...DEFAULT_ADJUST },
  effects: { ...DEFAULT_EFFECTS },
  bg: { ...DEFAULT_BG },
};

const CANVAS_SIZE = 1000; // logical px (output)
const MAX_IMAGES = 5;



// ============================================
// HELPERS
// ============================================
function generateSvgBlob(canvas: HTMLCanvasElement, item: ImageItem): Blob {
  const outW = canvas.width;
  const outH = canvas.height;
  const dataUrl = canvas.toDataURL('image/png');
  let pathD = '';
  if (item.shapeId === 'custom' && item.customSvgPath) {
    try {
      const parsed = JSON.parse(item.customSvgPath);
      pathD = parsed._svgMeta ? parsed.d : item.customSvgPath;
    } catch { pathD = item.customSvgPath; }
  } else {
    const s = getShapeById(item.shapeId);
    pathD = s?.path || '';
  }
  const borderPx = Math.min(outW, outH);
  const svgStr = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${outW} ${outH}">` +
    `<clipPath id="m"><path d="${pathD}" transform="scale(${borderPx / 100})"/></clipPath>` +
    `<image href="${dataUrl}" width="${outW}" height="${outH}" clip-path="url(#m)"/></svg>`;
  return new Blob([svgStr], { type: 'image/svg+xml' });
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
function renderItem(item: ImageItem, ctx: CanvasRenderingContext2D, w: number, h?: number) {
  const size = h ?? w;
  const useH = h ?? w;
  const ox = (w - size) / 2;
  const oy = (useH - size) / 2;

  ctx.save();
  ctx.clearRect(0, 0, w, useH);

  // BG fills entire canvas
  if (item.bg.type === 'solid') {
    ctx.fillStyle = item.bg.color;
    ctx.fillRect(0, 0, w, useH);
  } else if (item.bg.type === 'gradient') {
    const rad = (item.bg.angle * Math.PI) / 180;
    const diag = Math.sqrt(w * w + useH * useH) / 2;
    const cx = w / 2, cy = useH / 2;
    const x1 = cx - Math.cos(rad) * diag;
    const y1 = cy - Math.sin(rad) * diag;
    const x2 = cx + Math.cos(rad) * diag;
    const y2 = cy + Math.sin(rad) * diag;
    const grad = ctx.createLinearGradient(x1, y1, x2, y2);
    grad.addColorStop(0, item.bg.color);
    grad.addColorStop(1, item.bg.color2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, useH);
  }

  if (!item.img) { ctx.restore(); return; }

  // Build path (scaled to size)
  let path: Path2D;
  if (item.shapeId === 'custom' && item.customSvgPath) {
    path = applyCustomSvgPath(item.customSvgPath, ctx, size);
  } else {
    const shape = getShapeById(item.shapeId);
    if (!shape) { ctx.restore(); return; }
    path = applyCustomSvgPath(shape.path, ctx, size);
  }

  // Translate to center square
  ctx.save();
  ctx.translate(ox, oy);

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
  const baseScale = Math.min(size / img.width, size / img.height);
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

  // Color overlay for warm/cool tints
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
  ctx.restore();
}

// ============================================
// EDITOR COMPONENT
// ============================================
type MobileTab = 'shapes' | 'adjust' | 'design' | 'export';

export function EditorPage() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [shapeCat, setShapeCat] = useState<CategoryName>('Popular');
  const [zoom, setZoom] = useState(1);
  const [exportFormat, setExportFormat] = useState<'png' | 'webp' | 'jpeg' | 'svg'>('png');
  const [exportQuality, setExportQuality] = useState(0);
  const [exportWidth, setExportWidth] = useState(1000);
  const [exportHeight, setExportHeight] = useState(1000);
  const [widthInput, setWidthInput] = useState('1000');
  const [heightInput, setHeightInput] = useState('1000');

  const setWidth = (v: number) => { setExportWidth(v); setWidthInput(String(v)); };
  const setHeight = (v: number) => { setExportHeight(v); setHeightInput(String(v)); };
  const [lockAspect, setLockAspect] = useState(false);
  const [exportSizeEstimate, setExportSizeEstimate] = useState<string>('—');
  const [showExportSection, setShowExportSection] = useState<Set<string>>(new Set(['compress', 'resize']));
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportPreviewDataUrl, setExportPreviewDataUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [imgDragging, setImgDragging] = useState(false);
  const [mobileTab, setMobileTab] = useState<MobileTab | null>(null);
  const [pendingShapeId, setPendingShapeId] = useState<string>('square');
  const [rightTab, setRightTab] = useState<'adjust' | 'design' | 'export'>('adjust');
  // Batch export progress  { done: number; total: number } | null
  const [batchProgress, setBatchProgress] = useState<{ done: number; total: number } | null>(null);
  const navigate = useNavigate();

  const [showLeaveConfirm, setShowLeaveConfirm] = useState(false);

  const hasUnsaved = images.length > 0;

  const confirmLeave = useCallback(() => {
    setShowLeaveConfirm(false);
    navigate('/');
  }, [navigate]);

  const cancelLeave = useCallback(() => {
    setShowLeaveConfirm(false);
  }, []);

  // Warn on tab close / refresh
  useEffect(() => {
    if (!hasUnsaved) return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [hasUnsaved]);

  // Web Worker encoder (prevents UI freeze on large files)
  const { encode: workerEncode } = useEncodeWorker();

  // IndexedDB history — restore sessions on mount
  const { persist: persistToHistory } = useEditorHistory({});

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const exportPreviewRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const drawerStageRef = useRef<HTMLDivElement>(null);
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null);
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const initialPinchDistRef = useRef(0);
  const initialPinchZoomRef = useRef(1);
  const zoomRef = useRef(zoom);
  zoomRef.current = zoom;
  const initialSizeSet = useRef(false);

  const isMobile = useMediaQuery('(max-width: 1024px)');

  // Toggle body class on mobile when drawer opens/closes
  useEffect(() => {
    if (isMobile) {
      document.body.classList.toggle('mobile-editor-drawer-open', mobileTab !== null);
    }
    return () => document.body.classList.remove('mobile-editor-drawer-open');
  }, [isMobile, mobileTab]);

  // On mobile, auto-open compress & resize sections in export panel
  useEffect(() => {
    if (isMobile) {
      setShowExportSection(new Set(['compress', 'resize']));
    }
  }, [isMobile]);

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
  const hasSample = useMemo(() => images.some(i => i.src === SAMPLE_IMAGE_SRC), [images]);

  // Default export size to original image dimensions on first load
  useEffect(() => {
    if (active?.img && !initialSizeSet.current) {
      setWidth(active.img.naturalWidth);
      setHeight(active.img.naturalHeight);
      initialSizeSet.current = true;
    }
  }, [active?.id]);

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
          shapeId: pendingShapeId,
          adjust: { ...DEFAULT_ADJUST },
          effects: { ...DEFAULT_EFFECTS },
          bg: { ...DEFAULT_BG },
        };
        setImages(prev => {
          const next = [...prev, item];
          return next;
        });
        setActiveId(item.id);
        added++;
      } catch (e) {
        URL.revokeObjectURL(url);
        showToast(`Failed to load "${file.name}"`, 'danger');
      }
    }
    if (added > 0) showToast(`Added ${added} image${added === 1 ? '' : 's'}`, 'success');
  }, [pendingShapeId]);

  const removeImage = useCallback((id: string) => {
    let nextActive: string | null = null;
    setImages(prev => {
      const item = prev.find(i => i.id === id);
      if (item) URL.revokeObjectURL(item.src);
      const next = prev.filter(i => i.id !== id);
      if (activeId === id) nextActive = next[0]?.id || null;
      return next;
    });
    if (nextActive !== null) setActiveId(nextActive);
  }, [activeId]);

  // Load sample image
  const loadSample = useCallback(async () => {
    try {
      const img = await loadImage(SAMPLE_IMAGE_SRC);
      const item: ImageItem = {
        id: `img-${Date.now()}-sample`,
        name: 'sample-image.jpeg',
        src: SAMPLE_IMAGE_SRC,
        img,
        shapeId: 'square',
        adjust: { ...DEFAULT_ADJUST },
        effects: { ...DEFAULT_EFFECTS },
        bg: { ...DEFAULT_BG },
      };
      setImages([item]);
      setActiveId(item.id);
    } catch { /* silent */ }
  }, []);

  // Remove sample image
  const removeSample = useCallback(() => {
    let nextActive: string | null = null;
    setImages(prev => {
      const next = prev.filter(i => i.src !== SAMPLE_IMAGE_SRC);
      if (next.length !== prev.length && activeId && prev.find(i => i.id === activeId)?.src === SAMPLE_IMAGE_SRC) {
        nextActive = next[0]?.id || null;
      }
      return next;
    });
    if (nextActive !== null) setActiveId(nextActive);
  }, [activeId]);

  // Load pending file from homepage drop zone or shape preset
  useEffect(() => {
    const url = sessionStorage.getItem('shape-editor-pending-url');
    const preset = sessionStorage.getItem('shape-editor-preset');
    sessionStorage.removeItem('shape-editor-pending-url');
    sessionStorage.removeItem('shape-editor-preset');
    if (preset && getShapeById(preset)) {
      setPendingShapeId(preset);
    }
    if (url) {
      loadImage(url).then(img => {
        const item: ImageItem = {
          id: `img-${Date.now()}-pending`,
          name: 'uploaded-image',
          src: url,
          img,
          shapeId: preset && getShapeById(preset) ? preset : 'circle',
          adjust: { ...DEFAULT_ADJUST },
          effects: { ...DEFAULT_EFFECTS },
          bg: { ...DEFAULT_BG },
        };
        setImages([item]);
        setActiveId(item.id);
      }).catch(() => {});
    }
  }, []);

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
  // Main canvas render (RAF-throttled to avoid lag on pointer move)
  const renderCanvasRef = useRef(active);
  renderCanvasRef.current = active;
  const rafRef = useRef<number>(0);
  useEffect(() => {
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      canvas.width = CANVAS_SIZE;
      canvas.height = CANVAS_SIZE;
      const item = renderCanvasRef.current;
      if (item) {
        const shapeDef = item.shapeId === 'custom' && item.customSvgPath
          ? { path: item.customSvgPath }
          : getShapeById(item.shapeId);

        if (shapeDef) {
          ctx.save();
          const p = applyCustomSvgPath(shapeDef.path, ctx, CANVAS_SIZE);
          ctx.fillStyle = 'rgba(255,255,255,0.06)';
          ctx.fill(p);
          ctx.restore();
        }

        renderItem(item, ctx, CANVAS_SIZE);

        if (shapeDef) {
          ctx.save();
          const p = applyCustomSvgPath(shapeDef.path, ctx, CANVAS_SIZE);
          ctx.strokeStyle = 'rgba(255,255,255,0.5)';
          ctx.lineWidth = 2;
          ctx.setLineDash([5, 5]);
          ctx.stroke(p);
          ctx.strokeStyle = 'rgba(0,0,0,0.2)';
          ctx.lineWidth = 1;
          ctx.setLineDash([]);
          ctx.stroke(p);
          ctx.restore();
        }
      } else {
        ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
      }
    });
    return () => cancelAnimationFrame(rafRef.current);
  }, [active, mobileTab]);

  // Export preview thumbnail (RAF-throttled)
  const previewActiveRef = useRef(active);
  previewActiveRef.current = active;
  useEffect(() => {
    const c = exportPreviewRef.current;
    if (!c) return;
    const raf = requestAnimationFrame(() => {
      const item = previewActiveRef.current;
      if (!item) return;
      c.width = 240;
      c.height = 240;
      const ctx = c.getContext('2d');
      if (ctx) renderItem(item, ctx, 240);
    });
    return () => cancelAnimationFrame(raf);
  }, [active, rightTab]);

  // Size estimate (debounced, renders at full output size)
  const debouncedSizeEstimate = useDebouncedCallback(() => {
    if (!active) return;
    const outW = exportWidth;
    const outH = exportHeight;
    const full = document.createElement('canvas');
    full.width = outW; full.height = outH;
    const fctx = full.getContext('2d');
    if (!fctx) return;

    if (exportFormat === 'svg') {
      renderItem(active, fctx, outW, outH);
      const dataUrl = full.toDataURL('image/png');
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
      const borderPx = Math.min(outW, outH);
      const svgStr = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${outW} ${outH}">` +
        `<clipPath id="m"><path d="${pathD}" transform="scale(${borderPx / 100})"/></clipPath>` +
        `<image href="${dataUrl}" width="${outW}" height="${outH}" clip-path="url(#m)"/></svg>`;
      setExportSizeEstimate(formatBytes(new Blob([svgStr]).size));
    } else {
      renderItem(active, fctx, outW, outH);
      if (exportFormat === 'png') {
        // For PNG, convert slider value (0-120) to quality (100-0)
        const pngQuality = Math.max(0, 100 - (exportQuality / 120) * 100);
        const preserveAlpha = active.bg.type === 'transparent';
        compressPng(full, pngQuality, preserveAlpha).then((blob) => {
          if (blob) setExportSizeEstimate(formatBytes(blob.size));
        });
      } else {
        const mime = exportFormat === 'jpeg' ? 'image/jpeg' : `image/${exportFormat}`;
        full.toBlob((blob) => {
          if (blob) setExportSizeEstimate(formatBytes(blob.size));
        }, mime, effectiveQuality(exportQuality) / 100);
      }
    }
  }, 500);

  useEffect(() => {
    debouncedSizeEstimate();
  }, [active, exportFormat, exportQuality, exportWidth, exportHeight, debouncedSizeEstimate]);

  const renderForExport = useCallback(async (item: ImageItem) => {
    const outW = exportWidth;
    const outH = exportHeight;
    const canvas = document.createElement('canvas');
    canvas.width = outW; canvas.height = outH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    renderItem(item, ctx, outW, outH);

    let blob: Blob | null;
    let ext: string;
    let mime: string;

    if (exportFormat === 'svg') {
      const svgBlob = generateSvgBlob(canvas, item);
      if (!svgBlob) return null;
      blob = svgBlob;
      ext = 'svg';
      mime = 'image/svg+xml';
    } else if (exportFormat === 'jpeg') {
      const quality = Math.round(effectiveQuality(exportQuality));
      blob = await workerEncode(canvas, 'jpeg', quality, false)
        .catch(() => new Promise<Blob | null>(res => canvas.toBlob(b => res(b), 'image/jpeg', quality / 100)));
      ext = 'jpg'; mime = 'image/jpeg';
    } else if (exportFormat === 'webp') {
      const quality = Math.round(effectiveQuality(exportQuality));
      blob = await workerEncode(canvas, 'webp', quality, false)
        .catch(() => new Promise<Blob | null>(res => canvas.toBlob(b => res(b), 'image/webp', quality / 100)));
      ext = 'webp'; mime = 'image/webp';
    } else {
      // PNG
      const pngQuality = Math.max(0, 100 - (exportQuality / 120) * 100);
      blob = await workerEncode(canvas, 'png', pngQuality, item.bg.type === 'transparent')
        .catch(() => compressPng(canvas, pngQuality, item.bg.type === 'transparent'));
      ext = 'png'; mime = 'image/png';
    }

    if (!blob) return null;
    const previewUrl = URL.createObjectURL(blob);
    return { blob, ext, mime, previewUrl };
  }, [exportFormat, exportQuality, exportWidth, exportHeight, workerEncode]);

  // Drop zone
  const onDropFiles = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
  }, [addFiles]);

  // Canvas interaction
  const handleCanvasPointerDown = useCallback((e: React.PointerEvent) => {
    if (!active) return;
    e.preventDefault();
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    if (pointersRef.current.size === 2) {
      const pts = [...pointersRef.current.values()];
      initialPinchDistRef.current = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      // Capture current image scale (not view zoom) as the pinch baseline
      initialPinchZoomRef.current = activeRef.current?.adjust.scale ?? 100;
    }
    setImgDragging(pointersRef.current.size === 1);
    if (pointersRef.current.size === 1) {
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
    }
  }, [active]);

  const handleCanvasPointerMove = useCallback((e: React.PointerEvent) => {
    if (!active) return;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointersRef.current.size >= 2) {
      const pts = [...pointersRef.current.values()];
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (initialPinchDistRef.current > 0) {
        const ratio = dist / initialPinchDistRef.current;
        // Linear pinch: ratio directly drives scale change (1:1)
        const sensitiveRatio = Math.pow(ratio, 1.2);
        const next = Math.max(10, Math.min(300, initialPinchZoomRef.current * sensitiveRatio));
        updateAdjustRef.current({ scale: Math.round(next * 10) / 10 });
      }
      return;
    }
    if (!imgDragging || !lastPointerRef.current) return;
    const dx = e.clientX - lastPointerRef.current.x;
    const dy = e.clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    const activeImg = images.find(i => i.id === activeId);
    if (!activeImg) return;
    const scale = activeImg.adjust.scale / 100;
    const sensitivity = 0.5 / scale;
    updateAdjustRef.current({ offsetX: activeImg.adjust.offsetX + dx * sensitivity, offsetY: activeImg.adjust.offsetY + dy * sensitivity });
  }, [active, imgDragging, activeId, images]);

  const handleCanvasPointerUp = useCallback((e: React.PointerEvent) => {
    pointersRef.current.delete(e.pointerId);
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    if (pointersRef.current.size === 0) {
      setImgDragging(false);
    }
    if (pointersRef.current.size === 1) {
      const pt = [...pointersRef.current.values()][0];
      lastPointerRef.current = { x: pt.x, y: pt.y };
    }
  }, []);

  // Scroll wheel on canvas adjusts scale
  const updateAdjustRef = useRef(updateAdjust);
  updateAdjustRef.current = updateAdjust;
  const activeRef = useRef(active);
  activeRef.current = active;
  useEffect(() => {
    const wrap = canvasWrapRef.current;
    if (!wrap) return;
    const onWheel = (e: WheelEvent) => {
      if (!activeRef.current) return;
      e.preventDefault();
      // Normalize deltaY across deltaMode (pixel, line, page)
      let dy = e.deltaY;
      if (e.deltaMode === 1) dy *= 16;       // DOM_DELTA_LINE → pixels
      else if (e.deltaMode === 2) dy *= 400;  // DOM_DELTA_PAGE → pixels
      // Multiplicative zoom: each 100px of scroll = ~20% scale change
      const factor = Math.pow(0.999, dy);
      const cur = activeRef.current.adjust.scale;
      const next = Math.max(10, Math.min(300, cur * factor));
      updateAdjustRef.current({ scale: Math.round(next * 10) / 10 });
    };
    wrap.addEventListener('wheel', onWheel, { passive: false });
    return () => wrap.removeEventListener('wheel', onWheel);
  }, []);

  // Prevent browser pinch-zoom on drawer canvas via passive:false touch listener
  useEffect(() => {
    const el = drawerStageRef.current;
    if (!el) return;
    const onTouch = (e: TouchEvent) => { if (e.touches.length >= 2) e.preventDefault(); };
    el.addEventListener('touchmove', onTouch, { passive: false });
    return () => el.removeEventListener('touchmove', onTouch);
  }, [active, mobileTab]);

  // Mouse wheel on drawer canvas adjusts image scale
  useEffect(() => {
    const el = drawerStageRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (!activeRef.current) return;
      e.preventDefault();
      // Normalize deltaY across deltaMode (pixel, line, page)
      let dy = e.deltaY;
      if (e.deltaMode === 1) dy *= 16;       // DOM_DELTA_LINE → pixels
      else if (e.deltaMode === 2) dy *= 400;  // DOM_DELTA_PAGE → pixels
      // Multiplicative zoom: each 100px of scroll = ~20% scale change
      const factor = Math.pow(0.999, dy);
      const cur = activeRef.current.adjust.scale;
      const next = Math.max(10, Math.min(300, cur * factor));
      updateAdjustRef.current({ scale: Math.round(next * 10) / 10 });
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [active, mobileTab]);

  // Cleanup blob URL when modal closes
  useEffect(() => {
    return () => {
      if (exportPreviewDataUrl) URL.revokeObjectURL(exportPreviewDataUrl);
    };
  }, [exportPreviewDataUrl]);

  // Also cleanup when closing the modal
  const closeExportModal = useCallback(() => {
    if (exportPreviewDataUrl) URL.revokeObjectURL(exportPreviewDataUrl);
    setShowExportModal(false);
    setExportPreviewDataUrl(null);
  }, [exportPreviewDataUrl]);

  // Handle export button click
  const handleExportClick = useCallback(async () => {
    if (!active) return;
    const result = await renderForExport(active);
    if (!result) { showToast('Export failed', 'danger'); return; }
    setExportPreviewDataUrl(result.previewUrl);
    setShowExportModal(true);
  }, [active, renderForExport, exportWidth, exportHeight]);

  // Handle download from export modal
  const handleExportDownload = useCallback(async () => {
    if (!active) return;
    const result = await renderForExport(active);
    if (!result) { showToast('Download failed', 'danger'); return; }
    const filename = `changeimageshape.com-${active.name.replace(/\.[^.]+$/, '')}-${exportWidth}x${exportHeight}.${result.ext}`;
    triggerDownload(result.blob, filename);
    // Persist to IndexedDB history
    persistToHistory(active.id, active.name, active.src, {
      shapeId: active.shapeId,
      customSvgPath: active.customSvgPath,
      adjust: active.adjust,
      effects: active.effects,
      bg: active.bg,
    });
  }, [active, renderForExport, exportWidth, exportHeight, persistToHistory]);

  // Download all as ZIP
  const downloadAllAsZip = useCallback(async () => {
    if (!images.length) return;
    try {
      setBatchProgress({ done: 0, total: images.length });
      const JSZip = (await import('jszip')).default;
      const zip = new JSZip();
      const outW = exportWidth;
      const outH = exportHeight;
      for (let i = 0; i < images.length; i++) {
        const item = images[i];
        const tmp = document.createElement('canvas');
        tmp.width = outW; tmp.height = outH;
        const tctx = tmp.getContext('2d');
        if (!tctx) { setBatchProgress(p => p ? { ...p, done: p.done + 1 } : null); continue; }
        renderItem(item, tctx, outW, outH);
        let blob: Blob | null;
        let ext: string;
        if (exportFormat === 'svg') {
          blob = generateSvgBlob(tmp, item);
          ext = 'svg';
        } else if (exportFormat === 'jpeg') {
          const quality = Math.round(effectiveQuality(exportQuality));
          blob = await workerEncode(tmp, 'jpeg', quality, false).catch(() => new Promise<Blob | null>(res => tmp.toBlob(b => res(b), 'image/jpeg', quality / 100)));
          ext = 'jpg';
        } else if (exportFormat === 'webp') {
          const quality = Math.round(effectiveQuality(exportQuality));
          blob = await workerEncode(tmp, 'webp', quality, false).catch(() => new Promise<Blob | null>(res => tmp.toBlob(b => res(b), 'image/webp', quality / 100)));
          ext = 'webp';
        } else {
          const pngQuality = Math.max(0, 100 - (exportQuality / 120) * 100);
          blob = await workerEncode(tmp, 'png', pngQuality, item.bg.type === 'transparent')
            .catch(() => compressPng(tmp, pngQuality, item.bg.type === 'transparent'));
          ext = 'png';
        }
        if (blob) {
          const safeName = item.name.replace(/\.[^.]+$/, '').replace(/[^\w\-]+/g, '_') || `image-${i + 1}`;
          zip.file(`${safeName}-mask.${ext}`, blob);
        }
        setBatchProgress({ done: i + 1, total: images.length });

        // Persist each item to IndexedDB history during batch export
        persistToHistory(item.id, item.name, item.src, {
          shapeId: item.shapeId,
          customSvgPath: item.customSvgPath,
          adjust: item.adjust,
          effects: item.effects,
          bg: item.bg,
        });
      }
      const out = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } });
      triggerDownload(out, `changeimageshape.com-${new Date().toISOString().slice(0, 10)}.zip`);
      showToast(`Exported ${images.length} images as ZIP`, 'success');
    } catch {
      showToast('ZIP export failed', 'danger');
    } finally {
      setBatchProgress(null);
    }
  }, [images, exportFormat, exportQuality, exportWidth, exportHeight, workerEncode, persistToHistory]);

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
    const width = params.get('width');
    const height = params.get('height');
    if (shape || bg || color || width || height) {
      templateApplied.current = true;
      const patch: Partial<ImageItem> = {};
      if (shape && getShapeById(shape)) patch.shapeId = shape;
      const bgPatch: Partial<BgConfig> = {};
      if (bg === 'solid' || bg === 'gradient' || bg === 'transparent') bgPatch.type = bg;
      if (color) bgPatch.color = color;
      if (color2) bgPatch.color2 = color2;
      if (Object.keys(patch).length) updateActive(patch);
      if (Object.keys(bgPatch).length) updateBg(bgPatch);
      const w = width ? parseInt(width, 10) : NaN;
      const h = height ? parseInt(height, 10) : NaN;
      if (!isNaN(w) && w >= 50) { setExportWidth(w); setWidthInput(String(w)); }
      if (!isNaN(h) && h >= 50) { setExportHeight(h); setHeightInput(String(h)); }
      if (window.location.hash !== '#/editor') window.location.hash = '/editor';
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
    if (activeId) {
      updateActive({ shapeId, customSvgPath: undefined });
      if (shapeId !== 'square' && exportFormat === 'jpeg') setExportFormat('png');
    } else {
      setPendingShapeId(shapeId);
    }
  }, [updateActive, activeId, exportFormat]);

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
    <div style={{ display: 'flex', flexDirection: 'column', height: isMobile ? 'auto' : '100%', minHeight: isMobile ? 0 : undefined }}>
      <button className="btn btn-dark btn-block" onClick={() => fileInputRef.current?.click()} style={{ fontSize: 14, padding: '14px 0', marginBottom: 16, flexShrink: 0 }}>
        <UploadIcon size={18} /> Upload Image
      </button>

      <h2 style={{ fontSize: 14, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, marginBottom: 12, flexShrink: 0 }}>Select a Shape</h2>
      <div className="cat-tabs" style={{ flexShrink: 0 }}>
        {SHAPE_CATEGORIES.map(c => (
          <button key={c} className={`cat-tab ${shapeCat === c ? 'active' : ''}`} onClick={() => setShapeCat(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="shape-grid" style={{ flex: isMobile ? undefined : 1, minHeight: isMobile ? undefined : 0 }}>
        {SHAPES.filter(s => s.category === shapeCat).map(s => (
          <button
            key={s.id}
            className={`shape-item ${(active?.shapeId || (!activeId && pendingShapeId)) === s.id ? 'active' : ''}`}
            onClick={() => applyShape(s.id)}
            title={s.name}
            aria-label={`Apply ${s.name} shape`}
          >
            <svg viewBox="0 0 100 100"><path d={s.path} fill="currentColor" /></svg>
          </button>
        ))}
      </div>

      <div style={{ flexShrink: 0, marginTop: 16 }}>
        <hr className="divider" />
        <div className="panel-section-title">Generate</div>
        <button className="btn btn-secondary btn-block btn-sm" onClick={randomBlob}>
          🎲 Random Shape
        </button>
      </div>
    </div>
  );

  const panelActive = active || EMPTY_ACTIVE;
  const disabledClass = !active ? 'panel-disabled' : '';

  const adjustPanel = (
    <div className={disabledClass}>
      <SliderRow label="Scale" value={panelActive.adjust.scale} min={10} max={300} unit="%" onChange={(v) => updateAdjust({ scale: v })} />
      <SliderRow label="Rotation" value={panelActive.adjust.rotation} min={-180} max={180} unit="°" onChange={(v) => updateAdjust({ rotation: v })} />
      <SliderRow label="Offset X" value={panelActive.adjust.offsetX} min={-100} max={100} unit="%" onChange={(v) => updateAdjust({ offsetX: v })} />
      <SliderRow label="Offset Y" value={panelActive.adjust.offsetY} min={-100} max={100} unit="%" onChange={(v) => updateAdjust({ offsetY: v })} />
      <hr className="divider" />
      <div className="panel-section-title">Filter presets</div>
      <div className="filter-presets">
        {FILTER_PRESETS.map(p => (
          <button
            key={p.id}
            type="button"
            className={`filter-preset ${panelActive.adjust.filter === p.id ? 'active' : ''}`}
            onClick={() => updateAdjust({ filter: p.id })}
            aria-pressed={panelActive.adjust.filter === p.id}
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
      <SliderRow label="Brightness" value={panelActive.adjust.brightness} min={0} max={200} unit="%" onChange={(v) => updateAdjust({ brightness: v })} />
      <SliderRow label="Contrast" value={panelActive.adjust.contrast} min={0} max={200} unit="%" onChange={(v) => updateAdjust({ contrast: v })} />
      <SliderRow label="Saturation" value={panelActive.adjust.saturation} min={0} max={200} unit="%" onChange={(v) => updateAdjust({ saturation: v })} />
      <SliderRow label="Blur" value={panelActive.adjust.blur} min={0} max={20} step={0.5} unit="px" onChange={(v) => updateAdjust({ blur: v })} />

      <hr className="divider" />
      <button className="btn btn-secondary btn-block btn-sm" onClick={resetActive}>Reset all</button>
    </div>
  );

  const designPanel = (
    <div className={disabledClass}>
      <div className="panel-section-title">Background</div>
      <div className="format-grid">
        {(['transparent', 'solid', 'gradient'] as const).map(t => (
          <button
            key={t}
            className={`format-pill ${panelActive.bg.type === t ? 'active' : ''}`}
            onClick={() => updateBg({ type: t })}
            style={{ gridColumn: 'span 4', width: 'auto' }}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>
      {panelActive.bg.type !== 'transparent' && (
        <>
          <div className="slider-row" style={{ marginTop: 8 }}>
            <ColorRow label="Color" value={panelActive.bg.color} onChange={(v) => updateBg({ color: v })} />
          </div>
          {panelActive.bg.type === 'gradient' && (
            <div className="slider-row">
              <ColorRow label="To" value={panelActive.bg.color2} onChange={(v) => updateBg({ color2: v })} />
              <SliderRow label="Angle" value={panelActive.bg.angle} min={0} max={360} unit="°" onChange={(v) => updateBg({ angle: v })} />
            </div>
          )}
        </>
      )}

      <hr className="divider" />
      <div className="panel-section-title">Border</div>
      <ToggleRow label="Border" checked={panelActive.effects.border} onChange={(v) => updateEffects({ border: v })} />
      {panelActive.effects.border && (
        <>
          <SliderRow label="Width" value={panelActive.effects.borderSize} min={1} max={30} unit="px" onChange={(v) => updateEffects({ borderSize: v })} />
          <ColorRow label="Color" value={panelActive.effects.borderColor} onChange={(v) => updateEffects({ borderColor: v })} />
        </>
      )}

      <hr className="divider" />
      <div className="panel-section-title">Shadow</div>
      <ToggleRow label="Shadow" checked={panelActive.effects.shadow} onChange={(v) => updateEffects({ shadow: v })} />
      {panelActive.effects.shadow && (
        <>
          <SliderRow label="Blur" value={panelActive.effects.shadowBlur} min={0} max={80} unit="px" onChange={(v) => updateEffects({ shadowBlur: v })} />
          <SliderRow label="Offset X" value={panelActive.effects.shadowOffsetX} min={-40} max={40} unit="px" onChange={(v) => updateEffects({ shadowOffsetX: v })} />
          <SliderRow label="Offset Y" value={panelActive.effects.shadowOffsetY} min={-40} max={40} unit="px" onChange={(v) => updateEffects({ shadowOffsetY: v })} />
          <ColorRow label="Color" value={panelActive.effects.shadowColor} onChange={(v) => updateEffects({ shadowColor: v })} />
        </>
      )}

      <hr className="divider" />
      <div className="panel-section-title">Glow</div>
      <ToggleRow label="Glow" checked={panelActive.effects.glow} onChange={(v) => updateEffects({ glow: v })} />
      {panelActive.effects.glow && (
        <>
          <SliderRow label="Size" value={panelActive.effects.glowSize} min={0} max={80} unit="px" onChange={(v) => updateEffects({ glowSize: v })} />
          <ColorRow label="Color" value={panelActive.effects.glowColor} onChange={(v) => updateEffects({ glowColor: v })} />
        </>
      )}
    </div>
  );

  const exportPreviewTile = active ? (
    <div style={{ margin: '0 16px 16px', flexShrink: 0 }}>
      <div className="preview-tile">
        <div className="thumb">
          <canvas ref={exportPreviewRef} aria-label="Export preview" />
        </div>
        <div className="meta">
          <span>{exportWidth}×{exportHeight} · {(() => { const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b); const d = gcd(exportWidth, exportHeight); return `${exportWidth / d}:${exportHeight / d}`; })()} · {exportFormat.toUpperCase()}</span>
          <strong>{exportSizeEstimate}</strong>
        </div>
      </div>
      <button onClick={() => { setExportFormat('png'); setExportQuality(0); setShowExportSection(new Set()); setLockAspect(true); if (active?.img) { setWidth(active.img.naturalWidth); setHeight(active.img.naturalHeight); } else { setWidth(1000); setHeight(1000); } }} aria-label="Reset export settings" className="btn btn-secondary btn-block" style={{ marginTop: 8 }}>↺ Reset</button>
    </div>
  ) : null;

  const exportPanel = (
    <>
      <div className="format-grid">
        {(['png', 'webp', 'jpeg', 'svg'] as const).filter(f => f !== 'jpeg' || panelActive.shapeId === 'square').map(f => (
          <button key={f} className={`format-pill ${exportFormat === f ? 'active' : ''}`} onClick={() => setExportFormat(f)}>
            {f.toUpperCase()}
          </button>
        ))}
      </div>

      {(exportFormat === 'jpeg' || exportFormat === 'webp' || exportFormat === 'png') && (
        <>
          <hr className="divider" />
          <button
            onClick={() => setShowExportSection(prev => { const next = new Set(prev); if (next.has('compress')) next.delete('compress'); else next.add('compress'); return next; })}
            style={{ width: '100%', textAlign: 'left', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text)', fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}
          >
            Compress
            <span style={{ fontSize: 14, opacity: 0.5, transition: 'transform 0.2s', transform: showExportSection.has('compress') ? 'rotate(180deg)' : '' }}>▾</span>
          </button>
          {showExportSection.has('compress') && (
            <div style={{ marginTop: 8 }}>
              <SliderRow label="Best" value={exportQuality} min={0} max={MAX_SAFE_COMPRESSION} unit="" onChange={setExportQuality} />
              {exportQuality > QUALITY_LOSS_THRESHOLD && (
                <div style={{ marginTop: 8, padding: '8px 10px', backgroundColor: 'var(--color-warning, #fbbf24)', color: 'var(--color-text)', borderRadius: '6px', fontSize: '12px', lineHeight: '1.5', border: '1px solid var(--color-border)' }}>
                  ⚠️ <strong>Quality loss detected:</strong> High compression may reduce image quality noticeably. Consider using lower compression or exporting in WebP format for better results.
                </div>
              )}
            </div>
          )}
        </>
      )}

      <hr className="divider" />
      <button
        onClick={() => setShowExportSection(prev => { const next = new Set(prev); if (next.has('resize')) next.delete('resize'); else next.add('resize'); return next; })}
        style={{ width: '100%', textAlign: 'left', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text)', fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}
      >
        Resize
        <span style={{ fontSize: 14, opacity: 0.5, transition: 'transform 0.2s', transform: showExportSection.has('resize') ? 'rotate(180deg)' : '' }}>▾</span>
      </button>
      {showExportSection.has('resize') && (
        <div style={{ marginTop: 4 }}>
           <div className="ratio-presets">
            <button
              type="button"
              className={`filter-preset ${exportWidth === 1080 && exportHeight === 1080 ? 'active' : ''}`}
              onClick={() => { setWidth(1080); setHeight(1080); }}
              aria-pressed={exportWidth === 1080 && exportHeight === 1080}
            >
              <span className="filter-preset-swatch" style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }} aria-hidden="true">1:1</span>
            </button>
            <button
              type="button"
              className={`filter-preset ${exportWidth === 1920 && exportHeight === 1080 ? 'active' : ''}`}
              onClick={() => { setWidth(1920); setHeight(1080); }}
              aria-pressed={exportWidth === 1920 && exportHeight === 1080}
            >
              <span className="filter-preset-swatch" style={{ background: 'linear-gradient(135deg, #34d399, #10b981)' }} aria-hidden="true">16:9</span>
            </button>
            <button
              type="button"
              className={`filter-preset ${exportWidth === 1200 && exportHeight === 900 ? 'active' : ''}`}
              onClick={() => { setWidth(1200); setHeight(900); }}
              aria-pressed={exportWidth === 1200 && exportHeight === 900}
            >
              <span className="filter-preset-swatch" style={{ background: 'linear-gradient(135deg, #60a5fa, #3b82f6)' }} aria-hidden="true">4:3</span>
            </button>
            <button
              type="button"
              className={`filter-preset ${exportWidth === 1800 && exportHeight === 1200 ? 'active' : ''}`}
              onClick={() => { setWidth(1800); setHeight(1200); }}
              aria-pressed={exportWidth === 1800 && exportHeight === 1200}
            >
              <span className="filter-preset-swatch" style={{ background: 'linear-gradient(135deg, #a78bfa, #7c3aed)' }} aria-hidden="true">3:2</span>
            </button>
            <button
              type="button"
              className={`filter-preset ${exportWidth === 1080 && exportHeight === 1920 ? 'active' : ''}`}
              onClick={() => { setWidth(1080); setHeight(1920); }}
              aria-pressed={exportWidth === 1080 && exportHeight === 1920}
            >
              <span className="filter-preset-swatch" style={{ background: 'linear-gradient(135deg, #f472b6, #ec4899)' }} aria-hidden="true">9:16</span>
            </button>
          </div>
          <div className="slider-row" style={{ marginTop: 8 }}>
            <div className="slider-head">
              <label>Width</label>
              <span className="val mono">{exportWidth}px</span>
            </div>
            <input type="number" value={widthInput} onChange={(e) => { const raw = e.target.value; setWidthInput(raw); const n = Number(raw); if (!isNaN(n) && n >= 1) { setExportWidth(n); if (lockAspect) { const ratio = exportHeight / exportWidth; setExportHeight(Math.round(n * ratio)); } } }} aria-label="Export width" style={{ width: '100%', padding: '8px 10px', borderRadius: 6, border: '1px solid var(--color-border)', background: 'var(--color-surface)', color: 'var(--color-text)', fontSize: 14, boxSizing: 'border-box' }} />
            {exportWidth > 0 && exportWidth < 50 && (
              <div style={{ fontSize: 12, color: 'var(--color-warning)', marginTop: 4 }}>⚠ Too small</div>
            )}
          </div>
          <div className="slider-row">
            <div className="slider-head">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <label>Height</label>
                <button
                  onClick={() => setLockAspect(c => !c)}
                  style={{ fontSize: 14, lineHeight: 1, opacity: lockAspect ? 1 : 0.4, color: lockAspect ? 'var(--color-accent)' : 'var(--color-text-muted)', transition: 'opacity 0.15s', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                  aria-label={lockAspect ? 'Unlock aspect ratio' : 'Lock aspect ratio'}
                  title={lockAspect ? 'Aspect ratio locked' : 'Aspect ratio unlocked'}
                >
                  {lockAspect ? '🔗' : '⛓️‍💥'}
                </button>
              </div>
              <span className="val mono">{exportHeight}px</span>
            </div>
            <input type="number" value={heightInput} onChange={(e) => { const raw = e.target.value; setHeightInput(raw); const n = Number(raw); if (!isNaN(n) && n >= 1) { setExportHeight(n); if (lockAspect) { const ratio = exportWidth / exportHeight; setExportWidth(Math.round(n * ratio)); } } }} aria-label="Export height" style={{ width: '100%', padding: '8px 10px', borderRadius: 6, border: '1px solid var(--color-border)', background: 'var(--color-surface)', color: 'var(--color-text)', fontSize: 14, boxSizing: 'border-box' }} />
            {exportHeight > 0 && exportHeight < 50 && (
              <div style={{ fontSize: 12, color: 'var(--color-warning)', marginTop: 4 }}>⚠ Too small</div>
            )}
          </div>
        </div>
      )}

      <hr className="divider" />
      <button className="btn btn-dark btn-block" onClick={handleExportClick} style={{ opacity: active ? 1 : 0.4 }} disabled={!active}>
        <DownloadIcon size={16} /> Export current
      </button>
      {images.length > 1 && (
        <>
          <button
            className="btn btn-secondary btn-block"
            onClick={downloadAllAsZip}
            disabled={batchProgress !== null}
            style={{ marginTop: 8, position: 'relative', overflow: 'hidden' }}
          >
            {batchProgress ? (
              <>
                <span style={{ position: 'relative', zIndex: 1 }}>
                  Exporting {batchProgress.done}/{batchProgress.total}…
                </span>
                <span
                  style={{
                    position: 'absolute', inset: 0, left: 0, top: 0,
                    width: `${(batchProgress.done / batchProgress.total) * 100}%`,
                    background: 'var(--color-accent)', opacity: 0.18, transition: 'width 0.3s',
                  }}
                />
              </>
            ) : `Export all as ZIP (${images.length})`}
          </button>
        </>
      )}
    </>
  );

  // ============================================
  // RENDER
  // ============================================
  return (
    <div className="editor-page-container">
      <div className="editor-shell">
        <h1 className="sr-only">Editor</h1>
      <aside className="editor-panel" aria-label="Shapes panel">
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
        {/* Sample image toggle */}
        {images.length === 0 ? (
          <div className="sample-image-toggle" onClick={loadSample} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); loadSample(); } }}>
            Try with sample image →
          </div>
        ) : hasSample ? (
          <div className="sample-image-toggle loaded" onClick={removeSample} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); removeSample(); } }}>
            ✕ Remove sample image
          </div>
        ) : null}
        {!isMobile || !mobileTab ? (
          <>
            {active && (
              <>
                <div className="canvas-toolbar" role="toolbar" aria-label="Canvas controls">
                  <button onClick={() => setZoom(z => Math.max(0.2, z - 0.1))} aria-label="Zoom out"><ZoomOutIcon /></button>
                  <span className="zoom-val">{Math.round(zoom * 100)}%</span>
                  <button onClick={() => setZoom(z => Math.min(3, z + 0.1))} aria-label="Zoom in"><ZoomInIcon /></button>
                  <span className="divider" />
                  <button onClick={() => setZoom(1)} aria-label="Fit to screen"><FitIcon /></button>
                  <span className="divider" />
                  <button onClick={() => fileInputRef.current?.click()} aria-label="Upload more"><UploadIcon size={16} /></button>
                </div>
                <div
                  className="canvas-stage no-select"
                  style={{
                    width: Math.min(wrapSize.w - (isMobile ? 32 : 80), wrapSize.h - (isMobile ? 100 : 160), isMobile ? 500 : 600) * zoom,
                    height: Math.min(wrapSize.w - (isMobile ? 32 : 80), wrapSize.h - (isMobile ? 100 : 160), isMobile ? 500 : 600) * zoom,
                    maxWidth: 'calc(100% - 16px)',
                    maxHeight: 'calc(100% - 100px)',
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
          </>
        ) : null}
        {images.length === 0 ? (
          <div className="canvas-empty-state" onClick={() => fileInputRef.current?.click()} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileInputRef.current?.click(); } }}>
            <ImageIcon size={64} />
            <h2>Drop an image to begin</h2>
            <p>Change your photo shape to a circle, heart, or star with this <strong>photo shape editor</strong>, photo shape cutter, and photo shape changer. Use it to edit photo shape, convert image to shape online, or turn any pic shape into a custom mask — PNG, JPG, WebP, GIF supported, up to 25 MB. Process up to 5 at once.</p>
            <button className="btn btn-dark" onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}>
              <UploadIcon size={16} /> Upload Image
            </button>
          </div>
        ) : null}

        {/* Drop overlay */}
        <div className={`canvas-dropzone ${isDragging ? 'active' : ''}`}>
          <strong>Drop to add</strong>
        </div>
      </div>

      {/* RIGHT PANEL: Adjust / Effects / BG / Export (desktop only — accordion via tabs) */}
      <aside className="editor-panel right" aria-label="Properties panel">
        <RightPanelTabs
          tab={rightTab} onTabChange={setRightTab}
          adjustPanel={adjustPanel} designPanel={designPanel} exportPanel={exportPanel} exportPreview={exportPreviewTile} hasImage={active !== null} />
      </aside>



      {/* Mobile bottom tabbar */}
      <nav className="mobile-tabbar" aria-label="Mobile controls">
        <div className="mobile-tabbar-row">
          <button className={`mobile-tab ${mobileTab === 'shapes' ? 'active' : ''}`} onClick={() => { setMobileTab(mobileTab === 'shapes' ? null : 'shapes'); }}>
            <ShapesIcon size={22} /><span>Shapes</span>
          </button>
          <button className={`mobile-tab ${mobileTab === 'adjust' ? 'active' : ''}`} onClick={() => { setMobileTab(mobileTab === 'adjust' ? null : 'adjust'); }}>
            <SlidersIcon size={22} /><span>Adjust</span>
          </button>
          <button className={`mobile-tab ${mobileTab === 'design' ? 'active' : ''}`} onClick={() => { setMobileTab(mobileTab === 'design' ? null : 'design'); }}>
            <SparklesIcon size={22} /><span>Design</span>
          </button>
          <button className={`mobile-tab ${mobileTab === 'export' ? 'active' : ''}`} onClick={() => { setMobileTab(mobileTab === 'export' ? null : 'export'); }}>
            <DownloadIcon size={22} /><span>Export</span>
          </button>
        </div>
      </nav>

      {/* Mobile controls drawer — nearly full-screen editing panel */}
      {isMobile && mobileTab !== null && (
        <div className="mobile-controls-drawer">
          <div className="mobile-controls-drawer-header">
            <h3>{mobileTab.charAt(0).toUpperCase() + mobileTab.slice(1)}</h3>
            <button className="btn btn-icon btn-ghost" onClick={() => setMobileTab(null)} aria-label="Close panel">
              <CloseIcon />
            </button>
          </div>
          {active && (
            <div className="mobile-drawer-canvas-section">
              <div className="canvas-toolbar" role="toolbar" aria-label="Canvas controls">
                <button onClick={() => setZoom(z => Math.max(0.2, z - 0.1))} aria-label="Zoom out"><ZoomOutIcon /></button>
                <span className="zoom-val">{Math.round(zoom * 100)}%</span>
                <button onClick={() => setZoom(z => Math.min(3, z + 0.1))} aria-label="Zoom in"><ZoomInIcon /></button>
                <span className="divider" />
                <button onClick={() => setZoom(1)} aria-label="Fit to screen"><FitIcon /></button>
                <span className="divider" />
                <button onClick={() => fileInputRef.current?.click()} aria-label="Upload more"><UploadIcon size={16} /></button>
              </div>
              <div
                className="mobile-drawer-stage-wrap"
                ref={drawerStageRef}
              >
                <div
                  className="canvas-stage no-select"
                  style={{
                    width: '100%', height: '100%',
                    transform: `scale(${zoom})`,
                    transformOrigin: 'center center',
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
              </div>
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
            </div>
          )}
          {!active && (
            <div className="canvas-empty-state" style={{ padding: '40px 24px' }} onClick={() => fileInputRef.current?.click()} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileInputRef.current?.click(); } }}>
              <ImageIcon size={48} />
              <h2>Drop an image to begin</h2>
              <p>PNG, JPG, WebP, GIF — supports files up to 25 MB. Process up to 5 at once.</p>
              <button className="btn btn-dark" onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}>
                <UploadIcon size={16} /> Upload Image
              </button>
            </div>
          )}
          <div
            className="mobile-drawer-panels-section scrollbar-thin"
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={onDropFiles}
          >
            {mobileTab === 'export' && active && (
              <div className="mobile-export-info-bar">
                <span className="mobile-export-info-item">
                  <strong>{exportWidth}×{exportHeight}</strong>
                </span>
                <span className="mobile-export-info-item">
                  {(() => {
                    const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
                    const d = gcd(exportWidth, exportHeight);
                    return `${exportWidth / d}:${exportHeight / d}`;
                  })()}
                </span>
                <span className="mobile-export-info-item">
                  {exportFormat.toUpperCase()}
                </span>
                <span className="mobile-export-info-item mobile-export-info-size">
                  {exportSizeEstimate}
                </span>
              </div>
            )}
            {mobileTab === 'shapes' && shapesPanel}
            {mobileTab === 'adjust' && adjustPanel}
            {mobileTab === 'design' && designPanel}
            {mobileTab === 'export' && exportPanel}
            <div className={`canvas-dropzone ${isDragging ? 'active' : ''}`}>
              <strong>Drop to add</strong>
            </div>
          </div>
        </div>
      )}

      {/* Export preview modal */}
      {showExportModal && exportPreviewDataUrl && (
        <div className="export-modal-overlay" onClick={closeExportModal}>
          <div className="export-modal" onClick={(e) => e.stopPropagation()}>
            <button className="export-modal-close" onClick={closeExportModal} aria-label="Close preview">
              <CloseIcon />
            </button>
            <div className="export-modal-preview">
              <img src={exportPreviewDataUrl} alt="Export preview" loading="lazy" style={{ maxWidth: '100%', height: 'auto', display: 'block' }} />
            </div>
            <div className="export-modal-meta">
              <span>{exportWidth}×{exportHeight}</span>
              <span className="export-modal-estimate">{exportSizeEstimate}</span>
            </div>
            {exportQuality > QUALITY_LOSS_THRESHOLD && exportFormat !== 'svg' && (
              <div style={{ marginBottom: 12, padding: '8px 10px', backgroundColor: 'var(--color-warning, #fbbf24)', color: 'var(--color-text)', borderRadius: '6px', fontSize: '11px', lineHeight: '1.5', border: '1px solid var(--color-border)' }}>
                ⚠️ <strong>Quality loss:</strong> High compression applied. Image may show artifacts.
              </div>
            )}
            {exportFormat === 'jpeg' && active?.bg.type === 'transparent' && (
              <div style={{ marginBottom: 12, padding: '8px 10px', backgroundColor: 'var(--color-warning, #fbbf24)', color: 'var(--color-text)', borderRadius: '6px', fontSize: '11px', lineHeight: '1.5', border: '1px solid var(--color-border)' }}>
                ⚠️ <strong>JPEG doesn't support transparency.</strong> Transparent areas will appear black. Use <strong>PNG</strong> or <strong>WebP</strong> instead.
              </div>
            )}
            <button className="btn btn-dark btn-block" onClick={handleExportDownload}>
              <DownloadIcon size={16} /> Download {exportFormat.toUpperCase()}
            </button>
          </div>
        </div>
      )}

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        style={{ display: 'none' }}
        onChange={(e) => { if (e.target.files) addFiles(e.target.files); e.target.value = ''; }}
      />

      {showLeaveConfirm && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 99999,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(0,0,0,0.5)',
        }}>
          <div style={{
            background: 'var(--color-bg-elevated)', borderRadius: 16, padding: 32,
            maxWidth: 380, width: '90%', textAlign: 'center',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          }}>
            <p style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>Leave the editor?</p>
            <p className="text-muted" style={{ fontSize: 14, marginBottom: 24 }}>Unsaved changes will be lost.</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <button className="btn btn-secondary" onClick={cancelLeave}>Cancel</button>
              <button className="btn btn-primary" onClick={confirmLeave}>Leave</button>
            </div>
          </div>
        </div>
      )}
      </div>

      <section className="editor-guide-section" aria-label="How to use the image shape editor" style={{ padding: '64px 24px 80px', maxWidth: 980, margin: '0 auto', color: 'var(--color-text)' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div className="eyebrow" style={{ marginBottom: 12 }}>User Guide &amp; Documentation</div>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: 16 }}>How to Use the Free Image Shape Editor</h2>
          <p className="text-muted" style={{ fontSize: '1.1rem', lineHeight: 1.7, maxWidth: 760, margin: '0 auto' }}>
            Change Image Shape is a privacy-first web application designed to crop, cutout, and mask photos into custom geometric and organic shapes in seconds. Everything runs locally in your browser using the HTML5 Canvas API and WebAssembly — no image uploads, no server processing, and zero watermarks.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, marginBottom: 56 }}>
          <div style={{ padding: 24, borderRadius: 12, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-accent)', textTransform: 'uppercase', marginBottom: 8 }}>Step 1</div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: 12 }}>Upload Your Photos</h3>
            <p className="text-muted" style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
              Drag and drop any picture onto the canvas or click "Upload Image". The editor supports JPG, PNG, WebP, GIF, and SVG formats up to 25 MB. You can load up to 5 images at once into the filmstrip at the bottom to crop multiple graphics in a single session.
            </p>
          </div>
          <div style={{ padding: 24, borderRadius: 12, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-accent)', textTransform: 'uppercase', marginBottom: 8 }}>Step 2</div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: 12 }}>Pick Your Shape Mask</h3>
            <p className="text-muted" style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
              Choose from over 50 built-in vector masks across six categories: Popular (Circle, Heart, Star, Hexagon), Basic (Square, Rounded Square, Squircle, Triangle), Geometric (Diamond, Octagon, Chevron), and Organic Blobs. You can also paste your own custom SVG path string.
            </p>
          </div>
          <div style={{ padding: 24, borderRadius: 12, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-accent)', textTransform: 'uppercase', marginBottom: 8 }}>Step 3</div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: 12 }}>Position, Scale &amp; Rotate</h3>
            <p className="text-muted" style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
              Click and drag directly on the canvas to place your subject right at the focal center of the mask. Adjust the Scale slider to zoom in or zoom out, and use the Rotation slider (0° to 360°) to align angles or create dynamic tilted compositions.
            </p>
          </div>
          <div style={{ padding: 24, borderRadius: 12, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-accent)', textTransform: 'uppercase', marginBottom: 8 }}>Step 4</div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: 12 }}>Apply Filters &amp; Effects</h3>
            <p className="text-muted" style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
              Fine-tune brightness, contrast, saturation, and blur in the Adjust tab. Select one-click filter presets such as Black &amp; White, Sepia, Vintage, Cool, or Warm. In the Design tab, add outer borders with custom width and hex color, outer glows, or drop shadows.
            </p>
          </div>
          <div style={{ padding: 24, borderRadius: 12, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-accent)', textTransform: 'uppercase', marginBottom: 8 }}>Step 5</div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: 12 }}>Select Background Style</h3>
            <p className="text-muted" style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
              Keep the background transparent (checkered grid) for stickers, profile pictures, and overlays that blend into website UI. Alternatively, fill the space around the shape with any solid hex color or a 2-stop linear gradient for slide decks and banner graphics.
            </p>
          </div>
          <div style={{ padding: 24, borderRadius: 12, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-accent)', textTransform: 'uppercase', marginBottom: 8 }}>Step 6</div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: 12 }}>Export &amp; Batch Download</h3>
            <p className="text-muted" style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
              Open the Export tab to select PNG, WebP, JPEG, or SVG. Customize the pixel dimensions up to 4000×4000 px, check the live compressed file size estimate, and download your image instantly or export all 5 images packed inside a single ZIP file.
            </p>
          </div>
        </div>

        <div style={{ marginBottom: 56 }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: 16 }}>Supported Export Formats &amp; Specifications</h2>
          <p className="text-muted" style={{ fontSize: '1rem', lineHeight: 1.6, marginBottom: 24 }}>
            Different platforms and use cases require different image formats. Here is how each format performs when exporting shaped cutouts:
          </p>
          <div style={{ overflowX: 'auto', background: 'var(--color-bg-elevated)', borderRadius: 12, border: '1px solid var(--color-border)', padding: 16 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.95rem', lineHeight: 1.6 }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
                  <th style={{ padding: '12px 16px', fontWeight: 600 }}>Format</th>
                  <th style={{ padding: '12px 16px', fontWeight: 600 }}>Transparency Support</th>
                  <th style={{ padding: '12px 16px', fontWeight: 600 }}>Primary Use Case</th>
                  <th style={{ padding: '12px 16px', fontWeight: 600 }}>Max Supported Resolution</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <td style={{ padding: '12px 16px', fontWeight: 600 }}>PNG</td>
                  <td style={{ padding: '12px 16px' }}>Yes (Full 32-bit alpha channel)</td>
                  <td style={{ padding: '12px 16px' }}>Profile avatars (LinkedIn, Discord), stickers, print merchandise</td>
                  <td style={{ padding: '12px 16px' }}>Up to 4000×4000 px lossless</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <td style={{ padding: '12px 16px', fontWeight: 600 }}>WebP</td>
                  <td style={{ padding: '12px 16px' }}>Yes (Lossy &amp; lossless alpha)</td>
                  <td style={{ padding: '12px 16px' }}>Websites, blogs, Core Web Vitals optimization (30% smaller than PNG)</td>
                  <td style={{ padding: '12px 16px' }}>Up to 4000×4000 px</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <td style={{ padding: '12px 16px', fontWeight: 600 }}>JPEG</td>
                  <td style={{ padding: '12px 16px' }}>No (Opaque background color applied)</td>
                  <td style={{ padding: '12px 16px' }}>Social media feed posts, presentation slides, email newsletters</td>
                  <td style={{ padding: '12px 16px' }}>Up to 4000×4000 px</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <td style={{ padding: '12px 16px', fontWeight: 600 }}>SVG</td>
                  <td style={{ padding: '12px 16px' }}>Yes (Vector &lt;clipPath&gt; container)</td>
                  <td style={{ padding: '12px 16px' }}>Vector design software, Cricut craft machines, responsive web UI</td>
                  <td style={{ padding: '12px 16px' }}>Infinite vector resolution</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div style={{ marginBottom: 56 }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: 20 }}>Frequently Asked Questions About the Editor</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: 20 }}>
            <div style={{ padding: 20, borderRadius: 10, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: 8 }}>Is Change Image Shape 100% free with no watermarks?</h3>
              <p className="text-muted" style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>
                Yes. All 50+ shape masks, photo adjustment sliders, filter presets, borders, and exports are completely free. There are no watermarks applied to your images and no account registration is required.
              </p>
            </div>
            <div style={{ padding: 20, borderRadius: 10, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: 8 }}>Are my uploaded photos sent to a remote server?</h3>
              <p className="text-muted" style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>
                No. The entire photo shape editor is a client-side web application. Your photos are read into your browser's local memory and processed using WebAssembly and HTML5 Canvas. No picture data ever leaves your device.
              </p>
            </div>
            <div style={{ padding: 20, borderRadius: 10, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: 8 }}>How do I export with a transparent background?</h3>
              <p className="text-muted" style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>
                Leave the Background setting on Transparent (the default checkered backdrop) and choose either PNG or WebP in the Export panel. Both formats preserve alpha channel transparency, ensuring only your shape cutout displays on other platforms.
              </p>
            </div>
            <div style={{ padding: 20, borderRadius: 10, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: 8 }}>Can I edit multiple pictures at the same time?</h3>
              <p className="text-muted" style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>
                Yes. You can add up to 5 images to the editor session. Switch between images by clicking their preview thumbnail in the filmstrip. In the Export tab, click "Export all as ZIP" to download all processed cutouts in a single archive.
              </p>
            </div>
            <div style={{ padding: 20, borderRadius: 10, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: 8 }}>What is the maximum output resolution?</h3>
              <p className="text-muted" style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>
                You can export up to 4000×4000 pixels. The editor renders directly from your original image dimensions, ensuring high-DPI and crisp 4K Retina quality without pixelation or compression artifacts.
              </p>
            </div>
            <div style={{ padding: 20, borderRadius: 10, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: 8 }}>Can I use custom SVG shapes as masks?</h3>
              <p className="text-muted" style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>
                Yes. In the shapes panel, navigate to the Custom SVG option and paste any valid SVG path string (d="..."). The editor normalizes the vector coordinates to fit your image canvas seamlessly.
              </p>
            </div>
            <div style={{ padding: 20, borderRadius: 10, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: 8 }}>Does the editor work offline?</h3>
              <p className="text-muted" style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>
                Yes. Once the page is loaded in your browser, all scripts and WebAssembly codecs are cached locally. You can disconnect from the internet or use airplane mode, and the editor will continue to function completely offline.
              </p>
            </div>
            <div style={{ padding: 20, borderRadius: 10, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: 8 }}>What shapes work best for profile pictures?</h3>
              <p className="text-muted" style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>
                The Circle and Squircle shapes are the industry standards for social media avatars. A Circle is ideal for Instagram, Twitter, and LinkedIn, while a Squircle provides the modern Apple iOS and Discord badge aesthetic.
              </p>
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'center', padding: '32px 20px', borderRadius: 12, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 8 }}>Explore Shape Guides &amp; Tutorials</h3>
          <p className="text-muted" style={{ fontSize: '0.95rem', marginBottom: 20 }}>
            Learn dedicated techniques for specific shapes or discover popular social media size guides:
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="/shapes/circle" className="btn btn-ghost btn-sm">Circle Crop Guide</a>
            <a href="/shapes/heart" className="btn btn-ghost btn-sm">Heart Cutout Guide</a>
            <a href="/shapes/star" className="btn btn-ghost btn-sm">Star Shape Guide</a>
            <a href="/shapes/squircle" className="btn btn-ghost btn-sm">Squircle Guide</a>
            <a href="/shapes/rounded-square" className="btn btn-ghost btn-sm">Rounded Square Guide</a>
            <a href="/shapes" className="btn btn-ghost btn-sm">All 13 Shape Masks</a>
            <a href="/tools" className="btn btn-ghost btn-sm">All Image Tools</a>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================
// SUB-COMPONENTS
// ============================================

interface RightPanelProps {
  tab: 'adjust' | 'design' | 'export';
  onTabChange: (tab: 'adjust' | 'design' | 'export') => void;
  adjustPanel: React.ReactNode;
  designPanel: React.ReactNode;
  exportPanel: React.ReactNode;
  exportPreview: React.ReactNode;
  hasImage: boolean;
}

function RightPanelTabs({ tab, onTabChange, adjustPanel, designPanel, exportPanel, exportPreview, hasImage }: RightPanelProps) {
  const panels: Record<string, React.ReactNode> = { adjust: adjustPanel, design: designPanel, export: exportPanel };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="panel-header" style={{ padding: 0, borderBottom: '1px solid var(--color-border)', flexShrink: 0 }}>
        <div style={{ display: 'flex', width: '100%' }}>
          {(['adjust', 'design', 'export'] as const).map(t => (
            <button
              key={t}
              onClick={() => onTabChange(t)}
              style={{
                flex: 1, padding: '14px 8px', fontSize: 12, fontWeight: 600,
                color: tab === t ? 'var(--color-text)' : 'var(--color-text-muted)',
                background: tab === t ? 'var(--color-bg-muted)' : 'transparent',
                borderBottom: tab === t ? `2px solid ${hasImage ? 'var(--color-accent)' : 'var(--color-border-strong)'}` : '2px solid transparent',
                textTransform: 'uppercase', letterSpacing: '0.06em',
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      {tab === 'export' && exportPreview}
      <div className="panel-content scrollbar-thin" style={{ flex: 1, overflowY: 'auto' }}>
        {panels[tab]}
      </div>
    </div>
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



// ============================================
// UTILITIES
// ============================================


