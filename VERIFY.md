# SEO Fixes Verification Guide

This document tracks all fixes implemented during the `seo-fixes-2026-09` effort (Round 1 & Round 2) to resolve Google Search Console issues and improve indexability, CTR, and structured data.

## Round 1 Fixes

### 1. `robots.txt` Formatting and Policies
*   **What changed**: Corrected the `robots.txt` syntax which had comments blocking user-agent directives.
*   **Location**: `public/robots.txt`
*   **How to verify**: Visit `https://changeimageshape.com/robots.txt`. Confirm it serves a valid text file with `User-agent: *` followed by `Allow: /`. Check Search Console -> Pages -> Page indexing -> "Blocked by robots.txt" to see errors drop.

### 2. Cloudflare 308 Redirect Chains
*   **What changed**: Added direct `200` resolution rules in `_redirects` for individual routes (e.g., `/tools`) so they serve HTML immediately rather than bouncing through Cloudflare's trailing-slash 308 redirect.
*   **Location**: `public/_redirects`
*   **How to verify**: Use `curl -I https://changeimageshape.com/tools`. It should return a `200 OK` (not `308 Permanent Redirect`). In Search Console, check for reduction in "Page with redirect" errors for these routes.

### 3. Canonical Tag Corrections
*   **What changed**: Removed incorrect canonical tags pointing to trailing-slash URLs (e.g., `<link rel="canonical" href="https://changeimageshape.com/tools/">`) since Cloudflare prefers non-trailing-slash.
*   **Location**: `scripts/prerender.mjs` (canonical tag injection)
*   **How to verify**: Inspect the source of `https://changeimageshape.com/tools`. Ensure the canonical link is `https://changeimageshape.com/tools`.

### 4. Consolidated SEO Metadata
*   **What changed**: Moved route titles and descriptions from inside React components (e.g., `App.tsx`, `shapes/index.tsx`) into a single source-of-truth `meta.json` used by both Vite and the prerender script.
*   **Location**: `src/meta.json` and `scripts/build-meta.mjs`
*   **How to verify**: Ensure the title and description in the static HTML (view source) perfectly match the ones rendered by React on the client for all routes.

### 5. Improved CTR Titles
*   **What changed**: Optimized title tags to be more actionable and descriptive, moving from generic titles like "Change Image Shape" to "Image Shape Changer — Crop Circles, Hearts & Custom Shapes Free".
*   **Location**: `src/meta.json`
*   **How to verify**: Search for "change image shape" or specific shapes on Google. Verify the new, more compelling titles appear in the SERPs. Monitor Search Console Performance for improved Click-Through Rates (CTR).

### 6. Dynamic JSON-LD injection
*   **What changed**: Configured the build process to dynamically alter the default `SoftwareApplication` JSON-LD to `WebApplication`, `Article`, or route-specific schema for tools and blog posts.
*   **Location**: `scripts/prerender.mjs`
*   **How to verify**: Run the Google Rich Results Test on `https://changeimageshape.com/tools/compress` or `https://changeimageshape.com/blog/crop-image-to-circle`. Verify it detects `WebApplication` or `Article` respectively, rather than just `SoftwareApplication`.

### 7. Internal Links for Non-JS Crawlers
*   **What changed**: Ensured critical navigational components like shape grids and tool lists are statically rendered in the HTML payloads so crawlers don't rely solely on JS execution to find internal links.
*   **Location**: `scripts/prerender.mjs`
*   **How to verify**: Disable JavaScript in the browser or view the raw HTML source of `https://changeimageshape.com/shapes`. Verify you can see standard `<a href="...">` tags for every shape.

### 8. Accurate Sitemap Lastmod
*   **What changed**: Rewrote the sitemap generator to query `git log` and extract the true last modification date for each page's underlying source file, rather than using the current build date.
*   **Location**: `scripts/generate-sitemap.mjs`
*   **How to verify**: Check `https://changeimageshape.com/sitemap.xml`. The `<lastmod>` dates should vary across different pages based on when they were last edited in the codebase.

