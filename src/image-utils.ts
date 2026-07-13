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

/**
 * Encode a canvas to JPEG using the MozJPEG WASM encoder for superior quality.
 * Falls back to canvas.toBlob() if WASM is unavailable.
 * Quality is 0-100.
 */
export async function encodeJpegWasm(canvas: HTMLCanvasElement, quality: number): Promise<Blob | null> {
  try {
    const { encode } = await import('@jsquash/jpeg');
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('no ctx');
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const buf = await encode(imageData, { quality });
    return new Blob([buf], { type: 'image/jpeg' });
  } catch {
    return new Promise(res => canvas.toBlob(b => res(b), 'image/jpeg', quality / 100));
  }
}

/**
 * Encode a canvas to WebP using the libwebp WASM encoder.
 * Falls back to canvas.toBlob() if WASM is unavailable.
 * Quality is 0-100.
 */
export async function encodeWebpWasm(canvas: HTMLCanvasElement, quality: number): Promise<Blob | null> {
  try {
    const { encode } = await import('@jsquash/webp');
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('no ctx');
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const buf = await encode(imageData, { quality });
    return new Blob([buf], { type: 'image/webp' });
  } catch {
    return new Promise(res => canvas.toBlob(b => res(b), 'image/webp', quality / 100));
  }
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
