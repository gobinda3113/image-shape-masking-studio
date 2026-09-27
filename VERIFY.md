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