## Round 2 Fixes

### 9. `.gitignore` Hardening
*   **What changed**: Added `/out.html` to `.gitignore` and removed an accidentally committed `out.html` file.
*   **Location**: `.gitignore`
*   **How to verify**: Verify `out.html` does not appear in the repository remote or build output.

### 10. Robust Metadata Parsing
*   **What changed**: Hardened `build-meta.mjs` to use robust Regex block parsing instead of fragile array indexing, and resolved escaped apostrophe issues.
*   **Location**: `scripts/build-meta.mjs`
*   **How to verify**: Open `dist/index.html` (or `meta.json`) and verify titles with apostrophes (like "It's") render correctly without slash-escapes.

### 11. Chrome Extension URL Verification
*   **What changed**: Verified the existing Chrome Web Store URL for the extension is correct and returns a 200 OK. No changes were necessary.
*   **Location**: Chrome Web Store URL logic
*   **How to verify**: Visit the extension link on the live site to confirm it successfully redirects to the Chrome Web Store page.

### 12. Complete PWA Manifest Icons
*   **What changed**: Generated missing `favicon-512x512.png` and `favicon-192x192.png` files, added them to `manifest.json`, and ensured they are copied to `dist/`.
*   **Location**: `public/manifest.json`, `public/favicon-512x512.png`, `scripts/generate-og-image.mjs`
*   **How to verify**: Open Chrome DevTools -> Application -> Manifest. Verify the 192x192 and 512x512 icons appear with no errors.

### 13. React Router 404 Guard Fix
*   **What changed**: Fixed a bug where dynamic routes (like `/shapes/xyz`) were improperly intercepted by the global `<NotFoundPage>` guard and returned empty shells.
*   **Location**: `src/App.tsx`
*   **How to verify**: Visit a non-existent shape URL (e.g., `https://changeimageshape.com/shapes/non-existent`). Verify it correctly renders the 404 Not Found component instead of an empty white page.

### 14. Server-side FAQPage & BreadcrumbList Schema
*   **What changed**: Migrated FAQPage schema (for `/faq`) and BreadcrumbList schema (for shapes and tools) from client-side `useEffect` injection into the prerendered static HTML.
*   **Location**: `scripts/prerender.mjs`, `src/pages/Faq.tsx`
*   **How to verify**: View the raw HTML source of `https://changeimageshape.com/faq` or `https://changeimageshape.com/tools/compress`. Verify the `FAQPage` or `BreadcrumbList` JSON-LD schema block is present directly in the HTML without executing JavaScript. Test with the Google Rich Results Test.

### 15. Housekeeping
*   **What changed**: Removed the unused `puppeteer` dependency from `package.json` to speed up installs and reduce vulnerabilities. Added a clarifying note to `analyse.txt` regarding broad-match inflated search volumes.
*   **Location**: `package.json`, `analyse.txt`
*   **How to verify**: Run `npm ls puppeteer`. It should return empty. Review `analyse.txt` to see the added disclaimer.


## Round 3 Fixes

### 16. Contextual Internal Linking (Breadcrumbs & Related Links)
*   **What changed**: Added static BreadcrumbList components to all shape pages (`/shapes/*`), and injected a "Related tools & shapes" internal linking section on blog posts, use-case tools, and shape pages to improve link flow to priority pages (like `/tools/make-logo-circle`).
*   **Location**: `src/pages/shapes/*.tsx` (breadcrumbs), `src/components/ShapeLinks.tsx` (links), `src/pages/usecases/UseCasePage.tsx` and `data.ts`, `src/pages/blog/BlogPostPage.tsx` and `data.tsx`.
*   **How to verify**: View the source of `/tools/make-logo-circle`, `/shapes/circle`, or a blog post to confirm `<a>` tags point contextually to related URLs without JS.

