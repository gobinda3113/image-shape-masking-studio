/**
 * useEncodeWorker.ts
 * React hook that manages a persistent Web Worker for image encoding.
 * Falls back to main-thread encoding if Workers are unavailable.
 */
import { useRef, useEffect, useCallback } from 'react';

type Format = 'png' | 'jpeg' | 'webp';

interface PendingJob {
  resolve: (blob: Blob) => void;
  reject: (err: Error) => void;
}

let workerInstance: Worker | null = null;
let workerRefCount = 0;

function getWorker(): Worker | null {
  if (typeof Worker === 'undefined') return null;
  if (!workerInstance) {
    try {
      workerInstance = new Worker(new URL('./encode.worker.ts', import.meta.url), {
        type: 'module',
      });
    } catch {
      return null;
    }
  }
  workerRefCount++;
  return workerInstance;
}

function releaseWorker() {
  workerRefCount--;
  if (workerRefCount <= 0 && workerInstance) {
    workerInstance.terminate();
    workerInstance = null;
    workerRefCount = 0;
  }
}

export function useEncodeWorker() {
  const workerRef = useRef<Worker | null>(null);
  const pendingRef = useRef<Map<string, PendingJob>>(new Map());

  useEffect(() => {
    const w = getWorker();
    workerRef.current = w;
    if (w) {
      w.onmessage = (e) => {
        const { id, blob, error } = e.data;
        const job = pendingRef.current.get(id);
        if (!job) return;
        pendingRef.current.delete(id);
        if (error) job.reject(new Error(error));
        else if (blob) job.resolve(blob);
        else job.reject(new Error('No blob returned'));
      };
    }
    return () => releaseWorker();
  }, []);

  /**
   * Encode an ImageData → Blob using WASM (jpeg/webp) or OffscreenCanvas (png).
   * Falls back to main-thread canvas.toBlob() if the worker isn't available.
   */
  const encode = useCallback(
    async (
      canvas: HTMLCanvasElement,
      format: Format,
      quality: number,
      preserveAlpha = false,
    ): Promise<Blob | null> => {
      const w = workerRef.current;

      if (w) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
          return new Promise<Blob>((resolve, reject) => {
            pendingRef.current.set(id, { resolve, reject });
            w.postMessage({ type: 'encode', id, pixels, format, quality, preserveAlpha });
          }).catch(() => mainThreadFallback(canvas, format, quality, preserveAlpha));
        }
      }

      return mainThreadFallback(canvas, format, quality, preserveAlpha);
    },
    [],
  );

  return { encode };
}

/** Synchronous main-thread fallback (same behaviour as before) */
async function mainThreadFallback(
  canvas: HTMLCanvasElement,
  format: Format,
  quality: number,
  preserveAlpha: boolean,
): Promise<Blob | null> {
  if (format === 'png') {
    // Existing compressPng behaviour: round-trip through webp for lossy PNG
    const { compressPng } = await import('./image-utils');
    return compressPng(canvas, quality, preserveAlpha);
  }
  const mime = format === 'jpeg' ? 'image/jpeg' : 'image/webp';
  return new Promise<Blob | null>((res) =>
    canvas.toBlob((b) => res(b), mime, quality / 100),
  );
}
