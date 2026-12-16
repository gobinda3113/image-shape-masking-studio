import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://changeimageshape.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
    inlineStylesheets: 'always',
  },
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
    envPrefix: ['PUBLIC_', 'VITE_'],
    optimizeDeps: {
      exclude: ['@jsquash/jpeg', '@jsquash/webp'],
    },
    worker: {
      format: 'es',
    },
    build: {
      sourcemap: false,
    },
  },
});