### 17. Per-Route Open Graph Images
*   **What changed**: Configured the build process to dynamically inject `<meta property="og:image">` tags referencing existing `.webp` assets tailored for each shape and specific tools (e.g. `circle.webp`, `heart.webp`), rather than using the generic `og-image.webp` everywhere. Sitemap `<image:image>` refs updated to match.
*   **Location**: `scripts/prerender.mjs` and `scripts/generate-sitemap.mjs`.
*   **How to verify**: Inspect the `<head>` on `https://changeimageshape.com/shapes/circle` to confirm `og:image` is `circle.webp`. Verify `<image:loc>` in `sitemap.xml` aligns with these overrides.

### 18. Expanded Thin Metadata
*   **What changed**: Expanded short meta titles (under 30 characters) for 11 specific tool pages (e.g. `/tools/svg-mask-photo`, `/tools/etsy-shop-icon-size`) and beefed up the description for `/tools/svg-mask-photo`.
*   **Location**: `src/meta.json`
*   **How to verify**: Use a SERP simulator or inspect the source of `/tools/svg-mask-photo` to verify the new, expanded `<title>` and `<meta name="description">` tags.

### 19. FAQ Schema Parity
*   **What changed**: Updated the build process to render the `FAQPage` items visibly into the raw `PAGE_CONTENT` HTML of the `/faq` route during prerender, ensuring the injected JSON-LD schema perfectly matches the visible content.
*   **Location**: `scripts/prerender.mjs`
*   **How to verify**: Disable JavaScript and visit `https://changeimageshape.com/faq`. The list of questions and answers should be readable directly in the raw HTML response.

### 20. Homepage Natural Keyword Coverage
*   **What changed**: Injected the keywords "photo shape editor" and "image shaper" naturally into the homepage hero paragraph text to capture long-tail search intent without design disruption or keyword stuffing.
*   **Location**: `src/pages/Home.tsx` and `scripts/prerender.mjs`
*   **How to verify**: Check the raw HTML of `https://changeimageshape.com/` and confirm the hero paragraph contains the terms "photo shape editor" and "image shaper".

## Round 4 Fixes

### 21. Title Optimization & SERP Truncation Prevention
*   **What changed**: Shortened all page titles exceeding 60 characters to <= 60 characters to prevent Google SERP truncation while keeping ranking keywords verbatim. Removed the automated ' | Change Image Shape' suffix from blog posts in scripts/build-meta.mjs. Set the homepage title to exactly "Image Shape Changer — Crop Circles, Hearts & Custom Shapes". Permanently expanded all 11 short tool titles (< 30 chars) to 40–50 chars directly in src/pages/usecases/data.ts.
*   **Location**: src/meta.json, src/pages/usecases/data.ts, src/pages/blog/data.tsx, scripts/build-meta.mjs.
*   **How to verify**: Run node verification script across src/meta.json. Confirmed 0 titles under 30 and 0 titles over 60 across all 68 routes.

### 22. Canonical Trailing-Slash Alignment
*   **What changed**: Updated homepage canonical URL generation in scripts/prerender.mjs and the base index.html template so that the homepage emits <link rel="canonical" href="https://changeimageshape.com/" /> with a trailing slash, matching sitemap.xml exactly. All other routes retain their respective canonical forms.
*   **Location**: scripts/prerender.mjs and index.html.
*   **How to verify**: Check dist/index.html canonical tag: <link rel="canonical" href="https://changeimageshape.com/" />. Inspect dist/sitemap.xml <loc> for homepage: https://changeimageshape.com/.

### 23. JSON-LD Schema Application Type Standardization
*   **What changed**: Standardized all product application schemas on @type: "SoftwareApplication" across all shapes, tools, utilities, and homepage. Removed split usage of WebApplication. Blog posts retain @type: "Article".
*   **Location**: index.html and scripts/prerender.mjs.
*   **How to verify**: Inspect dist/shapes/heart/index.html, dist/tools/compress/index.html, and dist/index.html. All emit "@type": "SoftwareApplication" with zero instances of WebApplication.

