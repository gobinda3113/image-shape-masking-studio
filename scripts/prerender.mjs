/**
 * prerender.mjs
 * Creates route-specific HTML files for SEO by copying the SPA shell
 * with route-specific meta tags into each route directory.
 * No Puppeteer needed — works on any machine, fast and reliable.
 *
 * For Cloudflare Pages: the _redirects file handles SPA fallback,
 * but having real HTML files per route improves SEO crawler support.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'fs';
import { join } from 'path';

const DIST = join(import.meta.dirname, '..', 'dist');
const SITEMAP = join(import.meta.dirname, '..', 'public', 'sitemap.xml');
const BASE_URL = 'https://changeimageshape.com';

// Page body content for non-JS crawlers (injected into <div id="root">)
// Dynamically built — add manual entries below, then auto-generated from use-case/blog routes
const _PAGE_CONTENT_MANUAL = {
  '/': '<div class="hero-grid"><div><div class="hero-eyebrow"><span class="dot"></span><span>100% Client-side</span></div><h1 class="prerender-h1">Change Image Shape Online Free: Crop Into <span class="accent">Circles, Hearts &amp; More</span></h1><p class="prerender-p">Crop your photo into a circle, heart, star, or custom mask using this browser-based image shape cutter. Use this free photo shape editor and image shaper to change the shape of a picture in seconds. All processing stays on your device.</p><div class="hero-cta"><a href="/editor" class="btn btn-primary">Open Shape Editor</a><a href="/tools" class="btn btn-secondary">Other Tools</a></div></div><div class="hero-visual-bento"><div class="bento-top-section"><a href="/shapes/circle" class="bento-card-main" aria-label="Circle shape cutout"><img src="/circle-small.webp" srcset="/circle-small.webp 300w, /circle-480w.webp 480w, /circle.webp 1024w" sizes="(max-width:560px) 120px, 220px" width="220" height="220" alt="Crop photo into circle shape - free online tool" fetchpriority="high" style="width:85%;height:85%;object-fit:contain" /></a><div class="bento-right-col"><a href="/shapes/rounded-square" class="bento-card-sm" aria-label="Rounded square shape cutout"><img src="/rounded-square-small.webp" srcset="/rounded-square-small.webp 300w, /rounded-square-480w.webp 480w, /rounded-square.webp 1024w" sizes="(max-width:560px) 90px, 140px" width="140" height="140" alt="Crop photo into rounded square shape - free online tool" style="width:85%;height:85%;object-fit:contain" /></a><a href="/shapes/squircle" class="bento-card-sm" aria-label="Squircle shape cutout"><img src="/squircle-small.webp" srcset="/squircle-small.webp 300w, /squircle-480w.webp 480w, /squircle.webp 1024w" sizes="(max-width:560px) 90px, 140px" width="140" height="140" alt="Crop photo into squircle shape - free online tool" style="width:85%;height:85%;object-fit:contain" /></a></div></div><div class="bento-bottom-row"><a href="/shapes/triangle" class="bento-card-mini" aria-label="Triangle shape cutout"><img src="/triangle-small.webp" srcset="/triangle-small.webp 300w, /triangle-480w.webp 480w, /triangle.webp 1024w" sizes="(max-width:560px) 60px, 90px" width="90" height="90" alt="Crop photo into triangle shape - free online tool" style="width:85%;height:85%;object-fit:contain" /></a><a href="/shapes/star" class="bento-card-mini" aria-label="Star shape cutout"><img src="/star-small.webp" srcset="/star-small.webp 300w, /star-480w.webp 480w, /star.webp 1024w" sizes="(max-width:560px) 60px, 90px" width="90" height="90" alt="Crop photo into star shape - free online tool" style="width:85%;height:85%;object-fit:contain" /></a><a href="/shapes/hexagon" class="bento-card-mini" aria-label="Hexagon shape cutout"><img src="/hexagon-small.webp" srcset="/hexagon-small.webp 300w, /hexagon-480w.webp 480w, /hexagon.webp 1024w" sizes="(max-width:560px) 60px, 90px" width="90" height="90" alt="Crop photo into hexagon shape - free online tool" style="width:85%;height:85%;object-fit:contain" /></a></div></div></div><div class="prerender-related"><h2 class="prerender-h2">Explore Tools &amp; Shapes</h2><nav aria-label="Sections"><ul class="prerender-ul"><li><a href="/shapes/">All Shape Masks</a></li><li><a href="/tools/">Online Image Tools</a></li><li><a href="/blog/">Guides &amp; Articles</a></li><li><a href="/learn/">Tutorials &amp; Guides</a></li><li><a href="/editor/">Free Image Shape Editor</a></li><li><a href="/faq/">Frequently Asked Questions</a></li><li><a href="/tools/compress">Compress Image Online Free</a></li><li><a href="/tools/make-logo-circle/">Make Logo Circle Tool</a></li><li><a href="/shapes/heart/">Make Photo Heart Shaped</a></li></ul></nav></div>',
  '/shapes/square': '<h1 class="prerender-h1">Crop Image to Square — Free Square Photo Cropper &amp; Crop into Square Tool</h1><p class="prerender-p">Crop image to square online free — square photo cropper and crop into square tool. Crop square image for Instagram, Etsy, and Amazon. Change photo to square. 100% private.</p>',
  '/shapes/star': '<h1 class="prerender-h1">Change Image Shape to Star — Free Star Photo Editor</h1><p class="prerender-p">Want to change image shape to star? Our free tool crops your photos into beautiful star shapes. Ideal for highlights, badges, stickers, and standout social media content.</p>',
  '/shapes/hexagon': '<h1 class="prerender-h1">Change Image Shape to Hexagon — Free Hexagon Cropper</h1><p class="prerender-p">Need to change image shape to hexagon? Our free tool crops your photos into perfect hexagons. Ideal for badges, geometric designs, and modern branding.</p>',
  '/shapes/triangle': '<h1 class="prerender-h1">Change Image Shape to Triangle — Free Triangle Cropper</h1><p class="prerender-p">Want to change image shape to triangle? Our free tool transforms your photos into bold triangles. Perfect for geometric art, pyramid compositions, and modern design.</p>',
  '/shapes/diamond': '<h1 class="prerender-h1">Change Image Shape to Diamond — Free Diamond Cropper</h1><p class="prerender-p">Need to change image shape to diamond? Our free tool crops your photos into elegant diamond shapes. Perfect for jewelry branding, wedding content, and premium designs.</p>',
  '/shapes/rounded-square': '<h1 class="prerender-h1">Change Image Shape to Rounded Square — Free Cropper</h1><p class="prerender-p">Want to change image shape to rounded square? Our free tool creates soft-corner images for app icons, profile photos, and modern social media graphics. 100% private.</p>',
  '/shapes/squircle': '<h1 class="prerender-h1">Change Image Shape to Squircle — Free Squircle Cropper</h1><p class="prerender-p">Need to change image shape to squircle? Our free tool creates modern squircle-shaped images — the perfect blend of square and circle. 100% private.</p>',
  '/shapes/circle': '<h1 class="prerender-h1">Crop Image into Circle — Free Circle Crop &amp; Round Photo Editor</h1><p class="prerender-p">Crop image into circle free online — circle cropper and round photo editor. Cut any photo into a circle shape, turn square photos into circles, and create round profile pictures. 100% free and private.</p>',
  '/shapes/heart': '<h1 class="prerender-h1">Make Photo Heart Shaped — Free Heart Cutter Photo &amp; Heart Shape Editor</h1><p class="prerender-p">Make photo heart shaped online free — heart cutter photo tool. Make a photo heart shaped or turn any image into a heart. Free, private, no uploads.</p>',
  '/shapes/ellipse': '<h1 class="prerender-h1">Crop Image into Ellipse — Free Oval Photo Cropper</h1><p class="prerender-p">Crop image into ellipse online free — oval shape cropper and horizontal ellipse photo editor. Create wide oval images for profile banners, product thumbnails, and artistic layouts. 100% free, private, no uploads.</p>',
  '/shapes/rectangle': '<h1 class="prerender-h1">Crop Image into Rectangle — Free Rectangle Photo Cropper</h1><p class="prerender-p">Crop image into rectangle online free — rectangle photo cropper and landscape image cutter. Create rectangular images for social media headers, product photos, and print layouts. 100% free, private, no uploads.</p>',
  '/shapes/vertical-ellipse': '<h1 class="prerender-h1">Crop Image into Vertical Ellipse — Free Tall Oval Cropper</h1><p class="prerender-p">Crop image into vertical ellipse online free — tall oval shape cropper and portrait ellipse editor. Create vertical oval images for profile badges, portrait avatars, and artistic frames. 100% free, private, no uploads.</p>',
  '/shapes/vertical-rectangle': '<h1 class="prerender-h1">Crop Image into Vertical Rectangle — Free Tall Rectangle Cropper</h1><p class="prerender-p">Crop image into vertical rectangle online free — tall rectangle photo cropper and portrait image cutter. Create vertical rectangular images for mobile banners, Instagram stories, and portrait product shots. 100% free, private, no uploads.</p>',
  '/editor': '<h1 class="prerender-h1">Free Online Image Shape Editor</h1><p class="prerender-p">Open the free image shape editor. Crop photos into circles, hearts, stars, hexagons, triangles, diamonds, squares, and 50+ custom SVG shapes. Upload a photo or try the sample image. Drag to reposition, pinch or scroll to scale, and rotate with the slider. Apply filter presets including B&amp;W, Sepia, Vintage, Cool, and Warm. Adjust brightness, contrast, saturation, and blur in real time. Add borders, drop shadows, or glow effects. Choose from transparent, solid, or gradient backgrounds. Export as PNG, WebP, JPEG, or SVG up to 4000×4000 px. Compress with a live file size estimate. Edit up to 5 images at once and batch export as ZIP. No uploads, no signup, 100% private — everything runs in your browser.</p>',
  '/tools/compress': '<nav aria-label="Breadcrumb" class="prerender-bc"><a href="/">Home</a> &rsaquo; <a href="/tools">Tools</a> &rsaquo; <span>Compress Image</span></nav><h1 class="prerender-h1">Compress an Image Online Free</h1><p class="prerender-p">Compress images online for free. Drop your JPEG, WebP, or PNG onto the tool, choose your output format, and drag the quality slider until the compressed size sits under your target. The preview updates in real time so you can judge quality before downloading. No signup, no watermark, and your file never leaves your device.</p><p class="prerender-p">For government forms, job portals, and upload fields that enforce strict file size limits, use the quality settings to hit common targets: quality 30-45 for under 20 KB, 50-65 for 50 KB, 65-80 for 100 KB, and 80-90 for 200 KB. Combine with the resize tool for even better results at smaller sizes.</p><p class="prerender-p">Use WebP at quality 75-85 for the best balance of size and sharpness. WebP typically produces 25-34% smaller files than JPEG at equivalent visual quality. For logos and screenshots with flat colors, PNG re-encode at 100 quality keeps text and edges perfectly sharp. Everything runs in your browser using HTML5 Canvas API.</p><div class="prerender-related"><h2 class="prerender-h2">Related Tools</h2><ul class="prerender-ul"><li><a href="/tools/resize">Resize Image Online</a></li><li><a href="/editor">Image Shape Editor</a></li><li><a href="/shapes/circle">Circle Crop</a></li></ul></div>',
  '/tools/resize': '<nav aria-label="Breadcrumb" class="prerender-bc"><a href="/">Home</a> &rsaquo; <a href="/tools">Tools</a> &rsaquo; <span>Resize Image</span></nav><h1 class="prerender-h1">Resize an Image Online Free</h1><p class="prerender-p">Resize images online for free. Drop your image, enter the exact pixel dimensions you need, and download. The aspect-ratio lock keeps proportions intact so nothing looks stretched. Everything runs in your browser — no uploads, no sign up, and no watermark.</p><p class="prerender-p">Common pixel sizes: 1080x1080 for Instagram square posts, 1200x630 for Facebook Open Graph images, 1920x1080 for Full HD wallpaper or YouTube thumbnails, 400x400 for LinkedIn profile pictures, and 800x600 for lightweight web images. Use the preset aspect-ratio buttons for one-click sizing.</p><p class="prerender-p">To hit a specific file size in KB, resize the pixel dimensions first then open the compress tool and drag the quality slider. Combining resize and compress gives you the best quality at any file-size limit. For the sharpest results, scale down rather than up, use PNG or WebP for graphics, and avoid repeated JPEG re-saves.</p><div class="prerender-related"><h2 class="prerender-h2">Related Tools</h2><ul class="prerender-ul"><li><a href="/tools/compress">Compress Image Online</a></li><li><a href="/editor">Image Shape Editor</a></li><li><a href="/shapes/square">Square Crop</a></li></ul></div>',
  '/tools': '<h1 class="prerender-h1">Free Online Image Tools — Compress, Resize & Crop Shapes</h1><p class="prerender-p">Free online image tools: compress, resize, and crop images into custom shapes in your browser. 100% private — no uploads, no signup, no servers.</p>',
  '/templates': '<h1 class="prerender-h1">Free Image Shape Templates — Social Media, Branding & Print</h1><p class="prerender-p">Browse 24+ professionally designed image shape templates for social media, branding, print, and web. Ready-to-use circle, heart, hexagon and more.</p>',
  '/learn': '<h1 class="prerender-h1">Image Masking Tutorials & Guides — Free</h1><p class="prerender-p">Step-by-step image masking tutorials: shape library, adjustments, effects, backgrounds, filters, multi-image workflow, and export. Free guides for all levels.</p>',
  '/learn/getting-started': '<h1 class="prerender-h1">Getting Started with the Image Shape Editor</h1><p class="prerender-p">Upload your first image and apply a shape mask in under 60 seconds. Open the editor, drag a photo onto the canvas, and pick a circle, heart, star, or square mask from the shape panel. Drag to reposition, use the slider to scale, and export as a transparent PNG. The entire process runs in your browser — no uploads, no signup.</p><p class="prerender-p">The editor supports JPG, PNG, WebP, and SVG source images up to 4000×4000 px. Use the sample image to test shapes before uploading your own. Switch between shapes freely — each change applies instantly on the canvas. The undo button reverts your last action.</p>',
  '/learn/mastering-shapes': '<h1 class="prerender-h1">Mastering the Shape Library — 50+ Presets</h1><p class="prerender-p">Browse 50+ preset shapes across 6 categories: Popular (circle, heart, star, hexagon), Basic (square, rounded square, squircle, triangle), Geometric (diamond, pentagon, octagon, trapezoid, parallelogram, chevron), Organic (blob 1-6, random generated shapes), Symbols (heart, plus, arrow, ribbon, flower), and Frames (rounded frame, heart frame, circle frame). Click any shape to preview it on your image.</p><p class="prerender-p">Use the search bar to filter shapes by name. Mark favorites with the star icon for quick access. Upload a custom SVG mask using the Custom SVG option — any valid SVG path string works. The shape library remembers your recently used shapes for faster editing.</p>',
  '/learn/adjustments-fine-tuning': '<h1 class="prerender-h1">Adjustments & Fine-Tuning Guide</h1><p class="prerender-p">Scale, rotate, position, brightness, contrast, saturation — every dial you need explained in detail. The Scale slider zooms your image in and out inside the mask. Rotation spins the image in 1-degree increments. Drag directly on the canvas to reposition your subject within the shape.</p><p class="prerender-p">Brightness adjusts the overall lightness from -100 to +100. Contrast increases or decreases the difference between light and dark areas. Saturation controls color intensity — reduce for a muted look or boost for vibrant colors. All adjustments update in real time and can be reset individually.</p>',
  '/learn/effects-borders-glows-shadows': '<h1 class="prerender-h1">Effects: Borders, Glows & Shadows</h1><p class="prerender-p">Add depth and emphasis with layered effects. The Border effect adds a solid stroke around the mask outline — choose color and width from 1 to 20 px. The Glow effect creates a soft outer halo with adjustable blur and intensity. The Drop Shadow adds a directional shadow behind the shape with control over offset, blur, and opacity.</p><p class="prerender-p">Combine effects for maximum impact: pair a thin white border with a subtle drop shadow for profile pictures, or use a colorful glow for social media graphics. Effects render in real time and export with your image when you download.</p>',
  '/learn/backgrounds-solid-gradient-transparent': '<h1 class="prerender-h1">Backgrounds: Solid, Gradient & Transparent</h1><p class="prerender-p">Make your masked image pop with the right background. Choose transparent for stickers and logos that need to float on any background. Select solid color for a clean, minimalist look — pick from presets or use the color picker. Use gradient for hero images and social media graphics.</p><p class="prerender-p">Gradient backgrounds support linear and radial styles with two or three color stops. Adjust the angle for linear gradients or the center point for radial ones. Export as PNG to keep transparency, or WebP/JPEG to flatten the background into the image.</p>',
  '/learn/creative-filters': '<h1 class="prerender-h1">Creative Filter Presets Guide</h1><p class="prerender-p">Apply one-tap filter presets — Black & White, Sepia, Vintage, Cool, and Warm — to style your masked image instantly. Each filter adjusts brightness, contrast, and color balance to achieve a specific look. B&amp;W removes all color for a classic monochrome effect. Sepia adds warm brown tones for a retro feel.</p><p class="prerender-p">Vintage applies faded colors and reduced contrast for an aged photo look. Cool shifts colors toward blue for a clean, modern aesthetic. Warm enhances reds and oranges for a cozy, inviting tone. Filters combine with all other adjustments and effects. Reset anytime to revert to the original.</p>',
  '/learn/multi-image-workflow': '<h1 class="prerender-h1">Multi-Image Workflow Tutorial</h1><p class="prerender-p">Edit up to 5 images simultaneously. Add images by dragging them onto the canvas or using the Add Image button. Each image retains its own shape, effects, adjustments, and background settings independently. Switch between images by clicking their thumbnail in the filmstrip at the bottom.</p><p class="prerender-p">Batch operations let you apply the same shape to all loaded images at once — useful for creating a consistent set of profile pictures or product thumbnails. Each image can be exported individually, or use the Batch Export feature to download all 5 as a ZIP archive.</p>',
  '/learn/export-quality': '<h1 class="prerender-h1">Export & Quality Control Guide</h1><p class="prerender-p">PNG, WebP, JPEG, SVG — choose the right format. PNG is best for transparent backgrounds, stickers, and logos. WebP offers the best compression-to-quality ratio for web use. JPEG produces the smallest file size for photos without transparency. SVG exports the mask outline as a vector path.</p><p class="prerender-p">Set custom dimensions up to 4000×4000 px for crisp retina-quality results. Use the live file size estimate to judge the output before downloading. The Quality slider controls JPEG and WebP compression level. For the highest quality with transparency, export as PNG at full resolution.</p>',
  '/learn/batch-export-zip': '<h1 class="prerender-h1">Batch Export with ZIP Tutorial</h1><p class="prerender-p">Export all 5 images at once into a single ZIP archive. Each image is saved as a separate file with its original filename and your chosen export settings. Great for asset packs, social media content batches, and consistent product photo sets.</p><p class="prerender-p">Open the multi-image workflow, load up to 5 images, apply shapes and effects to each, then click Batch Export. Choose your format and quality, and the ZIP downloads automatically. All images are processed client-side — nothing is uploaded to any server.</p>',
  '/faq': '<h1 class="prerender-h1">Image Shape, Resize & Compress FAQ</h1><p class="prerender-p">Answers to common questions about image shape masking, resizing, compressing, privacy, formats, and exports. You can jump directly into our free <a href="/editor/">photo shape editor</a>, explore all <a href="/tools/">online image tools</a>, or crop photos into a <a href="/shapes/circle/">circle shape mask</a>. Free, no signup, 100% browser-based.</p>',
  '/about': '<h1 class="prerender-h1">About Us — Privacy-First Free Image Editor</h1><p class="prerender-p">Browser image editor privacy-first design. No uploads, no servers, no tracking. Built by Gobinda Adhikari.</p>',
  '/contact': '<h1 class="prerender-h1">Contact Us — Change Image Shape</h1><p class="prerender-p">Get in touch with the Change Image Shape team. Suggestions, bug reports, or questions — we read every message.</p>',
  '/extension': '<h1 class="prerender-h1">Chrome Extension — Crop Images into Shapes on Any Page</h1><p class="prerender-p">A lightweight Chrome extension that brings the same shape masking engine to every page you visit. Right-click any image, pick "Change Shape of this Image," and the editor opens with your image loaded. Circle, heart, star, hexagon, or 45+ presets. No uploads, no tabs to switch — 100% private, everything runs in your browser.</p>',
  '/privacy': '<h1 class="prerender-h1">Privacy Policy — Change Image Shape</h1><p class="prerender-p">Your data stays yours. Change Image Shape is a local-first application — no uploads, no tracking, no data collection.</p>',
  '/terms': '<h1 class="prerender-h1">Terms of Service — Change Image Shape</h1><p class="prerender-p">Free to use. Yours to keep. Change Image Shape is provided as a free, browser-based tool.</p>',
  '/shapes': '<h1 class="prerender-h1">All Image Shape Masks — Crop Photos into Any Shape Free</h1><p class="prerender-p">Browse all 13 shape masks: circle, heart, star, hexagon, triangle, diamond, square, rounded square, squircle, ellipse, rectangle, vertical ellipse, and vertical rectangle. Free, no signup, 100% private.</p>',
  '/blog': '<h1 class="prerender-h1">Free Image Cropping & Shape Masking Tutorials</h1><p class="prerender-p">Learn how to crop images into shapes, create transparent backgrounds, and master image masking with our free guides and tutorials.</p>',
  // Blog post manual content — full article text for non-JS crawlers
  '/blog/resize-image-online-free': '<h1 class="prerender-h1">How to Resize an Image Online Free — in Pixels or KB</h1><p class="prerender-p">Need to resize an image online for free? Whether you have to hit an exact pixel dimension for a website, shrink a photo to a specific file size in KB, or just make a picture smaller without losing quality, our free image resizer does it in seconds. No sign up, no watermark, and nothing uploaded.</p><p class="prerender-p">The most precise way to resize is by exact pixel width and height. Open the resize tool, drop in your image, then type the Width and Height you need. Keep the lock icon enabled to preserve the aspect ratio so your photo never looks stretched. Common pixel sizes: 1080x1080 for Instagram, 1200x630 for Facebook Open Graph, 1920x1080 for Full HD wallpaper, 800x600 for lightweight web images.</p><p class="prerender-p">To hit an exact file size, resize the dimensions first, then use the compress tool to dial in the target KB. Smaller pixel dimensions plus a lower quality setting bring almost any photo under 100 KB, 50 KB, or even 20 KB. Quality loss usually comes from upscaling or over-compressing. Scale down rather than up, use PNG or WebP for graphics, and avoid repeated JPEG re-saves.</p><p class="prerender-p">Unlike most online resizers, the tool never sends your file to a server. No account to create, no email to hand over. It works offline once the page has loaded, making it safe for personal photos, ID documents, and confidential work images.</p>',
  '/blog/compress-image-to-50kb': '<h1 class="prerender-h1">How to Compress an Image to 50KB, 100KB or 20KB Free</h1><p class="prerender-p">Online forms, job portals, and government websites often cap image uploads at a strict file size like 20 KB, 50 KB, 100 KB, or 200 KB. Our free image compressor lets you hit those targets exactly, with a live size preview so you know the result before you download. It runs entirely in your browser — no uploads, no sign up.</p><p class="prerender-p">Step 1: Open the compressor and drag your JPG, PNG, or WebP onto the canvas. Step 2: Choose a format — JPEG gives the smallest files for photos, WebP compresses even better while keeping transparency, PNG is best for logos and screenshots. Step 3: Drag the quality slider and watch the live compressed size update. Starting points: quality 30-45 for under 20 KB, 50-65 for 50 KB, 65-80 for 100 KB, 80-90 for 200 KB. Step 4: Download once the estimate sits under your limit.</p><p class="prerender-p">To compress without losing quality, resize the dimensions first. A 4000 px photo squeezed to 50 KB looks rough, but the same photo resized to 1000 px wide compresses to 50 KB while staying sharp. Use JPEG for photos, crop out empty space, and combine resize and compress for the best results at any file size.</p>',
  '/blog/image-shape-changer': '<h1 class="prerender-h1">Image Shape Changer — Change a Photo Shape to Circle Free</h1><p class="prerender-p">An image shape changer lets you transform a plain rectangular photo into a circle, heart, star, hexagon, or square — perfect for profile pictures, logos, and social media graphics. Use this photo shape cutter to edit photo shape or convert image to shape in seconds. Our free online shape changer applies the mask instantly with no sign up, no watermark, and nothing uploaded.</p><p class="prerender-p">The most requested change is photo to circle. Open the editor, upload your image, and the Circle mask is selected by default — your photo is clipped into a perfect circle right away. Drag to reposition, scale to zoom, and export as a transparent PNG so the circle floats on any background. Circular crops are the standard for Instagram, LinkedIn, and Twitter avatars.</p><p class="prerender-p">Beyond circles, the shape changer includes 50-plus masks across six categories: Popular (circle, heart, star, hexagon), Basic (square, rounded square, squircle, triangle), Geometric (diamond, pentagon, octagon, trapezoid), and Organic (blobs and random generated shapes). Just pick a shape from the panel and your image reshapes live. Export as PNG for transparency, WebP for the smallest file, or SVG for vector masks.</p>',
  '/blog/crop-image-to-circle': '<h1 class="prerender-h1">How to Crop an Image into a Circle — Free Online Tool</h1><p class="prerender-p">Cropping an image into a perfect circle is one of the most common photo editing tasks. Whether you need a circular profile picture for social media, a round logo for your brand, or circular product photos for your store, our free online editor makes it effortless.</p><p class="prerender-p">Circular images are universally recognized and visually appealing. Social media platforms like Instagram, Twitter, and LinkedIn all use circular profile avatars. Circular logos feel approachable and modern. A circle crop draws the viewer eye to the center of the image.</p><p class="prerender-p">How to crop a photo into a circle: upload your image, select the Circle mask from the Popular category, adjust position and scale, add effects like borders or shadows, and export as PNG for a transparent background. Square images work best for circle crops. For profile pictures, position your face in the center of the circle. Export as PNG to keep the area outside the circle transparent.</p>',
  '/blog/crop-image-to-heart': '<h1 class="prerender-h1">How to Crop an Image into a Heart — Free Online Tool</h1><p class="prerender-p">Heart-shaped images are a timeless way to express love and creativity. Whether you are designing a Valentine\'s Day card, a wedding invitation, or a romantic Instagram post, cropping your photo into a heart adds an instant emotional touch. Our free online editor makes it quick and private — no uploads, no signups.</p><p class="prerender-p">Heart crops work beautifully for engagement announcements, anniversary gifts, Mother\'s Day cards, and lifestyle content. The heart shape naturally draws attention to the subject\'s face and creates a warm, approachable feel that standard rectangles cannot match.</p><p class="prerender-p">How to crop a photo into a heart: open the editor and upload your photo, select Heart in the Popular category, position your subject within the heart, add a pink or red border for a romantic feel, and export as PNG for a transparent background. Close-up portraits work best. Use a white or pink border for a polished presentation.</p>',
  '/blog/crop-image-to-star': '<h1 class="prerender-h1">How to Crop an Image into a Star — Free Online Tool</h1><p class="prerender-p">Star-shaped images make any photo feel celebratory and special. Whether you are designing a birthday post, an award graphic, or a festive holiday card, cropping your photo into a star shape creates instant visual impact. Our free browser-based editor handles it in seconds — completely private.</p><p class="prerender-p">The star shape is inherently attention-grabbing. It signals achievement, celebration, and excellence. Use star crops for employee of the month features, kids achievement posts, holiday content, or any design where you want the subject to feel highlighted and special.</p><p class="prerender-p">How to crop a photo into a star: upload your image to the editor, select Star from the shapes panel, adjust position and scale, add a gold or yellow border to enhance the star aesthetic, and export as PNG for transparent backgrounds. The classic 5-point star applies by default. You can also explore 4, 6, 7, 8, 10, and 12-point star variations.</p>',
  '/blog/crop-image-to-hexagon': '<h1 class="prerender-h1">How to Crop an Image into a Hexagon — Free Online Tool</h1><p class="prerender-p">Hexagon-shaped images bring a modern, geometric edge to your designs. Popular in tech branding, gaming avatars, and contemporary web layouts, the hexagon crop offers a fresh alternative to circles and squares. Our free online tool makes hexagonal cropping instant and private.</p><p class="prerender-p">Hexagons are nature\'s most efficient shape — found in honeycombs and molecular structures. In design, hexagonal images feel modern, structured, and visually interesting. They work exceptionally well for badge avatars, team photo grids, and geometric collage layouts.</p><p class="prerender-p">How to crop a photo into a hexagon: open the Change Image Shape editor and upload your image, select Hexagon in the Popular shapes section, drag to position your subject, add a subtle border to highlight the hexagonal edges, and export as PNG with transparency for overlaying on any background. Square source images give the best fit inside the hexagon mask.</p>',
  '/blog/crop-image-to-triangle': '<h1 class="prerender-h1">How to Crop an Image into a Triangle — Free Online Tool</h1><p class="prerender-p">Triangle-shaped images make bold geometric statements. Whether you are creating pyramid-inspired art, modern logos, or edgy social media content, cropping a photo into a triangle shape delivers a striking visual. Our free browser-based tool makes it quick and private.</p><p class="prerender-p">Triangle crops work well for modern branding, music festival graphics, travel content with mountain themes, and abstract photo art. The triangular shape conveys direction, energy, and stability — making it a powerful design choice.</p><p class="prerender-p">How to crop a photo into a triangle: go to the editor and upload your image, select Triangle in the Popular category, position your subject in the upper-center area where the triangle is widest, add bold borders to emphasize the triangular silhouette, and export as PNG with transparency. Landscape photos work well when the horizon aligns with the triangle base.</p>',
  '/blog/crop-image-to-diamond': '<h1 class="prerender-h1">How to Crop an Image into a Diamond — Free Online Tool</h1><p class="prerender-p">Diamond-shaped images add elegance and sophistication to any design. Whether you are creating a luxury brand profile, an engagement announcement, or elegant social media graphics, cropping a photo into a diamond shape makes it stand out. Our free online editor handles it instantly — no uploads required.</p><p class="prerender-p">The diamond shape naturally draws the eye to the center and creates a sense of premium quality. It is an excellent choice for jewelry brands, luxury product photography, wedding content, and upscale profile pictures where you want to convey refinement.</p><p class="prerender-p">How to crop a photo into a diamond: open the Change Image Shape editor and upload your photo, click Diamond in the shapes panel, center your subject carefully, add a thin gold or silver border to enhance the diamond aesthetic, and export as PNG with transparency so the diamond floats on any background. The diamond is a rotated square. Try Rhombus or Kite variations in the Geometric category.</p>',
  '/blog/geometric-shapes': '<h1 class="prerender-h1">Geometric Shape Designs — 15 Creative Image Cropping Ideas</h1><p class="prerender-p">Circles, hearts, and stars get all the attention — but geometric shapes offer a whole world of creative possibilities that most photo editors overlook. From pentagons to parallelograms, these underused masks can give your designs a distinctive, polished look.</p><p class="prerender-p">Geometric shapes bring structure, balance, and visual interest to compositions. The pentagon works well for badge designs and achievement graphics. The octagon brings authority and attention value — use it for announcement features. The parallelogram creates motion and direction for dynamic layouts and sports graphics. The trapezoid creates perspective and depth for architectural photography. The kite and rhombus offer elegant variations for jewelry branding.</p><p class="prerender-p">Using any of these geometric shapes is just as easy as cropping to a circle. Open the Change Image Shape editor, upload your photo, and select the shape from the Geometric category. All the same controls apply: position, scale, rotation, effects, and export options. Match the shape to the mood — sharp angles for energetic content, more sides for softer looks.</p>',
  '/blog/free-image-shape-editor': '<h1 class="prerender-h1">Best Free Image Shape Editors — A Complete Comparison</h1><p class="prerender-p">Need to crop a photo into a specific shape? Whether it is a circle for a profile picture, a heart for a Valentine\'s card, or a custom shape for branding — here is how the top free tools compare.</p><p class="prerender-p">Change Image Shape offers 50-plus built-in shapes including circle, heart, star, hexagon, triangle, diamond, and organic blobs. It is 100% free with no watermarks, no limits, no signups. Images are processed client-side — they never leave your device. Includes filter presets, effects, borders, shadows, glow, batch export as ZIP, and multiple output formats. Canva offers shape cropping as part of its design platform but requires an account and uploads images to servers. Adobe Express includes shape cropping but the free version has watermarks. Fotor offers basic shape cropping with limited shapes in the free version.</p><p class="prerender-p">For a dedicated shape masking tool, Change Image Shape wins on privacy (no uploads), variety (50-plus shapes), and price (completely free with no hidden tiers). If you need full graphic design with templates, Canva is a better fit. But for pure shape masking with privacy in mind, this tool is unmatched.</p>',
  '/blog/squircle-vs-rounded-square': '<h1 class="prerender-h1">Squircle vs Rounded Square — Key Differences and When to Use Each</h1><p class="prerender-p">If you have designed app icons, profile pictures, or UI elements recently, you have likely come across two similar-looking shapes: the squircle and the rounded square. They look almost identical at a glance, but the difference matters for platform guidelines and visual consistency.</p><p class="prerender-p">A rounded square has straight edges with quarter-circle corners, creating a visible joint between straight and curved sections. A squircle uses continuous curvature across the entire perimeter with no inflection points. iOS uses squircle masks for app icons. Most web frameworks default to rounded squares via CSS border-radius. Use a squircle for the most modern, premium look. Use a rounded square for broad platform compatibility. Both shapes are available in the Change Image Shape editor.</p>',
  '/blog/best-image-shape-changing-tool': '<h1 class="prerender-h1">Why Change Image Shape Is the Best Image Shape Changing Tool</h1><p class="prerender-p">Every week someone writes in asking which image shape changing tool is actually the best. They want to crop a photo into a circle, a heart, or a star without paying, without making an account, and without their picture being sent to a server. Our answer is usually the Change Image Shape editor. This post explains why, and where other tools still win.</p><p class="prerender-p">Shaping an image is a small job, and the wrong tool makes it big. A desktop editor loads slowly, costs money, and buries the shape mask behind layers of menus. Many free web tools upload your photo, offer a handful of shapes, or print a watermark across the result. The editor loads fast, covers the shapes people actually search for, and leaves the original file untouched.</p><p class="prerender-p">The editor ships with 50+ masks across six categories: popular shapes like circle, heart, star, and hexagon; basic shapes like square, rounded square, and squircle; geometric shapes like diamond, pentagon, and octagon; and organic blobs. Every shape is free. Switching between masks is live. Pick a shape, drag the photo, scale it, rotate it, then switch again if it does not feel right. The original is never altered.</p><p class="prerender-p">Most shape changers upload your image to their servers and hand back a link. Change Image Shape does the work in your browser with the Canvas API. Nothing is sent anywhere, and the tool keeps working offline once the page has loaded. Export to PNG for transparency, WebP for small files, JPEG, or SVG for a vector mask, at up to 4000 pixels. Batch export packs multiple images into a single ZIP.</p><p class="prerender-p">The best image shape changing tool is the one that is free, fast, private, and stocked with the shapes people actually use. That is what Change Image Shape was built to be. Drop a photo in and judge it for yourself.</p>',
};

// Dynamically build ROUTE_META from use-case pages
import { USE_CASE_PAGES } from '../src/pages/usecases/data.ts';

// Load static routes from meta.json
const ROUTE_META = JSON.parse(readFileSync('./src/meta.json', 'utf-8'));

// Dynamically add links to /shapes
const shapeLinks = Object.keys(ROUTE_META)
  .filter(p => p.startsWith('/shapes/') && p.split('/').length === 3)
  .map(p => `<li><a href="${p}">${esc(ROUTE_META[p].title.split('—')[0].trim())}</a></li>`)
  .join('');
_PAGE_CONTENT_MANUAL['/shapes'] += `<ul class="prerender-ul">${shapeLinks}</ul>`;

// Dynamically add links to /blog
const blogLinks = Object.keys(ROUTE_META)
  .filter(p => p.startsWith('/blog/') && p.split('/').length === 3)
  .map(p => `<li><a href="${p}">${esc(ROUTE_META[p].title.split('—')[0].trim())}</a></li>`)
  .join('');
_PAGE_CONTENT_MANUAL['/blog'] += `<ul class="prerender-ul">${blogLinks}</ul>`;

// Dynamically add links to /learn
const learnLinks = Object.keys(ROUTE_META)
  .filter(p => p.startsWith('/learn/') && p.split('/').length === 3)
  .map(p => `<li><a href="${p}">${esc(ROUTE_META[p].title.split('—')[0].trim())}</a></li>`)
  .join('');
_PAGE_CONTENT_MANUAL['/learn'] += `<ul class="prerender-ul">${learnLinks}</ul>`;

// Build lookup for use-case pages to generate richer prerender content
const USE_CASE_MAP = {};
for (const p of USE_CASE_PAGES) {
  USE_CASE_MAP[p.slug] = p;
}

function buildPageContent(path, meta) {
  if (!meta) return null;

  // Use-case pages have rich data — generate full prerender content
  if (path.startsWith('/tools/')) {
    const slug = path.replace('/tools/', '');
    const page = USE_CASE_MAP[slug];
    if (page) {
      const parts = [];
      parts.push(`<nav aria-label="Breadcrumb" class="prerender-bc"><a href="/">Home</a> &rsaquo; <a href="/tools">Tools</a> &rsaquo; <span>${esc(page.h1)}</span></nav>`);
      parts.push(`<h1 class="prerender-h1">${esc(page.h1)}</h1>`);
      parts.push(`<p class="prerender-p">${esc(page.intro)}</p>`);
      if (page.sizes && page.sizes.length > 0) {
        const sizeStrs = page.sizes.map(s => `${esc(s.label)}: ${s.width}×${s.height} px`);
        parts.push(`<p class="prerender-p">Recommended sizes: ${sizeStrs.join(', ')}.</p>`);
      }
      if (page.steps.length > 0) {
        parts.push('<h2 class="prerender-h2">How To</h2>');
        parts.push('<ul class="prerender-ul">');
        for (const step of page.steps) {
          parts.push(`<li>${esc(step)}</li>`);
        }
        parts.push('</ul>');
      }
      if (page.useCases && page.useCases.length > 0) {
        parts.push('<h2 class="prerender-h2">Common Uses</h2>');
        parts.push('<ul class="prerender-ul">');
        for (const uc of page.useCases.slice(0, 5)) {
          parts.push(`<li>${esc(uc)}</li>`);
        }
        parts.push('</ul>');
      }
      if (page.tips) {
        parts.push(`<p class="prerender-p">${esc(page.tips)}</p>`);
      }
      if (page.faq.length > 0) {
        parts.push('<h2 class="prerender-h2">Frequently Asked Questions</h2>');
        for (const faq of page.faq) {
          parts.push(`<p class="prerender-p"><strong>Q:</strong> ${esc(faq.q)}<br><strong>A:</strong> ${esc(faq.a)}</p>`);
        }
      }
      if (page.related && page.related.length > 0) {
        parts.push('<div class="prerender-related"><h2 class="prerender-h2">Related Shapes &amp; Tools</h2><ul class="prerender-ul">');
        for (const rel of page.related) {
          parts.push(`<li><a href="${rel.url}">${esc(rel.label)}</a></li>`);
        }
        parts.push('</ul></div>');
      }
      return parts.join('');
    }
  }

  const safeDesc = esc(meta.description || meta.desc || '').substring(0, 200);
  return `<h1 class="prerender-h1">${esc(meta.title)}</h1><p class="prerender-p">${safeDesc}</p>`;
}

// Auto-generate PAGE_CONTENT for blog posts and use-case pages from ROUTE_META
const PAGE_CONTENT = {};
for (const [path, meta] of Object.entries(ROUTE_META)) {
  if (_PAGE_CONTENT_MANUAL[path]) {
    PAGE_CONTENT[path] = _PAGE_CONTENT_MANUAL[path];
  } else {
    const auto = buildPageContent(path, meta);
    if (auto) PAGE_CONTENT[path] = auto;
  }
}
// Also keep manual entries not in ROUTE_META (safety net)
for (const [path, html] of Object.entries(_PAGE_CONTENT_MANUAL)) {
  if (!PAGE_CONTENT[path]) PAGE_CONTENT[path] = html;
}


// Inject FAQ HTML into /faq PAGE_CONTENT
const faqCodeTop = readFileSync('./src/pages/Faq.tsx', 'utf-8');
const matchTop = faqCodeTop.match(/const FAQS = (\[[\s\S]+?\]);/);
if (matchTop && PAGE_CONTENT['/faq']) {
  const faqs = eval(matchTop[1]);
  PAGE_CONTENT['/faq'] += '<h2 class="prerender-h2">Frequently Asked Questions</h2><div class="faq-list">';
  for (const faq of faqs) {
    PAGE_CONTENT['/faq'] += `<div class="faq-item"><h3 class="faq-q">${esc(faq.q)}</h3><div class="faq-a">${esc(faq.a)}</div></div>`;
  }
  PAGE_CONTENT['/faq'] += '</div>';
  PAGE_CONTENT['/faq'] += '<div class="prerender-related"><h2 class="prerender-h2">Related Tools &amp; Shapes</h2><ul class="prerender-ul"><li><a href="/editor/">Free Image Shape Editor</a></li><li><a href="/tools/">Online Image Tools</a></li><li><a href="/shapes/circle/">Circle Shape Mask</a></li></ul></div>';
}

// Add breadcrumbs and related links for shapes
const SHAPE_RELATIONS = {
  '/shapes/circle': [
    { path: '/shapes/heart', label: 'Heart Shape' },
    { path: '/shapes/square', label: 'Square Shape' },
    { path: '/shapes/squircle', label: 'Squircle Shape' },
    { path: '/tools/make-logo-circle', label: 'Make Logo Circle' },
  ],
  '/shapes/square': [
    { path: '/shapes/rectangle', label: 'Rectangle' },
    { path: '/shapes/rounded-square', label: 'Rounded Square' },
    { path: '/tools/crop-into-square', label: 'Crop Into Square Tool' },
  ],
  '/shapes/heart': [
    { path: '/shapes/star', label: 'Star Shape' },
    { path: '/shapes/circle', label: 'Circle Shape' },
    { path: '/tools/crop-image-heart-shape', label: 'Crop Image Heart Shape' },
  ],
  '/shapes/star': [
    { path: '/shapes/heart', label: 'Heart Shape' },
    { path: '/shapes/diamond', label: 'Diamond Shape' },
    { path: '/tools/crop-image-star-shape', label: 'Crop Image Star Shape' },
  ],
  '/shapes/hexagon': [
    { path: '/shapes/triangle', label: 'Triangle Shape' },
    { path: '/shapes/circle', label: 'Circle Shape' },
    { path: '/tools/crop-image-hexagon', label: 'Crop Image Hexagon' },
  ],
  '/shapes/triangle': [
    { path: '/shapes/diamond', label: 'Diamond Shape' },
    { path: '/shapes/hexagon', label: 'Hexagon Shape' },
    { path: '/tools/crop-irregular-shape', label: 'Crop Irregular Shape Tool' },
  ],
  '/shapes/diamond': [
    { path: '/shapes/triangle', label: 'Triangle Shape' },
    { path: '/shapes/star', label: 'Star Shape' },
    { path: '/tools/crop-irregular-shape', label: 'Crop Irregular Shape' },
  ],
  '/shapes/rounded-square': [
    { path: '/shapes/square', label: 'Square Shape' },
    { path: '/shapes/squircle', label: 'Squircle Shape' },
    { path: '/tools/instagram-profile-picture-size', label: 'Instagram Profile Pic Size' },
  ],
  '/shapes/squircle': [
    { path: '/shapes/rounded-square', label: 'Rounded Square' },
    { path: '/shapes/circle', label: 'Circle Shape' },
    { path: '/tools/discord-avatar-size', label: 'Discord Avatar Size' },
  ],
  '/shapes/rectangle': [
    { path: '/shapes/square', label: 'Square Shape' },
    { path: '/shapes/vertical-rectangle', label: 'Vertical Rectangle' },
    { path: '/tools/social-media-profile-picture-sizes', label: 'Social Media Sizes' },
  ],
  '/shapes/vertical-rectangle': [
    { path: '/shapes/rectangle', label: 'Rectangle Shape' },
    { path: '/shapes/vertical-ellipse', label: 'Vertical Ellipse' },
    { path: '/tools/etsy-product-photo-tips', label: 'Etsy Product Photo Tool' },
  ],
  '/shapes/ellipse': [
    { path: '/shapes/circle', label: 'Circle Shape' },
    { path: '/shapes/vertical-ellipse', label: 'Vertical Ellipse' },
    { path: '/tools/photoshop-circle-crop', label: 'Photoshop Circle Crop Alternative' },
  ],
  '/shapes/vertical-ellipse': [
    { path: '/shapes/ellipse', label: 'Ellipse Shape' },
    { path: '/shapes/circle', label: 'Circle Shape' },
    { path: '/tools/crop-photo-into-circle', label: 'Crop Photo Into Circle' },
  ],
};

const SHAPE_FILES = {
  '/shapes/circle': 'Circle.tsx',
  '/shapes/heart': 'Heart.tsx',
  '/shapes/star': 'Star.tsx',
  '/shapes/hexagon': 'Hexagon.tsx',
  '/shapes/triangle': 'Triangle.tsx',
  '/shapes/diamond': 'Diamond.tsx',
  '/shapes/square': 'Square.tsx',
  '/shapes/rounded-square': 'RoundedSquare.tsx',
  '/shapes/squircle': 'Squircle.tsx',
  '/shapes/rectangle': 'Rectangle.tsx',
  '/shapes/ellipse': 'Ellipse.tsx',
  '/shapes/vertical-ellipse': 'VerticalEllipse.tsx',
  '/shapes/vertical-rectangle': 'VerticalRectangle.tsx',
};

function extractShapeContent(tsxContent) {
  const mainMatch = tsxContent.match(/<main>([\s\S]*?)<\/main>/);
  if (!mainMatch) return null;
  let html = mainMatch[1];

  html = html
    .replace(/className="display-lg"/g, 'class="prerender-h1"')
    .replace(/className="text-muted"/g, 'class="prerender-p"')
    .replace(/className="([^"]+)"/g, 'class="$1"')
    .replace(/style=\{\{[^}]*\}\}/g, '')
    .replace(/onClick=\{[^}]*\}/g, '')
    .replace(/\{'\s*\/\s*'\}/g, ' / ')
    .replace(/\{'\s*'\}/g, ' ')
    .replace(/<ArrowRightIcon[^>]*\/>/g, '')
    .replace(/<div class="author-card"[\s\S]*?<\/div>\s*<\/div>/g, '')
    .replace(/<ShapeLinks[^>]*\/>/g, '');

  const faqMatch = tsxContent.match(/const FAQS = (\[[\s\S]*?\]);/);
  if (faqMatch) {
    try {
      const faqs = eval(faqMatch[1]);
      const faqHtml = faqs.map(f =>
        `<div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q" style="font-size:1.15rem;font-weight:600;margin-bottom:0.5rem">${esc(f.q)}</h3><div class="faq-a" style="font-size:0.95rem;color:#555;line-height:1.6">${esc(f.a)}</div></div>`
      ).join('\n');
      html = html.replace(/\{FAQS\.map\([\s\S]*?\)\}/, faqHtml);
    } catch (e) {}
  }

  html = html.replace(/\{[^}]+\}/g, '');
  return html.trim();
}

for (const [path, rels] of Object.entries(SHAPE_RELATIONS)) {
  const file = SHAPE_FILES[path];
  let bodyContent = '';
  if (file) {
    try {
      const tsx = readFileSync(join(import.meta.dirname, '..', 'src', 'pages', 'shapes', file), 'utf8');
      bodyContent = extractShapeContent(tsx) || '';
    } catch (e) {}
  }
  if (!bodyContent && PAGE_CONTENT[path]) {
    bodyContent = PAGE_CONTENT[path];
  }
  const slug = path.replace('/shapes/', '');
  const title = slug.charAt(0).toUpperCase() + slug.slice(1).replace('-', ' ');
  const bcHtml = `<nav aria-label="Breadcrumb" class="prerender-bc"><a href="/">Home</a> &rsaquo; <a href="/shapes">Shapes</a> &rsaquo; <span>${esc(title)}</span></nav>`;
  const relHtml = `<div class="prerender-related"><h2 class="prerender-h2">Related Shapes &amp; Tools</h2><ul class="prerender-ul">${rels.map(r => `<li><a href="${r.path}">${esc(r.label)}</a></li>`).join('')}</ul></div>`;
  
  PAGE_CONTENT[path] = `${bcHtml}${bodyContent}${relHtml}`;
}

// Extract rich editor guide for /editor prerender
try {
  const editorTsx = readFileSync(join(import.meta.dirname, '..', 'src', 'pages', 'Editor.tsx'), 'utf8');
  const guideMatch = editorTsx.match(/<section className="editor-guide-section"[\s\S]*?<\/section>/);
  if (guideMatch) {
    let guideHtml = guideMatch[0]
      .replace(/className="display-lg"/g, 'class="prerender-h1"')
      .replace(/className="text-muted"/g, 'class="prerender-p"')
      .replace(/className="([^"]+)"/g, 'class="$1"')
      .replace(/style=\{\{[^}]*\}\}/g, '')
      .replace(/onClick=\{[^}]*\}/g, '')
      .replace(/\{[^}]+\}/g, '');
    PAGE_CONTENT['/editor'] = `<h1 class="prerender-h1">Free Online Image Shape Editor</h1><p class="prerender-p">Crop, cutout, and mask photos into custom shapes — circle, heart, star, hexagon, squircle, and 50+ vector presets. 100% free, client-side, and private.</p>${guideHtml}<div class="prerender-related"><h2 class="prerender-h2">Related Tools &amp; Shapes</h2><ul class="prerender-ul"><li><a href="/shapes/circle/">Circle Shape Mask</a></li><li><a href="/shapes/heart/">Heart Cutout</a></li><li><a href="/shapes/star/">Star Mask</a></li><li><a href="/tools/compress/">Compress Image</a></li><li><a href="/tools/resize/">Resize Image</a></li><li><a href="/shapes/">All 13 Shape Masks</a></li></ul></div>`;
  }
} catch (e) {}

// Extract full privacy policy for /privacy prerender
try {
  const privacyTsx = readFileSync(join(import.meta.dirname, '..', 'src', 'pages', 'Privacy.tsx'), 'utf8');
  const privMatch = privacyTsx.match(/<main>([\s\S]*?)<\/main>/);
  if (privMatch) {
    let privHtml = privMatch[1]
      .replace(/className="display-lg"/g, 'class="prerender-h1"')
      .replace(/className="text-muted"/g, 'class="prerender-p"')
      .replace(/className="([^"]+)"/g, 'class="$1"')
      .replace(/style=\{\{[^}]*\}\}/g, '')
      .replace(/onClick=\{[^}]*\}/g, '')
      .replace(/\{'\s*\/\s*'\}/g, ' / ')
      .replace(/\{'\s*'\}/g, ' ')
      .replace(/\{[^}]+\}/g, '');
    PAGE_CONTENT['/privacy'] = privHtml;
  }
} catch (e) {}

// Extract full about us content for /about prerender
try {
  const aboutTsx = readFileSync(join(import.meta.dirname, '..', 'src', 'pages', 'About.tsx'), 'utf8');
  const aboutMatch = aboutTsx.match(/<main>([\s\S]*?)<\/main>/);
  if (aboutMatch) {
    let aboutHtml = aboutMatch[1]
      .replace(/className="display-lg"/g, 'class="prerender-h1"')
      .replace(/className="text-muted"/g, 'class="prerender-p"')
      .replace(/className="([^"]+)"/g, 'class="$1"')
      .replace(/style=\{\{[^}]*\}\}/g, '')
      .replace(/onClick=\{[^}]*\}/g, '')
      .replace(/<Link to="([^"]+)">/g, '<a href="$1">')
      .replace(/<\/Link>/g, '</a>')
      .replace(/\{[^}]+\}/g, '');
    PAGE_CONTENT['/about'] = aboutHtml;
  }
} catch (e) {}

// Extract full terms for /terms prerender
try {
  const termsTsx = readFileSync(join(import.meta.dirname, '..', 'src', 'pages', 'Terms.tsx'), 'utf8');
  const termsMatch = termsTsx.match(/<main>([\s\S]*?)<\/main>/);
  if (termsMatch) {
    let termsHtml = termsMatch[1]
      .replace(/className="display-lg"/g, 'class="prerender-h1"')
      .replace(/className="text-muted"/g, 'class="prerender-p"')
      .replace(/className="([^"]+)"/g, 'class="$1"')
      .replace(/style=\{\{[^}]*\}\}/g, '')
      .replace(/onClick=\{[^}]*\}/g, '')
      .replace(/\{[^}]+\}/g, '');
    PAGE_CONTENT['/terms'] = termsHtml;
  }
} catch (e) {}

// Build rich content for /shapes directory page
try {
  const shapesTsx = readFileSync(join(import.meta.dirname, '..', 'src', 'pages', 'shapes', 'ShapesIndex.tsx'), 'utf8');
  const cardsMatch = shapesTsx.match(/const SHAPE_PAGES = (\[[\s\S]*?\]);/);
  if (cardsMatch) {
    const shapePages = eval(cardsMatch[1]);
    let shapesHtml = `<nav aria-label="Breadcrumb" class="prerender-bc"><a href="/">Home</a> &rsaquo; <span>Shapes</span></nav>`;
    shapesHtml += `<h1 class="prerender-h1">Image Shape Select — Browse All 13 Shape Masks</h1>`;
    shapesHtml += `<p class="prerender-p">Pick the right photo shape for your project — circle, heart, star, hexagon, and more. Select from 13 dedicated shape tools below or open the full editor with 50+ shapes. Every pixel stays in your browser — free, no signup, and 100% private.</p>`;
    shapesHtml += `<div class="prerender-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px;margin:30px 0">`;
    for (const s of shapePages) {
      shapesHtml += `<div class="prerender-card" style="padding:20px;border:1px solid #e2e8f0;border-radius:12px">`;
      shapesHtml += `<h3 style="margin:0 0 8px 0;font-size:1.2rem"><a href="${s.path}">${esc(s.label)} Cropper</a></h3>`;
      shapesHtml += `<p style="margin:0 0 8px 0;color:#475569;font-size:0.95rem">${esc(s.desc)}</p>`;
      shapesHtml += `<p style="margin:0;color:#64748b;font-size:0.85rem"><strong>Common uses:</strong> ${esc(s.useCase)}</p>`;
      shapesHtml += `</div>`;
    }
    shapesHtml += `</div>`;
    shapesHtml += `<div style="padding:24px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;margin:30px 0;text-align:center">`;
    shapesHtml += `<h2 class="prerender-h2" style="margin-top:0">Need a Different Shape?</h2>`;
    shapesHtml += `<p class="prerender-p">The full editor includes 50+ shapes including polygons, organic blobs, stars, symbols, and a random shape generator. Everything is processed client-side with zero data uploads.</p>`;
    shapesHtml += `<p><a href="/editor/" class="btn btn-primary" style="display:inline-block;padding:10px 20px;background:#2563eb;color:#fff;border-radius:8px;text-decoration:none;font-weight:600">Open Full Shape Editor</a></p>`;
    shapesHtml += `</div>`;
    shapesHtml += `<h2 class="prerender-h2">Frequently Asked Questions About Shape Masking</h2>`;
    shapesHtml += `<div class="faq-list">`;
    shapesHtml += `<div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q" style="font-size:1.15rem;font-weight:600;margin-bottom:0.5rem">Which shapes can I crop images into?</h3><div class="faq-a" style="font-size:0.95rem;color:#555;line-height:1.6">Circle, heart, star, hexagon, triangle, diamond, square, rounded square, squircle, rectangle, vertical rectangle, ellipse, and vertical ellipse are available as dedicated tools. The full editor has 50+ additional shapes including pentagons, octagons, blobs, shields, and more.</div></div>`;
    shapesHtml += `<div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q" style="font-size:1.15rem;font-weight:600;margin-bottom:0.5rem">Are all the shape croppers free?</h3><div class="faq-a" style="font-size:0.95rem;color:#555;line-height:1.6">Yes — all shape tools are completely free with no watermarks, no signup, and no usage limits. All processing happens in your browser.</div></div>`;
    shapesHtml += `<div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q" style="font-size:1.15rem;font-weight:600;margin-bottom:0.5rem">Which shape is best for a profile picture?</h3><div class="faq-a" style="font-size:0.95rem;color:#555;line-height:1.6">Circle is the standard for most platforms (Instagram, Twitter, LinkedIn, Discord). Rounded square and squircle are ideal for iOS app icons and modern UI profiles.</div></div>`;
    shapesHtml += `<div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q" style="font-size:1.15rem;font-weight:600;margin-bottom:0.5rem">Can I export with a transparent background?</h3><div class="faq-a" style="font-size:0.95rem;color:#555;line-height:1.6">Yes — select Transparent background in the editor and export as PNG or WebP. The area outside the shape will be fully transparent.</div></div>`;
    shapesHtml += `</div>`;
    shapesHtml += `<div class="prerender-related"><h2 class="prerender-h2">Related Tools &amp; Features</h2><ul class="prerender-ul"><li><a href="/editor/">Free Online Shape Editor</a></li><li><a href="/tools/compress/">Compress Image Online</a></li><li><a href="/tools/resize/">Resize Image Online</a></li><li><a href="/learn/">Image Masking Tutorials</a></li></ul></div>`;
    PAGE_CONTENT['/shapes'] = shapesHtml;
  }
} catch (e) {}


// Add breadcrumbs and related links for blog posts
const blogSource = readFileSync('./src/pages/blog/data.tsx', 'utf-8');
const blogRegex = /slug:\s*'([^']+)'(?:(?!\bslug:).)*?related:\s*(\[[^\]]+\])/gs;
let bMatch;
const blogRelatedMap = {};
while ((bMatch = blogRegex.exec(blogSource)) !== null) {
  try {
    blogRelatedMap[`/blog/${bMatch[1]}`] = JSON.parse(bMatch[2]);
  } catch (e) {}
}

for (const path of Object.keys(PAGE_CONTENT)) {
  if (path.startsWith('/blog/') && path !== '/blog') {
    const meta = ROUTE_META[path];
    const postTitle = meta ? meta.title.split('—')[0].trim() : 'Post';
    const bcHtml = `<nav aria-label="Breadcrumb" class="prerender-bc"><a href="/">Home</a> &rsaquo; <a href="/blog">Blog</a> &rsaquo; <span>${esc(postTitle)}</span></nav>`;
    let relHtml = '';
    const rels = blogRelatedMap[path];
    if (rels && rels.length > 0) {
      relHtml = `<div class="prerender-related"><h2 class="prerender-h2">Related Shapes &amp; Tools</h2><ul class="prerender-ul">${rels.map(r => `<li><a href="${r.url}">${esc(r.label)}</a></li>`).join('')}</ul></div>`;
    }
    PAGE_CONTENT[path] = `${bcHtml}${PAGE_CONTENT[path]}${relHtml}`;
  }
}

// Add breadcrumbs and related links for learn articles
const learnSource = readFileSync('./src/pages/learn/data.tsx', 'utf-8');
const learnRegex = /slug:\s*'([^']+)'(?:(?!\bslug:).)*?related:\s*(\[[^\]]+\])/gs;
let lMatch;
const learnRelatedMap = {};
while ((lMatch = learnRegex.exec(learnSource)) !== null) {
  try {
    learnRelatedMap[`/learn/${lMatch[1]}`] = JSON.parse(lMatch[2]);
  } catch (e) {}
}

for (const path of Object.keys(PAGE_CONTENT)) {
  if (path.startsWith('/learn/') && path !== '/learn') {
    const meta = ROUTE_META[path];
    const articleTitle = meta ? meta.title.split('—')[0].trim() : 'Tutorial';
    const bcHtml = `<nav aria-label="Breadcrumb" class="prerender-bc"><a href="/">Home</a> &rsaquo; <a href="/learn">Learn</a> &rsaquo; <span>${esc(articleTitle)}</span></nav>`;
    let relHtml = '';
    const rels = learnRelatedMap[path];
    if (rels && rels.length > 0) {
      relHtml = `<div class="prerender-related"><h2 class="prerender-h2">Next Tutorial &amp; Related Tools</h2><ul class="prerender-ul">${rels.map(r => `<li><a href="${r.url}">${esc(r.label)}</a></li>`).join('')}</ul></div>`;
    }
    PAGE_CONTENT[path] = `${bcHtml}${PAGE_CONTENT[path]}${relHtml}`;
  }
}

function parseSitemap() {
  if (!existsSync(SITEMAP)) {
    console.log('  ⚠ sitemap.xml not found, skipping prerender');
    return [];
  }
  const xml = readFileSync(SITEMAP, 'utf-8');
  const urls = [...xml.matchAll(/<loc>https:\/\/[^<]+<\/loc>/g)]
    .map(m => m[0].replace(/<\/?loc>/g, ''))
    .map(url => new URL(url).pathname);
  return urls;
}

function esc(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function generateHtml(baseHtml, pathname) {
  let html = baseHtml;
  const lookup = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const meta = ROUTE_META[lookup];

  if (meta) {
    const safeTitle = esc(meta.title);
    const safeDesc = esc(meta.description || meta.desc || '');
    
    // Update title
    html = html.replace(
      /<title>[^<]*<\/title>/,
      `<title>${safeTitle}</title>`
    );
    // Update meta description
    html = html.replace(
      /<meta name="description" content="[^"]*"/,
      `<meta name="description" content="${safeDesc}"`
    );
    // Update canonical
    html = html.replace(
      /<link rel="canonical" href="[^"]*"/,
      `<link rel="canonical" href="${BASE_URL}${pathname === '/' ? '/' : pathname}"`
    );
    // Update og:url
    html = html.replace(
      /<meta property="og:url" content="[^"]*"/,
      `<meta property="og:url" content="${BASE_URL}${pathname === '/' ? '/' : pathname}"`
    );
    // Update og:title
    html = html.replace(
      /<meta property="og:title" content="[^"]*"/,
      `<meta property="og:title" content="${safeTitle}"`
    );
    // Update og:description
    html = html.replace(
      /<meta property="og:description" content="[^"]*"/,
      `<meta property="og:description" content="${safeDesc}"`
    );
    // Update twitter:title
    html = html.replace(
      /<meta name="twitter:title" content="[^"]*"/,
      `<meta name="twitter:title" content="${safeTitle}"`
    );
    // Update twitter:description
    html = html.replace(
      /<meta name="twitter:description" content="[^"]*"/,
      `<meta name="twitter:description" content="${safeDesc}"`
    );

    // Check for custom og:image for shapes and tools
    let customImage = 'https://changeimageshape.com/og-image.webp?v=3';
    let imageFile = '';
    
    if (pathname.startsWith('/shapes/')) {
      const slug = pathname.replace('/shapes/', '').replace(/\/$/, '');
      if (existsSync(join(DIST, '..', 'public', slug + '.webp'))) {
        imageFile = slug + '.webp';
      }
    } else if (pathname.startsWith('/tools/')) {
      const slug = pathname.replace('/tools/', '').replace(/\/$/, '');
      const toolMap = {
        'make-logo-circle': 'circle.webp',
        'crop-image-heart-shape': 'heart.webp',
        'crop-image-hexagon': 'hexagon.webp',
        'crop-image-star-shape': 'star.webp',
        'crop-image-square-instagram': 'square.webp',
        'crop-photo-into-circle': 'circle.webp',
        'crop-into-square': 'square.webp'
      };
      if (toolMap[slug] && existsSync(join(DIST, '..', 'public', toolMap[slug]))) {
        imageFile = toolMap[slug];
      }
    }
    
    if (imageFile) {
      customImage = 'https://changeimageshape.com/' + imageFile;
      html = html.replace(
        /<meta property="og:image" content="[^"]*"/,
        `<meta property="og:image" content="${customImage}"`
      );
      html = html.replace(
        /<meta name="twitter:image" content="[^"]*"/,
        `<meta name="twitter:image" content="${customImage}"`
      );
    }
  } else {
    // At minimum update canonical and og:url for unknown routes
    html = html.replace(
      /<link rel="canonical" href="[^"]*"/,
      `<link rel="canonical" href="${BASE_URL}${pathname}"`
    );
    html = html.replace(
      /<meta property="og:url" content="[^"]*"/,
      `<meta property="og:url" content="${BASE_URL}${pathname}"`
    );
  }

  // Override robots for noindex routes
  if (pathname === '/legal') {
    html = html.replace(
      /<meta name="robots" content="[^"]*"/,
      '<meta name="robots" content="noindex, follow"'
    );
  }

  // Preload LCP hero image for homepage
  if (pathname === '/') {
    const lcpPreload = '<link rel="preload" as="image" href="/circle-small.webp" imagesrcset="/circle-small.webp 300w, /circle-480w.webp 480w, /circle.webp 1024w" imagesizes="(max-width:560px) 120px, 220px" fetchpriority="high">';
    html = html.replace('</head>', lcpPreload + '</head>');
  }

  // Inject body content for non-JS crawlers
  const bodyHtml = PAGE_CONTENT[lookup];
  if (bodyHtml) {
    // Hide prerendered content once React mounts
    const style = '<style>.prerender-h1,.prerender-p,.prerender-h2,.prerender-ul,.prerender-bc,.prerender-related{display:block}.prerender-bc{font-size:0.95rem;color:#777;margin:0 auto 1.5rem;max-width:800px;text-align:center}.prerender-bc a{color:#4f46e5;text-decoration:none}.prerender-bc a:hover{text-decoration:underline}.prerender-h1{font-size:clamp(1.6rem,4vw,2.4rem);font-weight:700;margin:1rem auto;max-width:800px;text-align:center;line-height:1.3}.prerender-p{font-size:1rem;color:#666;max-width:640px;margin:0 auto 1rem;text-align:center;line-height:1.6}.prerender-h2{font-size:clamp(1.2rem,3vw,1.6rem);font-weight:600;margin:1.5rem auto 0.75rem;max-width:640px;text-align:center;line-height:1.4}.prerender-ul{max-width:600px;margin:0 auto 1.5rem;padding-left:2rem;font-size:0.95rem;color:#555;line-height:1.7}.prerender-related{margin:2rem auto;max-width:640px}</style>';
    html = html.replace('</head>', style + '</head>');
    html = html.replace(
      '<div id="root">',
      `<div id="root"><div class="prerender-body" style="padding:60px 20px">${bodyHtml}</div>`
    );
  }

  // Fix JSON-LD Schema (Task 7)
  html = html.replace(
    /<script type="application\/ld\+json">\s*(\{[\s\S]*?"@type":\s*"(?:WebApplication|SoftwareApplication)"[\s\S]*?\})\s*<\/script>/,
    (match, jsonString) => {
      try {
        const schema = JSON.parse(jsonString);
        schema.url = `${BASE_URL}${pathname === '/' ? '/' : pathname}`;
        
        if (pathname.startsWith('/blog/') && pathname.length > 6) {
          schema['@type'] = 'Article';
          if (meta) schema.headline = meta.title;
          delete schema.applicationCategory;
          delete schema.browserRequirements;
          delete schema.operatingSystem;
          delete schema.offers;
          schema.breadcrumb = {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://changeimageshape.com/' },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://changeimageshape.com/blog' },
              { '@type': 'ListItem', position: 3, name: meta ? meta.title.split('|')[0].trim() : 'Post', item: schema.url },
            ],
          };
        } else if (pathname.startsWith('/tools/') && pathname.length > 7) {
          schema['@type'] = 'SoftwareApplication';
          if (meta) schema.name = meta.title;
          const slug = pathname.replace('/tools/', '').replace(/\/$/, '');
          const page = USE_CASE_MAP[slug];
          schema.breadcrumb = {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://changeimageshape.com/' },
              { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://changeimageshape.com/tools' },
              { '@type': 'ListItem', position: 3, name: page ? page.h1 : (meta ? meta.title : 'Tool'), item: schema.url },
            ],
          };
          
          // Also append FAQ schema if this use-case page has FAQs
          if (page && page.faq && page.faq.length > 0) {
            const faqSchema = {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": page.faq.map(f => ({
                "@type": "Question",
                "name": f.q,
                "acceptedAnswer": { "@type": "Answer", "text": f.a }
              }))
            };
            schema._faqSchemaRaw = `<script type="application/ld+json" id="usecase-faq-schema-${page.slug}">\n${JSON.stringify(faqSchema, null, 2)}\n</script>`;
          }
        } else if (pathname.startsWith('/shapes/') && pathname.length > 8) {
          schema['@type'] = 'SoftwareApplication';
          if (meta) schema.name = meta.title;
          const slug = pathname.replace('/shapes/', '').replace(/\/$/, '');
          const title = slug.charAt(0).toUpperCase() + slug.slice(1).replace('-', ' ');
          schema.breadcrumb = {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://changeimageshape.com/' },
              { '@type': 'ListItem', position: 2, name: 'Shapes', item: 'https://changeimageshape.com/shapes' },
              { '@type': 'ListItem', position: 3, name: title, item: schema.url },
            ],
          };
        } else if (pathname.startsWith('/learn/') && pathname.length > 7) {
          schema['@type'] = 'SoftwareApplication';
          if (meta) schema.name = meta.title;
          const articleTitle = meta ? meta.title.split('—')[0].trim() : 'Tutorial';
          schema.breadcrumb = {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://changeimageshape.com/' },
              { '@type': 'ListItem', position: 2, name: 'Learn', item: 'https://changeimageshape.com/learn' },
              { '@type': 'ListItem', position: 3, name: articleTitle, item: schema.url },
            ],
          };
        } else {
          schema['@type'] = 'SoftwareApplication';
          if (meta) schema.name = meta.title;
        }
        
        let out = `<script type="application/ld+json">\n${JSON.stringify(schema, (k, v) => k === '_faqSchemaRaw' ? undefined : v, 2)}\n</script>`;
        if (schema._faqSchemaRaw) {
          out += '\n' + schema._faqSchemaRaw;
        }
        return out;
      } catch (e) {
        return match;
      }
    }
  );

  // FAQ Page specific schemas
  if (pathname === '/faq' || pathname === '/faq/') {
    const faqCode = readFileSync('./src/pages/Faq.tsx', 'utf-8');
    const match = faqCode.match(/const FAQS = (\[[\s\S]+?\]);/);
    if (match) {
      const faqs = eval(match[1]);
      const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(f => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a }
        }))
      };
      const breadcrumb = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://changeimageshape.com/' },
          { '@type': 'ListItem', position: 2, name: 'FAQ', item: 'https://changeimageshape.com/faq' },
        ],
      };
      const scripts = `
<script type="application/ld+json" id="faq-schema">\n${JSON.stringify(faqSchema, null, 2)}\n</script>
<script type="application/ld+json" id="faq-breadcrumb-schema">\n${JSON.stringify(breadcrumb, null, 2)}\n</script>`;
      html = html.replace('</head>', scripts + '\n</head>');
    }
  }

  return html;
}

function main() {
  console.log('Starting prerender (static meta injection)...\n');

  const indexPath = join(DIST, 'index.html');
  if (!existsSync(indexPath)) {
    console.error('  ✗ dist/index.html not found. Run vite build first.');
    process.exit(1);
  }

  let baseHtml = readFileSync(indexPath, 'utf-8');

  // Inline the compiled CSS to eliminate render-blocking stylesheet request (zero FOUC)
  const assetsDir = join(DIST, 'assets');
  if (existsSync(assetsDir)) {
    const cssFileName = readdirSync(assetsDir).find(f => f.startsWith('index-') && f.endsWith('.css'));
    if (cssFileName) {
      const cssContent = readFileSync(join(assetsDir, cssFileName), 'utf-8');
      const cssRegex = new RegExp(`<link[^>]*rel=["']stylesheet["'][^>]*href=["']/assets/${cssFileName}["'][^>]*>`, 'i');
      if (cssRegex.test(baseHtml)) {
        baseHtml = baseHtml.replace(cssRegex, `<style id="main-css">${cssContent}</style>`);
        console.log(`  ✓ Inlined ${cssFileName} (${(cssContent.length / 1024).toFixed(1)} KB) into prerender HTML\n`);
      } else {
        const genericCssRegex = /<link[^>]*rel=["']stylesheet["'][^>]*href=["']\/assets\/index-[^"']+\.css["'][^>]*>/i;
        if (genericCssRegex.test(baseHtml)) {
          baseHtml = baseHtml.replace(genericCssRegex, `<style id="main-css">${cssContent}</style>`);
          console.log(`  ✓ Inlined ${cssFileName} (${(cssContent.length / 1024).toFixed(1)} KB) into prerender HTML\n`);
        }
      }
    }
  }

  const urls = parseSitemap();

  if (urls.length === 0) {
    console.log('  No URLs to prerender.');
    return;
  }

  console.log(`  Found ${urls.length} URLs in sitemap\n`);

  let count = 0;
  for (const pathname of urls) {
    const html = generateHtml(baseHtml, pathname);

    if (pathname === '/') {
      writeFileSync(indexPath, html);
    } else {
      const dir = join(DIST, pathname);
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, 'index.html'), html);
    }
    count++;
  }

  // Also prerender /legal (noindex, not in sitemap)
  const legalPath = '/legal';
  if (!urls.includes(legalPath)) {
    const legalHtml = generateHtml(baseHtml, legalPath);
    const legalDir = join(DIST, legalPath);
    mkdirSync(legalDir, { recursive: true });
    writeFileSync(join(legalDir, 'index.html'), legalHtml);
    count++;
  }

  console.log(`  ✓ Prerendered ${count} pages with route-specific meta tags`);
  console.log('\nPrerender complete!');
}

main();
