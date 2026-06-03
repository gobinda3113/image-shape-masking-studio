# Image Shape Changer

Transform photos into 100+ geometric and organic shapes. Real-time editing, custom SVG uploads, batch export — all in your browser, no uploads required.

## Features

- **100+ Shapes** — circles, polygons, stars, hearts, blobs, symbols, and more
- **Custom SVG** — upload your own SVG files as masks
- **Real-time Editing** — scale, rotate, position, brightness, contrast, saturation
- **Effects** — borders, glows, drop shadows
- **Backgrounds** — transparent, solid, or gradient
- **Multi-image** — load up to 5 images with independent settings
- **Export** — PNG, WebP, JPEG, SVG individually or batch ZIP export
- **100% Private** — all processing client-side, nothing leaves your device

## Tech Stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 4
- React Router v7
- JSZip (batch export)

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/   — Layout, ErrorBoundary
├── pages/        — Home, Editor, Templates, Learn, Faq, About, NotFound
├── hooks.ts      — Theme, media query, toast, debounce
├── shapes.ts     — 100+ SVG shape path definitions
├── Icons.tsx      — SVG icon components
└── main.tsx      — Entry point
public/
├── robots.txt
├── sitemap.xml
├── og-image.svg
└── 404.html
```

## License

MIT