### 24. Raw HTML Semantic Breadcrumbs & Internal Links (No-JS Crawlers)
*   **What changed**: Prerendered semantic breadcrumb navigation (<nav aria-label="Breadcrumb" class="prerender-bc">) and related contextual links (<div class="prerender-related">) directly into the static <div id="root"> HTML payload for all shape pages (/shapes/*), tool pages (/tools/*), and blog posts (/blog/*).
*   **Location**: scripts/prerender.mjs.
*   **How to verify**: View raw HTML of dist/shapes/heart/index.html. Confirm presence of aria-label="Breadcrumb" and at least 5 internal <a> links pointing to real routes (/, /shapes, /shapes/star, /shapes/circle, /tools/crop-image-heart-shape).

## Round 5 Fixes

### 25. Real Metadata & Unique Titles for `/learn/*` Tutorials
*   **What changed**: Centralized source of truth for the 9 `/learn/*` tutorials in `src/pages/learn/data.tsx` (mirroring `src/pages/blog/data.tsx`). Replaced generic fallback metadata ("Change Image Shape Tutorial — ...") with high-converting, keyword-targeted, unique titles (30–60 characters) and meta descriptions (120–155 characters). Wired `/learn/*` parsing into `scripts/build-meta.mjs` with an automated assertion verifying all 9 tutorials are extracted into `src/meta.json`. Replaced inline tutorial arrays in `src/pages/Learn.tsx` and `src/pages/TutorialPage.tsx` with typed imports from `src/pages/learn/data.tsx`. Added `scripts/check-titles.mjs` verifying zero duplicate titles across all 78 static routes in `dist/`.
*   **Location**: `src/pages/learn/data.tsx` (L1–279), `scripts/build-meta.mjs` (L158–187), `src/pages/Learn.tsx` (L1–40), `src/pages/TutorialPage.tsx` (L1–55), `scripts/check-titles.mjs` (L1–45).
*   **How to verify**:
    1. Inspect `src/meta.json` and any prerendered tutorial in `dist/learn/*/index.html` (e.g. `dist/learn/getting-started/index.html`).
    2. Confirm `<title>` is between 30 and 60 characters and `<meta name="description">` is between 120 and 155 characters.
    3. Run `node scripts/check-titles.mjs` to ensure 0 duplicate titles across the entire site.

### 26. Semantic Breadcrumbs & Contextual Related Links for `/learn/*`
*   **What changed**: Added static semantic breadcrumbs (`<nav aria-label="Breadcrumb" class="prerender-bc">`) to all 9 `/learn/*` articles (`Home > Learn > [Article Title]`). Injected contextual "Next Tutorial" and related shape/tool links (`<div class="prerender-related">`) directly into the prerendered HTML body. Also updated the `/learn/` index page prerender to list all 9 articles as static `<a>` links (`<ul class="prerender-ul">`) so non-JS web crawlers can discover every tutorial from the hub.
*   **Location**: `scripts/prerender.mjs` (L100–125, L375–410).
*   **How to verify**:
    1. Inspect `dist/learn/getting-started/index.html` and verify `<nav aria-label="Breadcrumb">` exists with valid links to `/` and `/learn/`.
    2. Verify `<div class="prerender-related">` contains `<a>` links to `/learn/mastering-shapes`, `/blog/crop-image-to-circle`, and `/editor/`.
    3. View raw source of `dist/learn/index.html` without JavaScript enabled to verify all 9 tutorial links are plain HTML anchors.

### 27. Homepage Static Section Hub (`<nav aria-label="Sections">`)
*   **What changed**: Injected a static navigation section block into the homepage (`dist/index.html`) prerendered HTML inside `<nav aria-label="Sections" class="prerender-related">` containing at least 9 clean internal `<a>` links to high-priority site sections and tools: `/shapes/`, `/tools/`, `/blog/`, `/learn/`, `/editor/`, `/faq/`, `/tools/compress`, `/tools/make-logo-circle/`, and `/shapes/heart/`.
*   **Location**: `scripts/prerender.mjs` (L30–38).
*   **How to verify**:
    1. View raw HTML source of `dist/index.html`.
    2. Search for `<nav aria-label="Sections" class="prerender-related">`.
    3. Confirm all 9 internal anchor tags exist with correct hrefs and descriptive anchor text.

### 28. Contextual FAQ Outbound Links & Bidirectional Learn/Blog Cross-Linking
*   **What changed**:
    - **FAQ**: Added contextual outbound links to `/editor/`, `/tools/`, and `/shapes/circle/` in the intro paragraph and in a new `<div class="prerender-related">` section in `scripts/prerender.mjs`, as well as updating the client-side CTA buttons and BreadcrumbList schema in `src/pages/Faq.tsx`.
    - **Learn ↔ Blog Cross-Linking**: Added reciprocal cross-links between relevant blog posts and learn tutorials in both data sources (`src/pages/blog/data.tsx` and `src/pages/learn/data.tsx`):
      - `/learn/getting-started` ↔ `/blog/best-image-shape-changing-tool` & `/blog/crop-image-to-circle`
      - `/learn/mastering-shapes` ↔ `/blog/geometric-shapes`
      - `/learn/export-quality` ↔ `/blog/compress-image-to-50kb`
*   **Location**: `scripts/prerender.mjs` (L49, L187–189), `src/pages/Faq.tsx` (L107–112, L193–201), `src/pages/blog/data.tsx` (L16–18, L174–176, L683–685), `src/pages/learn/data.tsx` (L22–26, L43–47, L169–173).
*   **How to verify**:
    1. Inspect `dist/faq/index.html` and verify links to `/editor/`, `/tools/`, and `/shapes/circle/` appear in both the introductory text and the related tools section.
    2. Check `dist/blog/best-image-shape-changing-tool/index.html` for a link to `/learn/getting-started`.
    3. Check `dist/learn/getting-started/index.html` for a link to `/blog/crop-image-to-circle`.
    4. Check `dist/blog/compress-image-to-50kb/index.html` for a link to `/learn/export-quality`.
    5. Check `dist/learn/export-quality/index.html` for a link to `/blog/compress-image-to-50kb`.

### 29. Client-Side Title Brand Suffix Removal (Zero-Match Suffix Cleanup)
*   **What changed**: Removed `' | Change Image Shape'` brand suffix across all client-side page title logic. In `src/App.tsx`, updated `buildRouteMeta()` to stop appending the suffix to blog post titles. In `src/pages/blog/BlogPostPage.tsx` and `src/pages/blog/Index.tsx`, updated `document.title` on mount to set the clean title without suffix. In `src/pages/usecases/data.ts`, trimmed `/tools/crop-image-heart-shape` title to <= 60 characters without suffix. In `src/pages/shapes/*.tsx` (13 shape files), removed the hardcoded ` | Change Image Shape` suffix from `document.title` on mount so client mounting never reverts titles to 70+ characters. In `src/meta.json`, cleaned residual suffixes for `/learn` and `/extension`. Verified that zero occurrences of `| Change Image Shape` remain anywhere in `src/`.
*   **Location**: `src/App.tsx` (L50), `src/pages/blog/BlogPostPage.tsx` (L17), `src/pages/blog/Index.tsx` (L6), `src/pages/usecases/data.ts` (L102), `src/meta.json` (L27, L43, L179), `src/pages/shapes/*.tsx` (L10/L12/L92).
*   **How to verify**:
    1. Run `grep -rn "\| Change Image Shape" src/` (or PowerShell `Select-String`). Verify zero matches in `src/`.
    2. Inspect any rendered blog or shape page in the browser (e.g., `/blog/crop-image-to-circle` or `/shapes/circle`). Confirm `document.title` matches `src/meta.json` and does not contain ` | Change Image Shape`.


