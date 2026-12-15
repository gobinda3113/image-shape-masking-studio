/**
 * encode.worker.ts
 * Offloads heavy canvas rendering + image encoding to a Web Worker
 * so the main thread (UI) stays responsive even for large files.
 *
 * Supports: PNG (OffscreenCanvas), JPEG (MozJPEG via @jsquash/jpeg WASM),
 *           WebP (@jsquash/webp WASM).
 *
 * Message protocol:
 *  → { type: 'encode', id, pixels, format, quality, preserveAlpha }
 *  ← { type: 'result', id, blob?, error? }
 */

export interface EncodeRequest {
  type: 'encode';
  id: string;
  /** Raw ImageData pixels transferred from the main thread */
  pixels: ImageData;
  format: 'png' | 'jpeg' | 'webp';
  /** Quality 0-100 */
  quality: number;
  preserveAlpha: boolean;
}

export interface EncodeResult {
  type: 'result';
  id: string;
  blob?: Blob;
  error?: string;
}

// Lazy-load codecs only on first use
let jpegEncoderReady: Promise<void> | null = null;
let webpEncoderReady: Promise<void> | null = null;
let upngReady: Promise<void> | null = null;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let jpegEncode: ((data: ImageData, opts: any) => Promise<ArrayBuffer>) | null = null;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let webpEncode: ((data: ImageData, opts: any) => Promise<ArrayBuffer>) | null = null;
let upngEncode: ((imgs: ArrayBuffer[], w: number, h: number, cnum: number) => ArrayBuffer) | null = null;

async function ensureJpeg() {
  if (!jpegEncoderReady) {
    jpegEncoderReady = (async () => {
      const mod = await import('@jsquash/jpeg');
      jpegEncode = mod.encode;
    })();
  }
  await jpegEncoderReady;
}

async function ensureWebp() {
  if (!webpEncoderReady) {
    webpEncoderReady = (async () => {
      const mod = await import('@jsquash/webp');
      webpEncode = mod.encode;
    })();
  }
  await webpEncoderReady;
}

async function ensureUpng() {
  if (!upngReady) {
    upngReady = (async () => {
      const mod = await import('upng-js');
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const api = ((mod as any).default ?? mod) as { encode: typeof upngEncode };
      upngEncode = api.encode;
    })();
  }
  await upngReady;
}

self.onmessage = async (e: MessageEvent<EncodeRequest>) => {
  const req = e.data;
  if (req.type !== 'encode') return;

  const { id, pixels, format, quality, preserveAlpha } = req;

  try {
    let blob: Blob;

    if (format === 'jpeg') {
      await ensureJpeg();
      const buf = await jpegEncode!(pixels, { quality });
      blob = new Blob([buf], { type: 'image/jpeg' });
    } else if (format === 'webp') {
      await ensureWebp();
      const buf = await webpEncode!(pixels, { quality });
      blob = new Blob([buf], { type: 'image/webp' });
    } else {
      // PNG: lossless uses best of UPNG(0) vs OffscreenCanvas; lossy uses UPNG PNG-8 palette quantization
      const rgbaCopy = pixels.data.buffer.slice(pixels.data.byteOffset, pixels.data.byteOffset + pixels.data.byteLength);
      const oc = new OffscreenCanvas(pixels.width, pixels.height);
      const ctx = oc.getContext('2d')!;
      ctx.putImageData(pixels, 0, 0);
      const ocPngPromise = oc.convertToBlob({ type: 'image/png' });

      await ensureUpng();
      if (quality >= 99 || preserveAlpha) {
        const upngBuf = upngEncode!([rgbaCopy], pixels.width, pixels.height, 0);
        const upngBlob = new Blob([new Uint8Array(upngBuf)], { type: 'image/png' });
        const ocBlob = await ocPngPromise.catch(() => null);
        blob = ocBlob && ocBlob.size < upngBlob.size ? ocBlob : upngBlob;
      } else {
        const cnum = Math.max(16, Math.min(256, Math.round(16 + (quality / 98) * 240)));
        const qBuf = upngEncode!([rgbaCopy], pixels.width, pixels.height, cnum);
        const qBlob = new Blob([new Uint8Array(qBuf)], { type: 'image/png' });
        const ocBlob = await ocPngPromise.catch(() => null);
        blob = ocBlob && ocBlob.size < qBlob.size ? ocBlob : qBlob;
      }
    }

    const result: EncodeResult = { type: 'result', id, blob };
    self.postMessage(result);
  } catch (err) {
    const result: EncodeResult = {
      type: 'result',
      id,
      error: err instanceof Error ? err.message : String(err),
    };
    self.postMessage(result);
  }
};
