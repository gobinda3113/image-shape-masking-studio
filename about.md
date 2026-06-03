# Image Shape Changer — Brand Theme Guide

> A free online tool that crops photos into geometric, organic, and custom shapes. 100% client-side, no uploads.

---

## Brand Identity

| Attribute | Value |
|-----------|-------|
| **Name** | Image Shape Changer |
| **Tagline** | Shape your images infinitely |
| **Domain** | imageshapechanger.com |
| **Positioning** | Minimal, editorial, tech-forward, privacy-first |
| **Vibe** | Clean, geometric, modern, dark-friendly |

---

## Color Palette

### Primary
- **Accent Orange:** `#fa5d29` (vibrant, energetic)
- **Accent Hover:** `#ff6f3e` (light) / `#e54d1c` (dark)

### Dark Theme (default)
- **Background:** `#0d0d0d`
- **Surface:** `#161616`
- **Muted bg:** `#1f1f1f`
- **Strong bg:** `#2a2a2a`
- **Text:** `#f5f5f5`
- **Text muted:** `#a8a8a8`
- **Text subtle:** `#6b6b6b`
- **Border:** `#2a2a2a`
- **Border strong:** `#404040`

### Light Theme
- **Background:** `#fafaf7`
- **Surface:** `#ffffff`
- **Text:** `#1a1a1a`
- **Text muted:** `#6b6b6b`
- **Border:** `#dedede`

### Semantic
- **Success:** `#10b981` (green)
- **Warning:** `#f59e0b` (amber)
- **Danger:** `#ef4444` (red)
- **Info:** `#3b82f6` (blue)
- **Accent 2:** `#fff083` (warm yellow)

---

## Typography

- **Primary font:** `Inter` (weights: 400, 500, 600, 700, 800, 900)
- **Monospace:** `JetBrains Mono` (weights: 400, 500)
- **Fallback:** `-apple-system, BlinkMacSystemFont, sans-serif`
- **Style:** Clean, editorial, with `font-feature-settings: 'ss01', 'cv11'`
- **Anti-aliasing:** `-webkit-font-smoothing: antialiased`

---

## Logo Design Specs

### Current Logo
Stacked diamond shape (two triangles forming a diamond):

```
M12 2L2 8.5l10 6.5 10-6.5z
M2 15.5l10 6.5 10-6.5L12 9z
```

### Recommended Logo Concept
A **hexagon** combined with an image/clipping mask — representing the core action of masking a photo into a shape. Hexagon is the brand's most distinctive shape (featured in the hero section, shape library, and templates).

### Logo Requirements

| Variant | Format | Size | Use |
|---------|--------|------|-----|
| **Primary** | SVG | Horizontal | Header, website |
| **Icon mark** | SVG | 24×24 | Favicon, mobile |
| **OG Image** | PNG | 1200×630 | Social sharing |

### Design Guidelines
- **Minimal flat vector** — no gradients, no photorealistic elements
- **Works on dark bg** (`#0d0d0d`) as primary; also legible on light (`#fafaf7`)
- **The hexagon** should be the primary visual container
- **Inside the hexagon:** a photo/landscape fragment clipped to the shape (represents the masking action)
- **Orange accent** (`#fa5d29`) for the hexagon outline or fill
- **Typography:** Inter font, bold weight (`800`), letter-spacing `-0.02em`
- **Tagline** (optional): lighter weight, smaller, muted color

### Favicon Specs
- **SVG** inline (no external file needed)
- **16×16 to 32×32** viewBox
- **Monochromatic** orange hexagon or diamond on transparent
- **Must be recognizable** at small sizes — keep it simple
- **Theme-color meta:** `#fa5d29`

---

## Design Elements

### Shape Library (45+ shapes)
- **Popular:** Circle, Square, Rounded Square, Heart, Star, Hexagon, Triangle, Squircle
- **Geometric:** Pentagon, Heptagon, Octagon, Diamond, Parallelogram, Rhombus, etc.
- **Stars:** 4-point through 16-point starburst
- **Symbols:** Plus, Cross, Arrow, Shield, Ring
- **Organic:** Cloud, Droplet, Bean, Blob (3 variants), Leaf, Speech Bubble

### Hexagon Path (100×100 viewBox)
```
M48.30,1.00 L98.30,25.00 L98.30,75.00 L48.30,99.00 L-1.70,75.00 L-1.70,25.00 Z
```
*(centered, regular 6-sided polygon)*

### Diamond Path (100×100 viewBox)
```
M50,5 L95,50 L50,95 L5,50 Z
```

### Icons
Custom feather-style icon set (24×24 viewBox, `round` line caps/joins, `currentColor` stroke):
- Sun, Moon, Menu, Close, Upload, Image, Shapes, Lock, Bolt, Layers, Sparkles, Download, ArrowRight, ChevronDown, Copy, Check, Info, Trash, ZoomIn, ZoomOut

---

## UI Patterns

- **Rounded corners:** 8px (buttons), 10px (cards), 12px (modals)
- **Shadows:** Subtle layered (`0 1px 2px`, `0 4px 12px`, `0 12px 32px`)
- **Borders:** 1px solid using `--color-border`
- **Layout:** Max-width 1440px, edge padding 24px
- **Dark mode toggle:** Persistent to localStorage key `oisc_theme`
- **Smooth transitions:** 200ms ease-out on bg/color/border

---

## Generative Prompt for Logo

> Minimalist logo for "Image Shape Changer", a web app for cropping photos into shapes. The logo uses a bold hexagon silhouette in vibrant orange (#fa5d29). Inside the hexagon, a circular photo or landscape fragment is clipped, showing the masking concept. The brand name "Image Shape Changer" sits to the right in Inter ExtraBold, dark text on light bg (or white on dark bg). Clean flat vector, no shadows, no gradients. Horizontal layout. Suitable for dark (#0d0d0d) and light (#fafaf7) backgrounds.

## Generative Prompt for Favicon

> Simple favicon for a photo masking website. A solid hexagon shape in orange (#fa5d29) with a white circular cutout in the center. Transparent background. Bold, minimal, recognizable at 16px. Flat vector, no details. SVG format.
