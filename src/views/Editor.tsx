import { useState, useEffect, useRef, useCallback, useMemo, useId } from 'react';
import { SHAPES, SHAPE_CATEGORIES, getShapeById, generateBlobPath, type CategoryName } from '../shapes';
import { showToast, useMediaQuery, useDebouncedCallback } from '../hooks';
import { loadImage, compressPng, triggerDownload, formatBytes, MAX_FILE_SIZE } from '../image-utils';
import { useEncodeWorker } from '../useEncodeWorker';
import { consumePendingFile } from '../pending-upload';
import { ToastHost } from '../components/ToastHost';
import {
  UploadIcon, DownloadIcon, PlusIcon, ZoomInIcon, ZoomOutIcon, FitIcon,
  ShapesIcon, SlidersIcon, SparklesIcon, ImageIcon, CloseIcon,
} from '../Icons';

const SAMPLE_IMAGE_SRC = '/sample-photo.webp';
const MAX_EXPORT_DIM = 4000;

function clampDimensions(w: number, h: number, maxDim = MAX_EXPORT_DIM): { w: number; h: number } {
  if (w <= maxDim && h <= maxDim) return { w: Math.max(1, w), h: Math.max(1, h) };
  const scale = maxDim / Math.max(w, h);
  return {
    w: Math.max(1, Math.round(w * scale)),
    h: Math.max(1, Math.round(h * scale)),
  };
}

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



type DrawMode = 'none' | 'polygon' | 'freehand';

interface Point2D {
  x: number;
  y: number;
}

interface SvgMeta {
  _svgMeta: true;
  vbX: number;
  vbY: number;
  vbW: number;
  vbH: number;
  d: string;
}

function parseSvgMeta(rawPath: string): SvgMeta | null {
  try {
    const parsed = JSON.parse(rawPath);
    if (parsed && parsed._svgMeta && typeof parsed.d === 'string') {
      return parsed as SvgMeta;
    }
  } catch { /* raw SVG path string */ }
  return null;
}

function elementToPathD(el: Element): string {
  const tag = el.tagName.toLowerCase();
  if (tag === 'path') return (el.getAttribute('d') || '').trim();
  if (tag === 'polygon' || tag === 'polyline') {
    const raw = (el.getAttribute('points') || '').trim();
    const nums = raw.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi);
    if (!nums || nums.length < 4) return '';
    const pairs: string[] = [];
    for (let i = 0; i + 1 < nums.length; i += 2) {
      pairs.push(`${nums[i]},${nums[i + 1]}`);
    }
    return `M${pairs.join('L')}${tag === 'polygon' ? 'Z' : ''}`;
  }
  if (tag === 'rect') {
    const x = parseFloat(el.getAttribute('x') || '0') || 0;
    const y = parseFloat(el.getAttribute('y') || '0') || 0;
    const w = parseFloat(el.getAttribute('width') || '0') || 0;
    const h = parseFloat(el.getAttribute('height') || '0') || 0;
    if (w <= 0 || h <= 0) return '';
    const rx = Math.min(parseFloat(el.getAttribute('rx') || '0') || 0, w / 2);
    const ry = Math.min(parseFloat(el.getAttribute('ry') || String(rx)) || rx, h / 2);
    if (rx <= 0 && ry <= 0) return `M${x},${y}H${x + w}V${y + h}H${x}Z`;
    return `M${x + rx},${y}H${x + w - rx}Q${x + w},${y} ${x + w},${y + ry}V${y + h - ry}Q${x + w},${y + h} ${x + w - rx},${y + h}H${x + rx}Q${x},${y + h} ${x},${y + h - ry}V${y + ry}Q${x},${y} ${x + rx},${y}Z`;
  }
  if (tag === 'circle') {
    const cx = parseFloat(el.getAttribute('cx') || '0') || 0;
    const cy = parseFloat(el.getAttribute('cy') || '0') || 0;
    const r = parseFloat(el.getAttribute('r') || '0') || 0;
    if (r <= 0) return '';
    return `M${cx - r},${cy}A${r},${r} 0 1,0 ${cx + r},${cy}A${r},${r} 0 1,0 ${cx - r},${cy}Z`;
  }
  if (tag === 'ellipse') {
    const cx = parseFloat(el.getAttribute('cx') || '0') || 0;
    const cy = parseFloat(el.getAttribute('cy') || '0') || 0;
    const rx = parseFloat(el.getAttribute('rx') || '0') || 0;
    const ry = parseFloat(el.getAttribute('ry') || '0') || 0;
    if (rx <= 0 || ry <= 0) return '';
    return `M${cx - rx},${cy}A${rx},${ry} 0 1,0 ${cx + rx},${cy}A${rx},${ry} 0 1,0 ${cx - rx},${cy}Z`;
  }
  return '';
}

function measureRawPathBBox(d: string): { x: number; y: number; w: number; h: number } | null {
  try {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.style.cssText = 'position:absolute;width:0;height:0;visibility:hidden;pointer-events:none';
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    svg.appendChild(path);
    document.body.appendChild(svg);
    const bbox = path.getBBox();
    document.body.removeChild(svg);
    if (bbox.width > 0 && bbox.height > 0) {
      return { x: bbox.x, y: bbox.y, w: bbox.width, h: bbox.height };
    }
  } catch { /* ignore invalid SVG measurement */ }
  return null;
}

