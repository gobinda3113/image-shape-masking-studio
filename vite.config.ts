import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Allow WASM imports from @jsquash packages
  optimizeDeps: {
    exclude: ['@jsquash/jpeg', '@jsquash/webp'],
  },
  worker: {
    format: 'es',
  },
  build: {
    modulePreload: false,
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          jszip: ['jszip'],
          // Keep WASM codec chunks separate so they're loaded on-demand
          'codec-jpeg': ['@jsquash/jpeg'],
          'codec-webp': ['@jsquash/webp'],
        },
      },
    },
  },
});
