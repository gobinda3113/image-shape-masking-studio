// ============================================
// SHARED IMAGE UTILITIES
// Used by the Editor and the standalone Tools (Compress / Resize).
// All processing is 100% client-side — nothing is uploaded.
// ============================================

/** Maximum upload size accepted by the tools, in bytes (25 MB). */
export const MAX_FILE_SIZE = 25 * 1024 * 1024;

/** Load an HTMLImageElement from a URL (object URL or path). */
export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Image failed to load'));
    img.src = src;
  });
}

/** Load an HTMLImageElement directly from a Blob, cleaning up the object URL. */
export function loadImageBlob(blob: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(blob);
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Blob image failed to load')); };
    img.src = url;
  });
}

/**
 * Compress a canvas as PNG by re-encoding through WebP at the given quality.
 * Quality is 0-100 where 100 is lossless and 0 is maximum compression.
 */
export async function compressPng(canvas: HTMLCanvasElement, quality: number, preserveAlpha = false): Promise<Blob | null> {
  if (quality >= 99 || preserveAlpha) {
    return new Promise(res => canvas.toBlob(b => res(b), 'image/png'));
  }
  // Round-trip through WebP to introduce lossy compression, then re-export as PNG
  const webpBlob: Blob | null = await new Promise(res =>
    canvas.toBlob(b => res(b), 'image/webp', quality / 100)
  );
  if (!webpBlob) return new Promise(res => canvas.toBlob(b => res(b), 'image/png'));
  const img = await loadImageBlob(webpBlob);
  const tmp = document.createElement('canvas');
  tmp.width = canvas.width;
  tmp.height = canvas.height;
  const ctx = tmp.getContext('2d');
  if (!ctx) return new Promise(res => canvas.toBlob(b => res(b), 'image/png'));
  ctx.drawImage(img, 0, 0);
  return new Promise(res => tmp.toBlob(b => res(b), 'image/png'));
}

/** Trigger a browser download for a Blob. */
export function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Format a byte count as a human-readable string (B / KB / MB). */
export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export type RasterFormat = 'jpeg' | 'webp' | 'png';

/** Detect the closest editable raster format from an uploaded File MIME type. */
export function detectInputFormat(mimeType: string): RasterFormat {
  const lower = mimeType.toLowerCase();
  if (lower === 'image/jpeg' || lower === 'image/jpg') return 'jpeg';
  if (lower === 'image/webp') return 'webp';
  return 'png';
}

export interface FitRect {
  drawW: number;
  drawH: number;
  dx: number;
  dy: number;
  hasPadding: boolean;
}

/**
 * Compute proportional fit-to-frame coordinates inside `dstW x dstH`.
 * A 1px rounding tolerance avoids seams or false letterbox detection on proportional resizes.
 */
export function computeFitRect(srcW: number, srcH: number, dstW: number, dstH: number, mode: 'contain' | 'cover' = 'contain'): FitRect {
  if (srcW < 1 || srcH < 1 || dstW < 1 || dstH < 1) {
    return { drawW: dstW, drawH: dstH, dx: 0, dy: 0, hasPadding: false };
  }
  if (mode === 'cover') {
    const coverScale = Math.max(dstW / srcW, dstH / srcH);
    const drawW = Math.max(dstW, Math.ceil(srcW * coverScale));
    const drawH = Math.max(dstH, Math.ceil(srcH * coverScale));
    return { drawW, drawH, dx: Math.round((dstW - drawW) / 2), dy: Math.round((dstH - drawH) / 2), hasPadding: false };
  }
  const fitScale = Math.min(dstW / srcW, dstH / srcH);
  const drawW = Math.round(srcW * fitScale);
  const drawH = Math.round(srcH * fitScale);
  const hasPadding = Math.abs(dstW - drawW) > 1 || Math.abs(dstH - drawH) > 1;
  if (!hasPadding) {
    return { drawW: dstW, drawH: dstH, dx: 0, dy: 0, hasPadding: false };
  }
  return {
    drawW,
    drawH,
    dx: Math.round((dstW - drawW) / 2),
    dy: Math.round((dstH - drawH) / 2),
    hasPadding: true,
  };
}

/**
 * Render an image proportionally fitted onto a canvas at `dstW x dstH`.
 * Optionally fills with opaque white first for formats without alpha (JPEG).
 */
export function renderFittedCanvas(
  img: HTMLImageElement,
  dstW: number,
  dstH: number,
  fillWhite: boolean,
  mode: 'contain' | 'cover' = 'contain',
): HTMLCanvasElement | null {
  if (dstW < 1 || dstH < 1) return null;
  const canvas = document.createElement('canvas');
  canvas.width = dstW;
  canvas.height = dstH;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.imageSmoothingQuality = 'high';
  if (fillWhite) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, dstW, dstH);
  }
  const rect = computeFitRect(img.naturalWidth, img.naturalHeight, dstW, dstH, mode);
  ctx.drawImage(img, rect.dx, rect.dy, rect.drawW, rect.drawH);
  return canvas;
}

/**
 * Wrap a canvas as an embedded-PNG SVG document using `canvas.toDataURL`
 * to avoid call-stack limits from `String.fromCharCode(...bytes)`.
 */
export function encodeCanvasAsSvgBlob(canvas: HTMLCanvasElement, width: number, height: number): Blob {
  const dataUrl = canvas.toDataURL('image/png');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">\n  <image href="${dataUrl}" width="${width}" height="${height}"/>\n</svg>`;
  return new Blob([svg], { type: 'image/svg+xml' });
}