function parseCustomSvgInput(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  if (trimmed.includes('<')) {
    const markup = /<svg[\s>]/i.test(trimmed)
      ? trimmed
      : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${trimmed}</svg>`;
    const doc = new DOMParser().parseFromString(markup, 'image/svg+xml');
    if (doc.querySelector('parsererror')) return null;
    const svgEl = doc.querySelector('svg');
    if (!svgEl) return null;

    const parts: string[] = [];
    svgEl.querySelectorAll('path, polygon, polyline, rect, circle, ellipse').forEach((el) => {
      if (el.closest('defs, clipPath, mask')) return;
      const d = elementToPathD(el);
      if (d) parts.push(d);
    });
    if (!parts.length) return null;
    const d = parts.join(' ');

    const vbAttr = svgEl.getAttribute('viewBox');
    let vbX = 0, vbY = 0, vbW = 100, vbH = 100;
    let hasBounds = false;
    if (vbAttr) {
      const nums = vbAttr.trim().split(/[\s,]+/).map(Number);
      if (nums.length === 4 && nums.every(Number.isFinite) && nums[2] > 0 && nums[3] > 0) {
        [vbX, vbY, vbW, vbH] = nums;
        hasBounds = true;
      }
    }
    if (!hasBounds) {
      const wAttr = parseFloat(svgEl.getAttribute('width') || '');
      const hAttr = parseFloat(svgEl.getAttribute('height') || '');
      if (Number.isFinite(wAttr) && wAttr > 0 && Number.isFinite(hAttr) && hAttr > 0) {
        vbW = wAttr;
        vbH = hAttr;
        hasBounds = true;
      }
    }
    if (!hasBounds) {
      const bbox = measureRawPathBBox(d);
      if (bbox) {
        vbX = bbox.x;
        vbY = bbox.y;
        vbW = bbox.w;
        vbH = bbox.h;
      }
    }
    const meta: SvgMeta = { _svgMeta: true, vbX, vbY, vbW, vbH, d };
    return JSON.stringify(meta);
  }

  // Raw path "d" string
  if (!/^[Mm]\s*-?\d/.test(trimmed)) return null;
  const bbox = measureRawPathBBox(trimmed);
  if (!bbox) return null;
  // Keep 0..100 paths native; normalize larger/offset icon paths automatically
  if (bbox.x >= -5 && bbox.y >= -5 && bbox.x + bbox.w <= 105 && bbox.y + bbox.h <= 105) {
    return trimmed;
  }
  const meta: SvgMeta = { _svgMeta: true, vbX: bbox.x, vbY: bbox.y, vbW: bbox.w, vbH: bbox.h, d: trimmed };
  return JSON.stringify(meta);
}

function pointsToSvgPath(points: Point2D[], smooth: boolean): string {
  if (points.length < 3) return '';
  if (!smooth) {
    const coords = points.map(p => `${p.x.toFixed(2)},${p.y.toFixed(2)}`);
    return `M${coords[0]}L${coords.slice(1).join('L')}Z`;
  }
  // Decimate dense freehand points while preserving silhouette
  const pts: Point2D[] = [points[0]];
  for (let i = 1; i < points.length; i++) {
    const prev = pts[pts.length - 1];
    if (Math.hypot(points[i].x - prev.x, points[i].y - prev.y) >= 2.2) {
      pts.push(points[i]);
    }
  }
  if (pts.length < 3) return pointsToSvgPath(points, false);
  // Close seamlessly if end is very close to start
  if (Math.hypot(pts[pts.length - 1].x - pts[0].x, pts[pts.length - 1].y - pts[0].y) < 2.0) {
    pts.pop();
  }
  if (pts.length < 3) return pointsToSvgPath(points, false);

  let d = `M${pts[0].x.toFixed(2)},${pts[0].y.toFixed(2)}`;
  for (let i = 0; i < pts.length; i++) {
    const p0 = pts[(i - 1 + pts.length) % pts.length];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % pts.length];
    const p3 = pts[(i + 2) % pts.length];
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C${c1x.toFixed(2)},${c1y.toFixed(2)} ${c2x.toFixed(2)},${c2y.toFixed(2)} ${p2.x.toFixed(2)},${p2.y.toFixed(2)}`;
  }
  return d + ' Z';
}

