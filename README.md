# Image Shape Changer

Transform photos into 100+ geometric and organic shapes. Real-time editing, custom SVG uploads, batch export — all in your browser, no uploads required.

## Features

- **45+ Shapes** — circles, polygons, stars, hearts, blobs, symbols, and more
- **Custom SVG** — paste any SVG path as a mask
- **Random Blob** — generate organic blob shapes with a seed
- **Real-time Editing** — scale, rotate, position, brightness, contrast, saturation
- **Effects** — borders, glows, drop shadows
- **Backgrounds** — transparent, solid, or gradient
- **Multi-image** — load up to 5 images with independent settings
- **Export** — PNG (with quality control), WebP, JPEG, SVG individually or batch ZIP export
- **100% Private** — all processing client-side, nothing leaves your device

## Tech Stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 4
- React Router v7
- JSZip (batch export)
- Puppeteer (prerendering + OG image generation)

## Getting Started

```bash
npm install
npm run dev
```

Build for production (includes prerendering + OG image generation):

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/       — Layout, ErrorBoundary
├── pages/
│   ├── Home.tsx      — Landing page
│   ├── Editor.tsx    — Full image masking editor (1195 lines)
│   ├── Templates.tsx — 24 pre-built templates
│   ├── Learn.tsx     — 9 tutorials
│   ├── Faq.tsx       — 35 FAQ questions
│   ├── About.tsx     — Mission & tech stack
│   ├── NotFound.tsx  — 404 page
│   ├── shapes/       — SEO landing pages for individual shapes
│   │   ├── Circle.tsx, Heart.tsx, Star.tsx
│   │   ├── Hexagon.tsx, Triangle.tsx, Diamond.tsx
│   └── blog/         — SEO blog posts
│       ├── Index.tsx
│       ├── CropImageToCircle.tsx
│       ├── TransparentBackground.tsx
│       └── FreeImageShapeEditor.tsx
├── hooks.ts          — Theme, media query, toast, debounce
├── shapes.ts         — 45+ SVG shape path definitions + blob generator
├── Icons.tsx         — 20 SVG icon components
├── App.tsx           — Router + dynamic SEO meta management
├── index.css         — Tailwind 4 + design system (~810 lines)
└── main.tsx          — Entry point
scripts/
├── prerender.mjs     — Puppeteer prerendering (16 pages)
└── generate-og-image.mjs — OG image generation (1200×630)
public/
├── _redirects        — Cloudflare SPA catch-all
├── robots.txt
├── sitemap.xml
├── og-image.svg
└── 404.html
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |

## License

MIT
