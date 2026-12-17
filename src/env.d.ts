/// <reference types="astro/client" />
/// <reference types="vite/client" />

declare module 'upng-js' {
  export function encode(imgs: ArrayBuffer[], w: number, h: number, cnum: number, dels?: number[]): ArrayBuffer;
  export function decode(data: ArrayBuffer): unknown;
  export function toRGBA8(out: unknown): ArrayBuffer[];
}