// ============================================
// HELPERS
// ============================================
function buildSvgExportMarkup(canvas: HTMLCanvasElement, item: ImageItem): string {
  const outW = canvas.width;
  const outH = canvas.height;
  const dataUrl = canvas.toDataURL('image/png');
  const size = Math.min(outW, outH);
  const ox = (outW - size) / 2;
  const oy = (outH - size) / 2;

  let pathD = '';
  let transform = `translate(${ox.toFixed(2)} ${oy.toFixed(2)}) scale(${(size / 100).toFixed(6)})`;

  if (item.shapeId === 'custom' && item.customSvgPath) {
    const meta = parseSvgMeta(item.customSvgPath);
    if (meta) {
      pathD = meta.d;
      const scale = size / Math.max(meta.vbW, meta.vbH);
      const tx = ox + (size - meta.vbW * scale) / 2 - meta.vbX * scale;
      const ty = oy + (size - meta.vbH * scale) / 2 - meta.vbY * scale;
      transform = `translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${scale.toFixed(6)})`;
    } else {
      pathD = item.customSvgPath;
    }
  } else {
    const s = getShapeById(item.shapeId);
    pathD = s?.path || '';
  }

  const safeD = pathD.replace(/"/g, '&quot;');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${outW} ${outH}">` +
    `<clipPath id="m"><path d="${safeD}" transform="${transform}"/></clipPath>` +
    `<image href="${dataUrl}" width="${outW}" height="${outH}" clip-path="url(#m)"/></svg>`;
}

function generateSvgBlob(canvas: HTMLCanvasElement, item: ImageItem): Blob {
  return new Blob([buildSvgExportMarkup(canvas, item)], { type: 'image/svg+xml' });
}

function applyCustomSvgPath(rawPath: string, _ctx: CanvasRenderingContext2D, size: number): Path2D {
  const meta = parseSvgMeta(rawPath);
  if (meta) {
    const { vbX, vbY, vbW, vbH, d } = meta;
    const scale = size / Math.max(vbW, vbH);
    const offsetX = (size - vbW * scale) / 2 - vbX * scale;
    const offsetY = (size - vbH * scale) / 2 - vbY * scale;
    const m = new DOMMatrix().translate(offsetX, offsetY).scale(scale, scale);
    const p = new Path2D();
    p.addPath(new Path2D(d), m);
    return p;
  }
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

function drawTransformedImage(item: ImageItem, ctx: CanvasRenderingContext2D, size: number) {
  if (!item.img) return;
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

  if (preset.overlay) {
    ctx.filter = 'none';
    ctx.globalCompositeOperation = preset.overlay.mode;
    ctx.globalAlpha = preset.overlay.alpha;
    ctx.fillStyle = preset.overlay.color;
    ctx.fillRect(0, 0, size, size);
  }
}

// Override renderer to use custom svg path when needed
function renderItem(item: ImageItem, ctx: CanvasRenderingContext2D, w: number, h?: number, fillTransparentWhite = false) {
  const size = Math.min(w, h ?? w);
  const useH = h ?? w;
  const ox = (w - size) / 2;
  const oy = (useH - size) / 2;

  ctx.save();
  ctx.clearRect(0, 0, w, useH);

  // BG fills entire canvas
  if (item.bg.type === 'transparent' && fillTransparentWhite) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, useH);
  } else if (item.bg.type === 'solid') {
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
  drawTransformedImage(item, ctx, size);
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
  const [blobComplexity, setBlobComplexity] = useState<number>(6);
  const [customSvgInput, setCustomSvgInput] = useState<string>('');
  const [svgDragOver, setSvgDragOver] = useState<boolean>(false);
  const [drawMode, setDrawMode] = useState<DrawMode>('none');
  const [drawPoints, setDrawPoints] = useState<Point2D[]>([]);
  const [hoverPoint, setHoverPoint] = useState<Point2D | null>(null);
  const [rightTab, setRightTab] = useState<'adjust' | 'design' | 'export'>('adjust');
  // Batch export progress  { done: number; total: number } | null
  const [batchProgress, setBatchProgress] = useState<{ done: number; total: number } | null>(null);

  const [showLeaveConfirm, setShowLeaveConfirm] = useState(false);
  const [hasDirtyEdits, setHasDirtyEdits] = useState(false);

  const hasUnsaved = images.length > 0 && hasDirtyEdits;
  const hasUnsavedRef = useRef(hasUnsaved);
  hasUnsavedRef.current = hasUnsaved;
  const isLeavingRef = useRef(false);
  const guardArmedRef = useRef(false);
  const pendingNavUrlRef = useRef<string | null>(null);
  const userChangedShapeRef = useRef(false);

  // Clear any stale history sentinel or legacy IndexedDB image cache on mount
  useEffect(() => {
    try {
      if (window.history.state?.editorGuard) {
        const nextState = { ...window.history.state };
        delete nextState.editorGuard;
        window.history.replaceState(nextState, '', window.location.href);
      }
    } catch { /* ignore */ }
    try {
      if (typeof indexedDB !== 'undefined') {
        indexedDB.deleteDatabase('ois_editor_db');
      }
    } catch { /* ignore */ }
  }, []);

  const confirmLeave = useCallback(() => {
    isLeavingRef.current = true;
    guardArmedRef.current = false;
    setShowLeaveConfirm(false);
    const targetUrl = pendingNavUrlRef.current;
    pendingNavUrlRef.current = null;
    if (targetUrl) {
      window.location.assign(targetUrl);
      return;
    }
    const stepsBack = 2;
    if (window.history.length > stepsBack) {
      window.history.go(-stepsBack);
    } else {
      window.location.replace('/');
    }
  }, []);

  const cancelLeave = useCallback(() => {
    pendingNavUrlRef.current = null;
    setShowLeaveConfirm(false);
  }, []);

  // Warn on tab close / refresh only for genuine unsaved work
  useEffect(() => {
    if (!hasUnsaved) return;
    const handler = (e: BeforeUnloadEvent) => {
      if (isLeavingRef.current) return;
      e.preventDefault();
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [hasUnsaved]);

  // Intercept in-page header/link navigation (e.g. logo click) with custom modal instead of native alert
  useEffect(() => {
    if (!hasUnsaved) return;
    const onDocClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as Element | null)?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('#') || anchor.target === '_blank' || anchor.hasAttribute('download')) return;
      let targetUrl: URL;
      try {
        targetUrl = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (targetUrl.origin !== window.location.origin) return;
      if (targetUrl.pathname === window.location.pathname && targetUrl.search === window.location.search) return;
      e.preventDefault();
      pendingNavUrlRef.current = targetUrl.href;
      setShowLeaveConfirm(true);
    };
    document.addEventListener('click', onDocClick, true);
    return () => document.removeEventListener('click', onDocClick, true);
  }, [hasUnsaved]);

  // Warn on browser / mobile Back button when editor has unsaved edits
  useEffect(() => {
    const onPopState = () => {
      if (isLeavingRef.current || !hasUnsavedRef.current) return;
      if (!window.history.state?.editorGuard) {
        const baseState =
          window.history.state && typeof window.history.state === 'object'
            ? window.history.state
            : {};
        window.history.pushState({ ...baseState, editorGuard: true }, '', window.location.href);
        guardArmedRef.current = true;
        pendingNavUrlRef.current = null;
        setShowLeaveConfirm(true);
      }
    };
    window.addEventListener('popstate', onPopState, true);
    return () => window.removeEventListener('popstate', onPopState, true);
  }, []);

  // Close leave confirmation or export modal on Escape
  useEffect(() => {
    if (!showLeaveConfirm && !showExportModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (showLeaveConfirm) {
          cancelLeave();
        } else if (showExportModal) {
          setShowExportModal(false);
          setExportPreviewDataUrl(prev => { if (prev) URL.revokeObjectURL(prev); return null; });
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showLeaveConfirm, showExportModal, cancelLeave]);

  // Web Worker encoder (prevents UI freeze on large files)
  const { encode: workerEncode } = useEncodeWorker();

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const exportPreviewRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const svgFileInputRef = useRef<HTMLInputElement>(null);
  const customSvgWrapRef = useRef<HTMLDivElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const drawerStageRef = useRef<HTMLDivElement>(null);
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null);
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const initialPinchDistRef = useRef(0);
  const initialPinchZoomRef = useRef(1);
  const zoomRef = useRef(zoom);
  zoomRef.current = zoom;
  const initialSizeSet = useRef(false);
  const draggingVertexRef = useRef<number | null>(null);
  const dragStartPtRef = useRef<Point2D | null>(null);
  const vertexMovedRef = useRef(false);
  const isDrawingStrokeRef = useRef(false);
  const drawPointsRef = useRef<Point2D[]>(drawPoints);
  drawPointsRef.current = drawPoints;
  const pendingDrawModeRef = useRef<DrawMode | null>(null);
  const pendingSvgFocusRef = useRef(false);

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

  // Default export size to original image dimensions on first load (clamped safely)
  useEffect(() => {
    if (active?.img && !initialSizeSet.current) {
      const clamped = clampDimensions(active.img.naturalWidth, active.img.naturalHeight);
      setWidth(clamped.w);
      setHeight(clamped.h);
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

      if (file.size > MAX_FILE_SIZE) {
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
        setImages(prev => [...prev, item]);
        setActiveId(item.id);
        setHasDirtyEdits(true);
        added++;
      } catch (e) {
        URL.revokeObjectURL(url);
        showToast(`Failed to load "${file.name}"`, 'danger');
      }
    }
    if (added > 0) showToast(`Added ${added} image${added === 1 ? '' : 's'}`, 'success');
  }, [pendingShapeId]);

  const removeImage = useCallback((id: string) => {
    const prev = imagesRef.current;
    const item = prev.find(i => i.id === id);
    if (item && item.src !== SAMPLE_IMAGE_SRC) URL.revokeObjectURL(item.src);
    const next = prev.filter(i => i.id !== id);
    imagesRef.current = next;
    setImages(next);
    if (activeId === id) {
      setActiveId(next[0]?.id ?? null);
    }
    if (next.length === 0) {
      setHasDirtyEdits(false);
      initialSizeSet.current = false;
    }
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
        shapeId: pendingShapeId,
        adjust: { ...DEFAULT_ADJUST },
        effects: { ...DEFAULT_EFFECTS },
        bg: { ...DEFAULT_BG },
      };
      setImages([item]);
      setActiveId(item.id);
      setHasDirtyEdits(false);
    } catch { /* silent */ }
  }, [pendingShapeId]);

  // Remove sample image
  const removeSample = useCallback(() => {
    const prev = imagesRef.current;
    const next = prev.filter(i => i.src !== SAMPLE_IMAGE_SRC);
    imagesRef.current = next;
    setImages(next);
    if (next.length !== prev.length && activeId && prev.find(i => i.id === activeId)?.src === SAMPLE_IMAGE_SRC) {
      setActiveId(next[0]?.id ?? null);
    }
    if (next.length === 0) {
      setHasDirtyEdits(false);
      initialSizeSet.current = false;
    }
  }, [activeId]);

  // Load pending file from homepage drop zone (IndexedDB across MPA load) or shape preset
  useEffect(() => {
    const legacyUrl = sessionStorage.getItem('shape-editor-pending-url');
    const preset = sessionStorage.getItem('shape-editor-preset');
    sessionStorage.removeItem('shape-editor-pending-url');
    sessionStorage.removeItem('shape-editor-preset');
    const targetShape = preset && getShapeById(preset) ? preset : 'circle';
    if (preset && getShapeById(preset)) {
      setPendingShapeId(preset);
    }

    (async () => {
      let url = legacyUrl;
      let fileName = 'uploaded-image';
      if (!url) {
        const pending = await consumePendingFile();
        if (pending) {
          if (pending.blob.size > MAX_FILE_SIZE) {
            showToast(`"${pending.name || 'Image'}" is over 25 MB.`, 'danger');
            return;
          }
          url = URL.createObjectURL(pending.blob);
          fileName = pending.name || 'uploaded-image';
        }
      }
      if (!url) return;
      try {
        const img = await loadImage(url);
        const item: ImageItem = {
          id: `img-${Date.now()}-pending`,
          name: fileName,
          src: url,
          img,
          shapeId: targetShape,
          adjust: { ...DEFAULT_ADJUST },
          effects: { ...DEFAULT_EFFECTS },
          bg: { ...DEFAULT_BG },
        };
        setImages([item]);
        setActiveId(item.id);
        setHasDirtyEdits(true);
      } catch {
        URL.revokeObjectURL(url);
      }
    })();
  }, []);

  // Cleanup blob URLs on unmount — track via ref so cleanup sees current images
  const imagesRef = useRef(images);
  imagesRef.current = images;
  useEffect(() => {
    return () => {
      imagesRef.current.forEach(i => {
        if (i.src !== SAMPLE_IMAGE_SRC) URL.revokeObjectURL(i.src);
      });
    };
  }, []);

  // ============================================
  // UPDATE HELPERS
  // ============================================
  const updateActive = useCallback((patch: Partial<ImageItem>) => {
    if (!activeId) return;
    setHasDirtyEdits(true);
    setImages(prev => prev.map(i => i.id === activeId ? { ...i, ...patch } : i));
  }, [activeId]);

  const updateAdjust = useCallback((patch: Partial<AdjustConfig>) => {
    if (!activeId) return;
    setHasDirtyEdits(true);
    setImages(prev => prev.map(i => i.id === activeId ? { ...i, adjust: { ...i.adjust, ...patch } } : i));
  }, [activeId]);

  const updateEffects = useCallback((patch: Partial<EffectConfig>) => {
    if (!activeId) return;
    setHasDirtyEdits(true);
    setImages(prev => prev.map(i => i.id === activeId ? { ...i, effects: { ...i.effects, ...patch } } : i));
  }, [activeId]);

  const updateBg = useCallback((patch: Partial<BgConfig>) => {
    if (!activeId) return;
    setHasDirtyEdits(true);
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
        if (drawMode !== 'none' && item.img) {
          // Show full unclipped image while tracing an irregular outline
          ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
          drawTransformedImage(item, ctx, CANVAS_SIZE);
          ctx.filter = 'none';
          ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
          ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

          const pts = drawPoints;
          if (pts.length > 0) {
            const path = new Path2D();
            path.moveTo((pts[0].x / 100) * CANVAS_SIZE, (pts[0].y / 100) * CANVAS_SIZE);
            for (let i = 1; i < pts.length; i++) {
              path.lineTo((pts[i].x / 100) * CANVAS_SIZE, (pts[i].y / 100) * CANVAS_SIZE);
            }
            if (drawMode === 'polygon' && hoverPoint && draggingVertexRef.current === null) {
              path.lineTo((hoverPoint.x / 100) * CANVAS_SIZE, (hoverPoint.y / 100) * CANVAS_SIZE);
            }
            if (pts.length >= 3) {
              const previewClose = new Path2D(path);
              previewClose.closePath();
              ctx.save();
              ctx.clip(previewClose);
              drawTransformedImage(item, ctx, CANVAS_SIZE);
              ctx.restore();
            }
            ctx.save();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 4;
            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';
            ctx.stroke(path);
            ctx.strokeStyle = '#fa5d29';
            ctx.lineWidth = 2.5;
            ctx.setLineDash(drawMode === 'polygon' ? [10, 6] : []);
            ctx.stroke(path);
            ctx.restore();

            if (drawMode === 'polygon') {
              pts.forEach((p, idx) => {
                const px = (p.x / 100) * CANVAS_SIZE;
                const py = (p.y / 100) * CANVAS_SIZE;
                ctx.save();
                ctx.beginPath();
                ctx.arc(px, py, idx === 0 && pts.length >= 3 ? 11 : 8, 0, Math.PI * 2);
                ctx.fillStyle = idx === 0 ? '#fa5d29' : '#ffffff';
                ctx.fill();
                ctx.lineWidth = 3;
                ctx.strokeStyle = idx === 0 ? '#ffffff' : '#fa5d29';
                ctx.stroke();
                ctx.restore();
              });
            }
          }
        } else {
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
        }
      } else {
        ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
      }
    });
    return () => cancelAnimationFrame(rafRef.current);
  }, [active, mobileTab, drawMode, drawPoints, hoverPoint]);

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

  // Size estimate (debounced, renders at full output size via off-thread worker for accuracy)
  const estimateSeqRef = useRef(0);
  const debouncedSizeEstimate = useDebouncedCallback(() => {
    if (!active) return;
    const seq = ++estimateSeqRef.current;
    const outW = Math.min(MAX_EXPORT_DIM, Math.max(1, exportWidth));
    const outH = Math.min(MAX_EXPORT_DIM, Math.max(1, exportHeight));
    const full = document.createElement('canvas');
    full.width = outW; full.height = outH;
    const fctx = full.getContext('2d');
    if (!fctx) return;
    renderItem(active, fctx, outW, outH, exportFormat === 'jpeg');

    if (exportFormat === 'svg') {
      const svgStr = buildSvgExportMarkup(full, active);
      setExportSizeEstimate(formatBytes(new Blob([svgStr]).size));
      return;
    }

    if (exportFormat === 'png') {
      const pngQuality = Math.max(0, 100 - (exportQuality / 120) * 100);
      const preserveAlpha = active.bg.type === 'transparent';
      compressPng(full, pngQuality, preserveAlpha).then((blob) => {
        if (blob && seq === estimateSeqRef.current) setExportSizeEstimate(formatBytes(blob.size));
      });
      return;
    }

    const q = Math.round(effectiveQuality(exportQuality));
    const mime = exportFormat === 'jpeg' ? 'image/jpeg' : 'image/webp';
    workerEncode(full, exportFormat, q, false)
      .catch(() => new Promise<Blob | null>(res => full.toBlob(b => res(b), mime, q / 100)))
      .then((blob) => {
        if (blob && seq === estimateSeqRef.current) setExportSizeEstimate(formatBytes(blob.size));
      });
  }, 500);

  useEffect(() => {
    debouncedSizeEstimate();
  }, [active, exportFormat, exportQuality, exportWidth, exportHeight, debouncedSizeEstimate]);

  const renderForExport = useCallback(async (item: ImageItem, withPreview = true) => {
    const outW = Math.min(MAX_EXPORT_DIM, Math.max(1, exportWidth));
    const outH = Math.min(MAX_EXPORT_DIM, Math.max(1, exportHeight));
    const canvas = document.createElement('canvas');
    canvas.width = outW; canvas.height = outH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    renderItem(item, ctx, outW, outH, exportFormat === 'jpeg');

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
    const previewUrl = withPreview ? URL.createObjectURL(blob) : null;
    return { blob, ext, mime, previewUrl };
  }, [exportFormat, exportQuality, exportWidth, exportHeight, workerEncode]);

  // Drop zone
  const onDropFiles = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
  }, [addFiles]);

  const getCanvasPoint = useCallback((e: React.PointerEvent | React.MouseEvent): Point2D | null => {
    const el = canvasRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    return { x, y };
  }, []);

  const applyCustomSvgValue = useCallback((raw: string) => {
    const parsed = parseCustomSvgInput(raw);
    if (!parsed) {
      showToast('Enter valid SVG markup or a path "d" string', 'danger');
      return false;
    }
    if (!activeId) {
      showToast('Add an image first', 'info');
      return false;
    }
    updateActive({ shapeId: 'custom', customSvgPath: parsed });
    if (exportFormat === 'jpeg') setExportFormat('png');
    setDrawMode('none');
    setDrawPoints([]);
    setHoverPoint(null);
    showToast('Custom SVG mask applied', 'success');
    return true;
  }, [activeId, exportFormat, updateActive]);

  const handleSvgFile = useCallback((file: File | undefined) => {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith('.svg') && file.type !== 'image/svg+xml') {
      showToast('Please choose an .svg file', 'danger');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      setCustomSvgInput(text);
      applyCustomSvgValue(text);
    };
    reader.onerror = () => showToast('Failed to read SVG file', 'danger');
    reader.readAsText(file);
  }, [applyCustomSvgValue]);

  const applyDrawnShape = useCallback((pts: Point2D[], smooth: boolean) => {
    if (!activeId || pts.length < 3) return;
    const path = pointsToSvgPath(pts, smooth);
    if (!path) return;
    updateActive({ shapeId: 'custom', customSvgPath: path });
    if (exportFormat === 'jpeg') setExportFormat('png');
    drawPointsRef.current = [];
    setDrawPoints([]);
    setHoverPoint(null);
    setDrawMode('none');
    isDrawingStrokeRef.current = false;
    draggingVertexRef.current = null;
    showToast('Irregular shape mask applied', 'success');
  }, [activeId, exportFormat, updateActive]);

  const startDrawMode = useCallback((mode: 'polygon' | 'freehand') => {
    if (!active) { showToast('Add an image first', 'info'); return; }
    if (drawMode === mode) {
      drawPointsRef.current = [];
      setDrawPoints([]);
      setHoverPoint(null);
      setDrawMode('none');
      return;
    }
    drawPointsRef.current = [];
    setDrawPoints([]);
    setHoverPoint(null);
    isDrawingStrokeRef.current = false;
    draggingVertexRef.current = null;
    setDrawMode(mode);
  }, [active, drawMode]);

  const cancelDrawMode = useCallback(() => {
    drawPointsRef.current = [];
    setDrawPoints([]);
    setHoverPoint(null);
    isDrawingStrokeRef.current = false;
    draggingVertexRef.current = null;
    setDrawMode('none');
  }, []);

  // Reset draw state when switching active image
  useEffect(() => {
    cancelDrawMode();
  }, [activeId, cancelDrawMode]);

  // Keyboard shortcuts during draw mode
  useEffect(() => {
    if (drawMode === 'none') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        cancelDrawMode();
      } else if (e.key === 'Enter' && drawPointsRef.current.length >= 3) {
        e.preventDefault();
        applyDrawnShape(drawPointsRef.current, drawMode === 'freehand');
      } else if ((e.key === 'Backspace' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z')) && drawMode === 'polygon' && drawPointsRef.current.length > 0) {
        e.preventDefault();
        const next = drawPointsRef.current.slice(0, -1);
        drawPointsRef.current = next;
        setDrawPoints(next);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawMode, cancelDrawMode, applyDrawnShape]);

  // Canvas interaction
  const handleCanvasPointerDown = useCallback((e: React.PointerEvent) => {
    if (!active) return;
    e.preventDefault();
    if (drawMode !== 'none') {
      const pt = getCanvasPoint(e);
      if (!pt) return;
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      if (drawMode === 'polygon') {
        const pts = drawPointsRef.current;
        const nearIdx = pts.findIndex(p => Math.hypot(p.x - pt.x, p.y - pt.y) <= 3.5);
        if (nearIdx !== -1) {
          draggingVertexRef.current = nearIdx;
          dragStartPtRef.current = pt;
          vertexMovedRef.current = false;
          return;
        }
        const next = [...pts, pt];
        drawPointsRef.current = next;
        setDrawPoints(next);
      } else {
        isDrawingStrokeRef.current = true;
        drawPointsRef.current = [pt];
        setDrawPoints([pt]);
      }
      return;
    }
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
  }, [active, drawMode, getCanvasPoint]);

  const handleCanvasPointerMove = useCallback((e: React.PointerEvent) => {
    if (!active) return;
    if (drawMode !== 'none') {
      const pt = getCanvasPoint(e);
      if (!pt) return;
      if (drawMode === 'polygon') {
        const idx = draggingVertexRef.current;
        if (idx !== null) {
          if (dragStartPtRef.current && Math.hypot(pt.x - dragStartPtRef.current.x, pt.y - dragStartPtRef.current.y) > 0.6) {
            vertexMovedRef.current = true;
          }
          const next = drawPointsRef.current.map((p, i) => (i === idx ? pt : p));
          drawPointsRef.current = next;
          setDrawPoints(next);
        } else if (e.pointerType !== 'touch') {
          setHoverPoint(pt);
        }
      } else if (isDrawingStrokeRef.current) {
        const pts = drawPointsRef.current;
        const last = pts[pts.length - 1];
        if (!last || Math.hypot(pt.x - last.x, pt.y - last.y) >= 1.2) {
          const next = [...pts, pt];
          drawPointsRef.current = next;
          setDrawPoints(next);
        }
      }
      return;
    }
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
  }, [active, drawMode, getCanvasPoint, imgDragging, activeId, images]);

  const handleCanvasPointerUp = useCallback((e: React.PointerEvent) => {
    try { (e.target as HTMLElement).releasePointerCapture(e.pointerId); } catch { /* ignore */ }
    if (drawMode !== 'none') {
      if (drawMode === 'polygon') {
        if (draggingVertexRef.current === 0 && !vertexMovedRef.current && drawPointsRef.current.length >= 3) {
          applyDrawnShape(drawPointsRef.current, false);
        }
        draggingVertexRef.current = null;
        dragStartPtRef.current = null;
        vertexMovedRef.current = false;
      } else if (isDrawingStrokeRef.current) {
        isDrawingStrokeRef.current = false;
        const pts = drawPointsRef.current;
        if (pts.length >= 4) {
          const xs = pts.map(p => p.x);
          const ys = pts.map(p => p.y);
          const spanW = Math.max(...xs) - Math.min(...xs);
          const spanH = Math.max(...ys) - Math.min(...ys);
          if (spanW > 4 && spanH > 4) {
            applyDrawnShape(pts, true);
            return;
          }
        }
        drawPointsRef.current = [];
        setDrawPoints([]);
        showToast('Draw a larger outline around your shape', 'info');
      }
      return;
    }
    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size === 0) {
      setImgDragging(false);
    }
    if (pointersRef.current.size === 1) {
      const pt = [...pointersRef.current.values()][0];
      lastPointerRef.current = { x: pt.x, y: pt.y };
    }
  }, [drawMode, applyDrawnShape]);

  const handleCanvasDoubleClick = useCallback(() => {
    if (drawMode !== 'polygon') return;
    const pts = drawPointsRef.current;
    const cleaned = pts.filter((p, i) => i === 0 || Math.hypot(p.x - pts[i - 1].x, p.y - pts[i - 1].y) >= 1.0);
    if (cleaned.length >= 3) {
      applyDrawnShape(cleaned, false);
    }
  }, [drawMode, applyDrawnShape]);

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
    const result = await renderForExport(active, true);
    if (!result) { showToast('Export failed', 'danger'); return; }
    setExportPreviewDataUrl(prev => {
      if (prev) URL.revokeObjectURL(prev);
      return result.previewUrl;
    });
    setShowExportModal(true);
  }, [active, renderForExport]);

  // Handle download from export modal
  const handleExportDownload = useCallback(async () => {
    if (!active) return;
    const result = await renderForExport(active, false);
    if (!result) { showToast('Download failed', 'danger'); return; }
    const filename = `changeimageshape.com-${active.name.replace(/\.[^.]+$/, '')}-${exportWidth}x${exportHeight}.${result.ext}`;
    triggerDownload(result.blob, filename);
    setHasDirtyEdits(false);
  }, [active, renderForExport, exportWidth, exportHeight]);

  // Download all as ZIP
  const downloadAllAsZip = useCallback(async () => {
    if (!images.length) return;
    try {
      setBatchProgress({ done: 0, total: images.length });
      const JSZip = (await import('jszip')).default;
      const zip = new JSZip();
      const outW = Math.min(MAX_EXPORT_DIM, Math.max(1, exportWidth));
      const outH = Math.min(MAX_EXPORT_DIM, Math.max(1, exportHeight));
      for (let i = 0; i < images.length; i++) {
        const item = images[i];
        const tmp = document.createElement('canvas');
        tmp.width = outW; tmp.height = outH;
        const tctx = tmp.getContext('2d');
        if (!tctx) { setBatchProgress(p => p ? { ...p, done: p.done + 1 } : null); continue; }
        renderItem(item, tctx, outW, outH, exportFormat === 'jpeg');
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
      }
      const out = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } });
      triggerDownload(out, `changeimageshape.com-${new Date().toISOString().slice(0, 10)}.zip`);
      setHasDirtyEdits(false);
      showToast(`Exported ${images.length} images as ZIP`, 'success');
    } catch {
      showToast('ZIP export failed', 'danger');
    } finally {
      setBatchProgress(null);
    }
  }, [images, exportFormat, exportQuality, exportWidth, exportHeight, workerEncode]);

  // ============================================
  // TEMPLATE LOADING (from URL hash or query, once)
  // ============================================
  useEffect(() => {
    const raw = window.location.hash.startsWith('#') && window.location.hash.includes('=')
      ? window.location.hash.slice(1)
      : window.location.search;
    const params = new URLSearchParams(raw);
    const shape = params.get('shape');
    const mode = params.get('mode');
    const width = params.get('width');
    const height = params.get('height');
    if (shape) {
      const def = getShapeById(shape);
      if (def) {
        setPendingShapeId(def.id);
        setShapeCat(def.category as CategoryName);
      }
    }
    const w = width ? parseInt(width, 10) : NaN;
    const h = height ? parseInt(height, 10) : NaN;
    if (!isNaN(w) && w >= 50) {
      const clampedW = Math.min(MAX_EXPORT_DIM, w);
      setExportWidth(clampedW);
      setWidthInput(String(clampedW));
      initialSizeSet.current = true;
    }
    if (!isNaN(h) && h >= 50) {
      const clampedH = Math.min(MAX_EXPORT_DIM, h);
      setExportHeight(clampedH);
      setHeightInput(String(clampedH));
      initialSizeSet.current = true;
    }
    if (mode === 'draw' || mode === 'polygon') {
      pendingDrawModeRef.current = 'polygon';
    } else if (mode === 'freehand') {
      pendingDrawModeRef.current = 'freehand';
    } else if (mode === 'svg') {
      pendingSvgFocusRef.current = true;
    }
  }, []);

  const templateApplied = useRef(false);
  useEffect(() => {
    if (templateApplied.current || !active) return;
    const raw = window.location.hash.startsWith('#') && window.location.hash.includes('=')
      ? window.location.hash.slice(1)
      : window.location.search;
    const params = new URLSearchParams(raw);
    const shape = params.get('shape');
    const bg = params.get('bg');
    const color = params.get('color');
    const color2 = params.get('color2');
    const width = params.get('width');
    const height = params.get('height');
    const mode = params.get('mode');
    if (shape || bg || color || width || height || mode) {
      templateApplied.current = true;
      const patch: Partial<ImageItem> = {};
      if (!userChangedShapeRef.current && shape && getShapeById(shape)) patch.shapeId = shape;
      const bgPatch: Partial<BgConfig> = {};
      if (bg === 'solid' || bg === 'gradient' || bg === 'transparent') bgPatch.type = bg;
      if (color) bgPatch.color = color;
      if (color2) bgPatch.color2 = color2;
      if (Object.keys(patch).length) updateActive(patch);
      if (Object.keys(bgPatch).length) updateBg(bgPatch);
      const w = width ? parseInt(width, 10) : NaN;
      const h = height ? parseInt(height, 10) : NaN;
      if (!isNaN(w) && w >= 50) { const cw = Math.min(MAX_EXPORT_DIM, w); setExportWidth(cw); setWidthInput(String(cw)); }
      if (!isNaN(h) && h >= 50) { const ch = Math.min(MAX_EXPORT_DIM, h); setExportHeight(ch); setHeightInput(String(ch)); }
      if (pendingDrawModeRef.current && pendingDrawModeRef.current !== 'none') {
        setDrawMode(pendingDrawModeRef.current);
        pendingDrawModeRef.current = null;
      }
      if (pendingSvgFocusRef.current) {
        pendingSvgFocusRef.current = false;
        setTimeout(() => customSvgWrapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
      }
    }
  }, [active, updateActive, updateBg]);

  // Arm/disarm Back-button sentinel after template URL updates have settled
  useEffect(() => {
    if (isLeavingRef.current) return;
    if (hasUnsaved) {
      if (!window.history.state?.editorGuard) {
        const baseState =
          window.history.state && typeof window.history.state === 'object'
            ? window.history.state
            : {};
        window.history.pushState({ ...baseState, editorGuard: true }, '', window.location.href);
      }
      guardArmedRef.current = true;
    } else if (guardArmedRef.current && window.history.state?.editorGuard) {
      guardArmedRef.current = false;
      window.history.back();
    }
  }, [hasUnsaved]);

  // ============================================
  // RANDOM BLOB
  // ============================================
  const randomBlob = useCallback(() => {
    if (!active) { showToast('Add an image first', 'info'); return; }
    const path = generateBlobPath(Math.floor(Math.random() * 1e6), blobComplexity);
    updateActive({ shapeId: 'custom', customSvgPath: path });
    if (exportFormat === 'jpeg') setExportFormat('png');
    setDrawMode('none');
    setDrawPoints([]);
    showToast('Random blob generated', 'success');
  }, [active, blobComplexity, exportFormat, updateActive]);

  // ============================================
  // Auto-close mobile sheet on shape select
  // ============================================
  const applyShape = useCallback((shapeId: string) => {
    setDrawMode('none');
    setDrawPoints([]);
    if (activeId) {
      updateActive({ shapeId, customSvgPath: undefined });
      if (shapeId !== 'square' && exportFormat === 'jpeg') setExportFormat('png');
    } else {
      userChangedShapeRef.current = true;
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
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
      <div className="shape-grid" style={{ maxHeight: isMobile ? undefined : 220 }}>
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
        <div className="panel-section-title">Draw Irregular Shape</div>
        <div className="draw-mode-grid">
          <button
            type="button"
            className={`btn btn-sm ${drawMode === 'polygon' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => startDrawMode('polygon')}
            aria-pressed={drawMode === 'polygon'}
          >
            Polygon
          </button>
          <button
            type="button"
            className={`btn btn-sm ${drawMode === 'freehand' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => startDrawMode('freehand')}
            aria-pressed={drawMode === 'freehand'}
          >
            Freehand
          </button>
        </div>
        {drawMode !== 'none' && (
          <>
            <p className="draw-mode-hint">
              {drawMode === 'polygon'
                ? `Polygon (${drawPoints.length} pts): click canvas to add corners, drag dots to adjust, or click the orange start dot to apply.`
                : 'Press and drag on the canvas to trace any irregular outline.'}
            </p>
            <div className="draw-panel-actions">
              {drawMode === 'polygon' && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    const next = drawPoints.slice(0, -1);
                    drawPointsRef.current = next;
                    setDrawPoints(next);
                  }}
                  disabled={drawPoints.length === 0}
                >
                  Undo
                </button>
              )}
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  drawPointsRef.current = [];
                  setDrawPoints([]);
                }}
                disabled={drawPoints.length === 0}
              >
                Clear
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => applyDrawnShape(drawPoints, drawMode === 'freehand')}
                disabled={drawPoints.length < 3}
              >
                Apply
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={cancelDrawMode}>
                Cancel
              </button>
            </div>
          </>
        )}

        <hr className="divider" />
        <div className="panel-section-title">Generate Blob</div>
        <SliderRow label="Complexity" value={blobComplexity} min={4} max={14} unit="" onChange={setBlobComplexity} />
        <button className="btn btn-secondary btn-block btn-sm" onClick={randomBlob}>
          🎲 Random Shape
        </button>

        <hr className="divider" />
        <div ref={customSvgWrapRef}>
          <div className="panel-section-title">Custom SVG Mask</div>
          <div
            className={`svg-dropzone ${svgDragOver ? 'dragover' : ''}`}
            role="button"
            tabIndex={0}
            onClick={() => svgFileInputRef.current?.click()}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); svgFileInputRef.current?.click(); } }}
            onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); setSvgDragOver(true); }}
            onDragLeave={(e) => { e.stopPropagation(); setSvgDragOver(false); }}
            onDrop={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setSvgDragOver(false);
              handleSvgFile(e.dataTransfer.files?.[0]);
            }}
          >
            Drop or click to upload <strong>.svg</strong>
          </div>
          <textarea
            className="input-base mono custom-svg-textarea"
            rows={3}
            value={customSvgInput}
            onChange={(e) => setCustomSvgInput(e.target.value)}
            placeholder={'Paste <svg>...</svg> or path "d" (e.g. M50,5 L95,50 L50,95 L5,50 Z)'}
            aria-label="Custom SVG markup or path data"
          />
          <button
            type="button"
            className="btn btn-secondary btn-block btn-sm"
            style={{ marginTop: 8 }}
            onClick={() => applyCustomSvgValue(customSvgInput)}
            disabled={!customSvgInput.trim()}
          >
            Apply Custom SVG
          </button>
        </div>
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
      <button onClick={() => { setExportFormat('png'); setExportQuality(0); setShowExportSection(new Set()); setLockAspect(false); if (active?.img) { const c = clampDimensions(active.img.naturalWidth, active.img.naturalHeight); setWidth(c.w); setHeight(c.h); } else { setWidth(1000); setHeight(1000); } }} aria-label="Reset export settings" className="btn btn-secondary btn-block" style={{ marginTop: 8 }}>↺ Reset</button>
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
                <div style={{ marginTop: 8, padding: '8px 10px', backgroundColor: 'var(--color-warning, #fbbf24)', color: '#111827', borderRadius: '6px', fontSize: '12px', lineHeight: '1.5', border: '1px solid #d97706' }}>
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
            <input
              type="number"
              min={1}
              max={MAX_EXPORT_DIM}
              value={widthInput}
              onChange={(e) => {
                const raw = e.target.value;
                setWidthInput(raw);
                const n = Number(raw);
                if (!isNaN(n) && n >= 1) {
                  if (n > MAX_EXPORT_DIM) showToast(`Max export size is ${MAX_EXPORT_DIM}px`, 'danger');
                  const clampedW = Math.min(MAX_EXPORT_DIM, Math.round(n));
                  const ratio = exportWidth > 0 ? exportHeight / exportWidth : 1;
                  setExportWidth(clampedW);
                  if (lockAspect) {
                    const nextH = Math.max(1, Math.min(MAX_EXPORT_DIM, Math.round(clampedW * ratio)));
                    setExportHeight(nextH);
                    setHeightInput(String(nextH));
                  }
                }
              }}
              onBlur={() => setWidthInput(String(exportWidth))}
              aria-label="Export width"
              style={{ width: '100%', padding: '8px 10px', borderRadius: 6, border: '1px solid var(--color-border)', background: 'var(--color-surface)', color: 'var(--color-text)', fontSize: 14, boxSizing: 'border-box' }}
            />
            {exportWidth > 0 && exportWidth < 50 && (
              <div style={{ fontSize: 12, color: 'var(--color-warning-text, #92400e)', marginTop: 4 }}>⚠ Too small</div>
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
            <input
              type="number"
              min={1}
              max={MAX_EXPORT_DIM}
              value={heightInput}
              onChange={(e) => {
                const raw = e.target.value;
                setHeightInput(raw);
                const n = Number(raw);
                if (!isNaN(n) && n >= 1) {
                  if (n > MAX_EXPORT_DIM) showToast(`Max export size is ${MAX_EXPORT_DIM}px`, 'danger');
                  const clampedH = Math.min(MAX_EXPORT_DIM, Math.round(n));
                  const ratio = exportHeight > 0 ? exportWidth / exportHeight : 1;
                  setExportHeight(clampedH);
                  if (lockAspect) {
                    const nextW = Math.max(1, Math.min(MAX_EXPORT_DIM, Math.round(clampedH * ratio)));
                    setExportWidth(nextW);
                    setWidthInput(String(nextW));
                  }
                }
              }}
              onBlur={() => setHeightInput(String(exportHeight))}
              aria-label="Export height"
              style={{ width: '100%', padding: '8px 10px', borderRadius: 6, border: '1px solid var(--color-border)', background: 'var(--color-surface)', color: 'var(--color-text)', fontSize: 14, boxSizing: 'border-box' }}
            />
            {exportHeight > 0 && exportHeight < 50 && (
              <div style={{ fontSize: 12, color: 'var(--color-warning-text, #92400e)', marginTop: 4 }}>⚠ Too small</div>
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

  const drawToolbar = drawMode !== 'none' && active ? (
    <div className="draw-toolbar" role="toolbar" aria-label="Irregular shape drawing controls">
      <span className="draw-toolbar-label">
        {drawMode === 'polygon' ? `Polygon (${drawPoints.length} pts)` : 'Freehand'}
      </span>
      {drawMode === 'polygon' && (
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => {
            const next = drawPoints.slice(0, -1);
            drawPointsRef.current = next;
            setDrawPoints(next);
          }}
          disabled={drawPoints.length === 0}
        >
          Undo
        </button>
      )}
      <button
        type="button"
        className="btn btn-secondary btn-sm"
        onClick={() => {
          drawPointsRef.current = [];
          setDrawPoints([]);
        }}
        disabled={drawPoints.length === 0}
      >
        Clear
      </button>
      <button
        type="button"
        className="btn btn-primary btn-sm"
        onClick={() => applyDrawnShape(drawPoints, drawMode === 'freehand')}
        disabled={drawPoints.length < 3}
      >
        Apply
      </button>
      <button type="button" className="btn btn-ghost btn-sm" onClick={cancelDrawMode}>
        Cancel
      </button>
    </div>
  ) : null;

  // ============================================
  // RENDER
  // ============================================
  return (
    <>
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
                {drawMode !== 'none' ? drawToolbar : (
                  <div className="canvas-toolbar" role="toolbar" aria-label="Canvas controls">
                    <button onClick={() => setZoom(z => Math.max(0.2, z - 0.1))} aria-label="Zoom out"><ZoomOutIcon /></button>
                    <span className="zoom-val">{Math.round(zoom * 100)}%</span>
                    <button onClick={() => setZoom(z => Math.min(3, z + 0.1))} aria-label="Zoom in"><ZoomInIcon /></button>
                    <span className="divider" />
                    <button onClick={() => setZoom(1)} aria-label="Fit to screen"><FitIcon /></button>
                    <span className="divider" />
                    <button onClick={() => fileInputRef.current?.click()} aria-label="Upload more"><UploadIcon size={16} /></button>
                  </div>
                )}
                <div
                  className="canvas-stage no-select"
                  style={{
                    width: Math.min(wrapSize.w - (isMobile ? 32 : 80), wrapSize.h - (isMobile ? 100 : 160), isMobile ? 500 : 600) * zoom,
                    height: Math.min(wrapSize.w - (isMobile ? 32 : 80), wrapSize.h - (isMobile ? 100 : 160), isMobile ? 500 : 600) * zoom,
                    maxWidth: 'calc(100% - 16px)',
                    maxHeight: 'calc(100% - 100px)',
                    cursor: drawMode !== 'none' ? 'crosshair' : (imgDragging ? 'grabbing' : (active ? 'grab' : 'default')),
                  }}
                  onPointerDown={handleCanvasPointerDown}
                  onPointerMove={handleCanvasPointerMove}
                  onPointerUp={handleCanvasPointerUp}
                  onPointerCancel={handleCanvasPointerUp}
                  onDoubleClick={handleCanvasDoubleClick}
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
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveId(img.id); } }}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${img.name}`}
                      aria-current={activeId === img.id ? 'true' : undefined}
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
              {drawMode !== 'none' ? drawToolbar : (
                <div className="canvas-toolbar" role="toolbar" aria-label="Canvas controls">
                  <button onClick={() => setZoom(z => Math.max(0.2, z - 0.1))} aria-label="Zoom out"><ZoomOutIcon /></button>
                  <span className="zoom-val">{Math.round(zoom * 100)}%</span>
                  <button onClick={() => setZoom(z => Math.min(3, z + 0.1))} aria-label="Zoom in"><ZoomInIcon /></button>
                  <span className="divider" />
                  <button onClick={() => setZoom(1)} aria-label="Fit to screen"><FitIcon /></button>
                  <span className="divider" />
                  <button onClick={() => fileInputRef.current?.click()} aria-label="Upload more"><UploadIcon size={16} /></button>
                </div>
              )}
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
                    cursor: drawMode !== 'none' ? 'crosshair' : (imgDragging ? 'grabbing' : (active ? 'grab' : 'default')),
                  }}
                  onPointerDown={handleCanvasPointerDown}
                  onPointerMove={handleCanvasPointerMove}
                  onPointerUp={handleCanvasPointerUp}
                  onPointerCancel={handleCanvasPointerUp}
                  onDoubleClick={handleCanvasDoubleClick}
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
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveId(img.id); } }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${img.name}`}
                    aria-current={activeId === img.id ? 'true' : undefined}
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
        <div
          className="export-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Export preview"
          onClick={closeExportModal}
        >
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
              <div style={{ marginBottom: 12, padding: '8px 10px', backgroundColor: 'var(--color-warning, #fbbf24)', color: '#111827', borderRadius: '6px', fontSize: '11px', lineHeight: '1.5', border: '1px solid #d97706' }}>
                ⚠️ <strong>Quality loss:</strong> High compression applied. Image may show artifacts.
              </div>
            )}
            {exportFormat === 'jpeg' && active?.bg.type === 'transparent' && (
              <div style={{ marginBottom: 12, padding: '8px 10px', backgroundColor: 'var(--color-warning, #fbbf24)', color: '#111827', borderRadius: '6px', fontSize: '11px', lineHeight: '1.5', border: '1px solid #d97706' }}>
                ℹ️ <strong>JPEG doesn&apos;t support transparency.</strong> Transparent areas will be filled white. Use <strong>PNG</strong> or <strong>WebP</strong> to keep transparency.
              </div>
            )}
            <button className="btn btn-dark btn-block" onClick={handleExportDownload}>
              <DownloadIcon size={16} /> Download {exportFormat.toUpperCase()}
            </button>
          </div>
        </div>
      )}

      {/* Hidden file inputs */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        style={{ display: 'none' }}
        onChange={(e) => { if (e.target.files) addFiles(e.target.files); e.target.value = ''; }}
      />
      <input
        ref={svgFileInputRef}
        type="file"
        accept=".svg,image/svg+xml"
        style={{ display: 'none' }}
        onChange={(e) => { handleSvgFile(e.target.files?.[0]); e.target.value = ''; }}
      />

      {showLeaveConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="leave-editor-title"
          onClick={cancelLeave}
          style={{
            position: 'fixed', inset: 0, zIndex: 99999,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(0,0,0,0.5)',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'var(--color-bg-elevated)', borderRadius: 16, padding: 32,
              maxWidth: 380, width: '90%', textAlign: 'center',
              boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
            }}
          >
            <p id="leave-editor-title" style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>Leave the editor?</p>
            <p className="text-muted" style={{ fontSize: 14, marginBottom: 24 }}>Unsaved changes will be lost.</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <button className="btn btn-secondary" onClick={cancelLeave}>Cancel</button>
              <button className="btn btn-primary" onClick={confirmLeave}>Leave</button>
            </div>
          </div>
        </div>
      )}
      </div>
      <ToastHost />
    </>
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
        <div role="tablist" aria-label="Editor properties" style={{ display: 'flex', width: '100%' }}>
          {(['adjust', 'design', 'export'] as const).map(t => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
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
      <div className="panel-content scrollbar-thin" role="tabpanel" style={{ flex: 1, overflowY: 'auto' }}>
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
  const id = useId();
  return (
    <div className="toggle-row">
      <label htmlFor={id}>{label}</label>
      <label className="toggle-switch" htmlFor={id}>
        <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} aria-label={label} />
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


