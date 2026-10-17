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
  '/': '<div class="hero-grid"><div><div class="hero-eyebrow"><span class="dot"></span><span>100% Client-Side &amp; Private</span></div><h1 class="prerender-h1">Change Image Shape Online Free: Crop Into <span class="accent">Circles, Hearts &amp; More</span></h1><p class="prerender-p">Crop your photo into a circle, heart, star, squircle, hexagon, or custom mask using this browser-based image shape cutter. Use this free photo shape editor and image shaper to change the shape of a picture in seconds with zero uploads and zero watermarks. All processing stays local on your device.</p><div class="hero-cta"><a href="/editor" class="btn btn-primary">Open Shape Editor</a><a href="/tools" class="btn btn-secondary">Explore All Tools</a></div></div><div class="hero-visual-bento"><div class="bento-top-section"><a href="/shapes/circle" class="bento-card-main" aria-label="Circle shape cutout"><img src="/circle-small.webp" srcset="/circle-small.webp 300w, /circle-480w.webp 480w, /circle.webp 1024w" sizes="(max-width:560px) 120px, 220px" width="220" height="220" alt="Crop photo into circle shape - free online tool" fetchpriority="high" style="width:85%;height:85%;object-fit:contain" /></a><div class="bento-right-col"><a href="/shapes/rounded-square" class="bento-card-sm" aria-label="Rounded square shape cutout"><img src="/rounded-square-small.webp" srcset="/rounded-square-small.webp 300w, /rounded-square-480w.webp 480w, /rounded-square.webp 1024w" sizes="(max-width:560px) 90px, 140px" width="140" height="140" alt="Crop photo into rounded square shape - free online tool" style="width:85%;height:85%;object-fit:contain" /></a><a href="/shapes/squircle" class="bento-card-sm" aria-label="Squircle shape cutout"><img src="/squircle-small.webp" srcset="/squircle-small.webp 300w, /squircle-480w.webp 480w, /squircle.webp 1024w" sizes="(max-width:560px) 90px, 140px" width="140" height="140" alt="Crop photo into squircle shape - free online tool" style="width:85%;height:85%;object-fit:contain" /></a></div></div><div class="bento-bottom-row"><a href="/shapes/triangle" class="bento-card-mini" aria-label="Triangle shape cutout"><img src="/triangle-small.webp" srcset="/triangle-small.webp 300w, /triangle-480w.webp 480w, /triangle.webp 1024w" sizes="(max-width:560px) 60px, 90px" width="90" height="90" alt="Crop photo into triangle shape - free online tool" style="width:85%;height:85%;object-fit:contain" /></a><a href="/shapes/star" class="bento-card-mini" aria-label="Star shape cutout"><img src="/star-small.webp" srcset="/star-small.webp 300w, /star-480w.webp 480w, /star.webp 1024w" sizes="(max-width:560px) 60px, 90px" width="90" height="90" alt="Crop photo into star shape - free online tool" style="width:85%;height:85%;object-fit:contain" /></a><a href="/shapes/hexagon" class="bento-card-mini" aria-label="Hexagon shape cutout"><img src="/hexagon-small.webp" srcset="/hexagon-small.webp 300w, /hexagon-480w.webp 480w, /hexagon.webp 1024w" sizes="(max-width:560px) 60px, 90px" width="90" height="90" alt="Crop photo into hexagon shape - free online tool" style="width:85%;height:85%;object-fit:contain" /></a></div></div></div><section class="prerender-features" style="margin:40px 0"><h2 class="prerender-h2">Why Choose Change Image Shape?</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;margin:20px 0"><div style="padding:16px;border:1px solid #e2e8f0;border-radius:8px"><h3>50+ Built-in Shapes</h3><p class="prerender-p">Circle, polygon, star, organic blobs, and symbol shape masks for professional photo editing and branding.</p></div><div style="padding:16px;border:1px solid #e2e8f0;border-radius:8px"><h3>100% Client-Side Privacy</h3><p class="prerender-p">Every pixel is processed directly in your browser using the HTML5 Canvas API and WebAssembly. Nothing is ever uploaded to a server.</p></div><div style="padding:16px;border:1px solid #e2e8f0;border-radius:8px"><h3>Real-Time Live Canvas</h3><p class="prerender-p">Pan, zoom, scale, rotate, and tweak effects. See each change in real-time at 60 fps on a high-DPI canvas.</p></div><div style="padding:16px;border:1px solid #e2e8f0;border-radius:8px"><h3>Multi-Image Workflow</h3><p class="prerender-p">Load up to 5 photos simultaneously. Each image slot maintains its own custom shapes, adjustments, and effects independently.</p></div><div style="padding:16px;border:1px solid #e2e8f0;border-radius:8px"><h3>Effects &amp; Backgrounds</h3><p class="prerender-p">Add custom borders, neon glows, drop shadows, gradient backdrops, or transparent PNG backgrounds for seamless sticker cuts.</p></div><div style="padding:16px;border:1px solid #e2e8f0;border-radius:8px"><h3>Export Anywhere</h3><p class="prerender-p">Download as PNG, WebP, JPEG, or SVG up to 4000 px resolution. Export individually or bundle all assets into a ZIP archive.</p></div></div></section><section class="prerender-howto" style="margin:40px 0"><h2 class="prerender-h2">How to Crop a Picture into a Circle or Shape Online Free</h2><p class="prerender-p">Turn any photo into a custom shape cropped graphic in three simple steps without installing software or creating an account:</p><ol class="prerender-ol" style="padding-left:24px;line-height:1.8"><li><strong>Upload Your Photo:</strong> Click "Open Shape Editor" and drop your JPG, PNG, or WebP photo onto the canvas. You can load up to 5 images simultaneously.</li><li><strong>Choose Your Mask:</strong> Select a circle, heart, star, squircle, or choose from 50+ vector presets. Adjust pan, scale, rotation, and apply border or shadow effects.</li><li><strong>Download Your Finished Image:</strong> Export your masked photo as a transparent PNG, WebP, JPEG, or SVG up to 4000 px. Your download starts instantly.</li></ol></section><section class="prerender-platforms" style="margin:40px 0"><h2 class="prerender-h2">Recommended Image Shape Dimensions by Platform</h2><p class="prerender-p">Ensure your shaped graphics render with razor-sharp clarity across major digital channels:</p><ul class="prerender-ul"><li><strong>Instagram:</strong> Profile Picture (320×320 px circle or squircle), Feed Post (1080×1080 px)</li><li><strong>LinkedIn:</strong> Profile Avatar (400×400 px circle), Company Logo (300×300 px squircle)</li><li><strong>Twitter / X:</strong> Profile Picture (400×400 px circle), Header Banner (1500×500 px)</li><li><strong>Discord:</strong> User Avatar (128×128 px circle), Server Icon (512×512 px circle or squircle)</li><li><strong>YouTube:</strong> Channel Icon (800×800 px circle), Video Watermark (150×150 px transparent PNG)</li><li><strong>Etsy &amp; E-Commerce:</strong> Shop Icon (500×500 px), Product Thumbnails (1000×1000 px)</li><li><strong>Cricut &amp; Vinyl Cutting:</strong> Export SVG vector paths or high-res 3000×3000 px transparent PNG</li></ul></section><section class="prerender-faq" style="margin:40px 0"><h2 class="prerender-h2">Frequently Asked Questions</h2><div class="faq-list"><div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q">How can I turn a picture into a circle without downloading software?</h3><div class="faq-a">Our free online tool lets you fit any photo into a circle image mask directly in your browser. Perfect for social media profile pictures (Instagram, LinkedIn, Discord), round logos, or product thumbnails. Upload your photo, select the Circle shape, adjust positioning, and download as a transparent PNG. No software download, account registration, or credit card required.</div></div><div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q">Can I cut out a shape from an image for free?</h3><div class="faq-a">Yes. You can cut out shapes from any image completely free. Supported use cases include creating custom stickers for messaging apps, designing round favicon icons, making Cricut and vinyl cutter files, or framing product photos for e-commerce stores. Choose from 50+ preset shapes including hearts, stars, hexagons, triangles, and organic blobs.</div></div><div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q">What formats can I export my shape image to?</h3><div class="faq-a">You can export as transparent PNG (lossless 32-bit alpha transparency), WebP (25-35% smaller file size with full transparency), JPEG (compressed format for web photos), or SVG (scalable vector mask paths). You can also define custom width and height up to 4000 px for ultra-sharp retina displays.</div></div><div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q">Does the shape editor work on mobile devices?</h3><div class="faq-a">Yes, the editor is fully responsive on iOS and Android smartphones and tablets. Upload directly from your camera roll, pinch to zoom, crop a photo into a circle or heart, and save directly to your photos. Works seamlessly across Chrome, Safari, Firefox, and Edge.</div></div><div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q">Is my personal data and photo safe?</h3><div class="faq-a">Your photos never leave your device. All image manipulation and compression algorithms execute in-browser using HTML5 Canvas APIs and WebAssembly. We operate zero file upload servers, store zero copies, and collect zero biometric or image data. Your privacy is protected by architectural design.</div></div><div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q">Can I use the exported images commercially?</h3><div class="faq-a">Yes. You own 100% of your source images and all exported results. You may freely use them for commercial branding, advertising campaigns, e-commerce listings, YouTube channels, client deliverables, and print publications with zero royalty fees, watermarks, or attribution requirements.</div></div></div></section><div class="prerender-related"><h2 class="prerender-h2">Explore Tools &amp; Shapes</h2><nav aria-label="Sections"><ul class="prerender-ul"><li><a href="/shapes/">All Shape Masks</a></li><li><a href="/tools/">Online Image Tools</a></li><li><a href="/blog/">Guides &amp; Articles</a></li><li><a href="/learn/">Tutorials &amp; Guides</a></li><li><a href="/editor/">Free Image Shape Editor</a></li><li><a href="/faq/">Frequently Asked Questions</a></li><li><a href="/tools/compress">Compress Image Online Free</a></li><li><a href="/tools/make-logo-circle/">Make Logo Circle Tool</a></li><li><a href="/shapes/heart/">Make Photo Heart Shaped</a></li></ul></nav></div>',
  '/shapes/square': '<h1 class="prerender-h1">Crop Image to Square — Free Square Photo Cropper &amp; Crop into Square Tool</h1><p class="prerender-p">Crop images to square format online free. Perfect for Amazon and Etsy product listings, Instagram feed posts, and Spotify album covers with exact pixel dimensions and client-side privacy.</p><h2 class="prerender-h2">Why the 1:1 Square Is the Universal Metric of Commerce</h2><p class="prerender-p">The 1:1 aspect ratio provides unbiased geometric symmetry, ensuring products and headshots tile uniformly across mobile apps and desktop catalog grids without auto-cropping.</p><h2 class="prerender-h2">E-Commerce Sizing &amp; Composition Rules</h2><p class="prerender-p">Maintain 75-85% product fill ratio with uniform white borders. Export at 1600×1600 px for Amazon zoom and 1080×1080 px for Instagram feeds in high-quality JPEG or PNG.</p>',
  '/shapes/star': '<h1 class="prerender-h1">Change Image Shape to Star — Free Star Photo Editor</h1><p class="prerender-p">Crop photos into star shapes and burst badges online free. Ideal for customer review highlights, flash-sale stickers, holiday ornaments, and achievement awards with transparent PNG and SVG export.</p><h2 class="prerender-h2">The Attention-Grabbing Power of Star Framing</h2><p class="prerender-p">Radiating vertices break grid monotony, directing eye attention to 5-star customer testimonials, promotional callouts, and milestone achievements.</p><h2 class="prerender-h2">Composition Rules for Multi-Point Stars</h2><p class="prerender-p">Keep faces and text centered within the central 40% core clear of inner valleys. Export in 32-bit transparent PNG for web overlays or SVG cut files for vinyl crafting.</p>',
  '/shapes/hexagon': '<h1 class="prerender-h1">Change Image Shape to Hexagon — Free Hexagon Cropper</h1><p class="prerender-p">Crop photos into hexagon shapes with this free online tool. Hexagon crops work well for gaming avatars, tech company profile pictures, honeycomb portfolio grids, and geometric branding. Switch between flat-top and pointy-top orientations to match any layout. All processing stays on your device.</p><h2 class="prerender-h2">The Tessellation Advantage of Hexagons</h2><p class="prerender-p">Hexagons tile infinitely with zero interstitial dead space, making them superior to circles for company team walls, gaming badges, and modular portfolio displays.</p><h2 class="prerender-h2">Pointy-Top vs Flat-Top Alignments</h2><p class="prerender-p">Choose flat-top for horizontal landscape stability or pointy-top for dynamic crest-like silhouettes. Export in 32-bit transparent PNG for flush honeycomb grid layouts.</p>',
  '/shapes/triangle': '<h1 class="prerender-h1">Change Image Shape to Triangle — Free Triangle Cropper</h1><p class="prerender-p">Crop photos into triangle shapes with this free online tool. The triangle is the most directional geometric shape — its upward point draws the eye and suggests growth and stability. Use triangle crops for geometric art, logo design, badges, pyramid compositions, and modern branding. All processing stays on your device.</p><h2 class="prerender-h2">The Structural Power of Triangular Framing</h2><p class="prerender-p">Triangles convey ascension, strength, and hierarchy. The wide horizontal base anchors foundational subjects while the apex directs gaze upward.</p><h2 class="prerender-h2">Composition &amp; Transparent Export</h2><p class="prerender-p">Center key subjects within the lower two-thirds of the triangular canvas. Export in 32-bit transparent PNG or SVG vector code with zero server uploads.</p>',
  '/shapes/diamond': '<h1 class="prerender-h1">Change Image Shape to Diamond — Free Diamond Cropper</h1><p class="prerender-p">Crop photos into luxury diamond shapes and rhombic badges with this free client-side tool. Ideal for jewelry branding, hazard signage, athletic crests, and boutique packaging with transparent PNG output.</p><h2 class="prerender-h2">The Visual Psychology of Diamond Framing</h2><p class="prerender-p">A 45-degree diamond mask breaks rigid web grids with dynamic diagonal lines, conveying prestige, rarity, and focused alert. The shape discards 50% of corner canvas area, directing user focus straight to your central focal subject.</p><h2 class="prerender-h2">Recommended Applications &amp; Export Formats</h2><p class="prerender-p">Widely utilized for luxury watch photography, baseball athletic crests, and gaming card designs. Always export as 32-bit transparent PNG or WebP to ensure diagonal vertices float seamlessly on colored surfaces.</p>',
  '/shapes/rounded-square': '<h1 class="prerender-h1">Change Image Shape to Rounded Square — Free Cropper</h1><p class="prerender-p">Crop photos into soft-corner rounded squares online free. Turn images into modern app icons, PWA tiles, and friendly corporate avatars with customizable corner radius and transparent PNG export.</p><h2 class="prerender-h2">The Ergonomics of Soft-Corner Squares</h2><p class="prerender-p">Rounded corners eliminate aggressive 90-degree points while retaining 95% of a square\'s usable area, drawing human eye focus smoothly inward toward central subjects.</p><h2 class="prerender-h2">Platform Dimension Specs &amp; Safe Margins</h2><p class="prerender-p">Export 512×512 px for Google Play and PWA manifests, and 1024×1024 px for App Store assets. Maintain 12% interior margin to keep details clear of curved corners.</p>',
  '/shapes/squircle': '<h1 class="prerender-h1">Change Image Shape to Squircle — Free Squircle Cropper</h1><p class="prerender-p">Crop photos into modern squircle shapes online free. Transform images with continuous superellipse curvature for iOS app icons, sleek fintech branding, and designer avatars with transparent PNG export.</p><h2 class="prerender-h2">The Mathematics of Continuous Curvature</h2><p class="prerender-p">Squircles eliminate the jarring tangent joints of rounded squares using Gabriel Lamé\'s superellipse formula, delivering the organic aesthetic favored by Apple in iOS and macOS.</p><h2 class="prerender-h2">App Store Deliverables &amp; Design System Integration</h2><p class="prerender-p">Export at 1024×1024 px in 32-bit transparent PNG for App Store submissions or SVG vector paths for responsive CSS masking with zero server uploads.</p>',
  '/shapes/circle': '<h1 class="prerender-h1">Crop Image into Circle — Free Circle Crop &amp; Round Photo Editor</h1><p class="prerender-p">Transform photos into circular images, round avatars, and circular brand logos in your browser. Perfect for Instagram, LinkedIn, Discord, and YouTube profile photos with transparent PNG backgrounds and zero server uploads.</p><h2 class="prerender-h2">Why Circular Crops Dominate Digital Identity</h2><p class="prerender-p">The circle is the universal standard for social avatars and digital UI because radial symmetry naturally focuses human vision toward central facial features while eliminating distracting corner backgrounds. Unlike square or polygonal crops, circular portraits integrate smoothly into mobile feeds without harsh angular intersections.</p><h2 class="prerender-h2">Optimal Dimension Specs by Platform</h2><p class="prerender-p">Export at 400×400 px for LinkedIn and X/Twitter avatars, 320×320 px for Instagram profiles, 512×512 px for high-DPI Discord icons, and 800×800 px for YouTube channel branding. Always export as transparent PNG or WebP to ensure seamless boundary blending on dark and light themes.</p>',
  '/shapes/heart': '<h1 class="prerender-h1">Make Photo Heart Shaped — Free Heart Cutter Photo &amp; Heart Shape Editor</h1><p class="prerender-p">Make photos heart-shaped online free with this private client-side heart cutter tool. Transform wedding photos, Valentine\'s Day gifts, couple portraits, and anniversary memories into romantic heart masks with transparent PNG export.</p><h2 class="prerender-h2">The Emotional Psychology of Heart Framing</h2><p class="prerender-p">Heart masks evoke warmth, romance, and devotion. The twin upper lobes naturally embrace portrait headshots while eliminating distracting corner backgrounds.</p><h2 class="prerender-h2">Composition &amp; Print Sizing Guidelines</h2><p class="prerender-p">Position faces within the widest upper lobe chambers clear of the top cleft. Export at 300 DPI high resolution in 32-bit transparent PNG for greeting cards, invitations, and photo albums.</p>',
  '/shapes/ellipse': '<h1 class="prerender-h1">Crop Image into Ellipse — Free Oval Photo Cropper</h1><p class="prerender-p">Crop landscape photos into elegant horizontal oval and ellipse frames online free. Perfect for dual-person cameo portraits, automotive decals, website hero vignettes, and retro product badges with transparent PNG export.</p><h2 class="prerender-h2">Why Horizontal Ovals Beat Circular Masks</h2><p class="prerender-p">A horizontal ellipse matches natural human panoramic vision, framing side-by-side subjects and wide horizons without the aggressive lateral cropping enforced by circles. It softens boxy rectangular borders into timeless curves.</p><h2 class="prerender-h2">Recommended Formats &amp; Composition Rules</h2><p class="prerender-p">Keep horizons along the horizontal meridian and export in 32-bit transparent PNG or WebP to ensure smooth oval edges float flawlessly across diverse web themes and printed materials.</p>',
  '/shapes/rectangle': '<h1 class="prerender-h1">Crop Image into Rectangle — Free Rectangle Photo Cropper</h1><p class="prerender-p">Crop photos into landscape rectangles online free. Use this rectangle cropper for YouTube thumbnails, social media headers, Open Graph previews, and print layouts with zero server uploads.</p><h2 class="prerender-h2">Why the Landscape Rectangle Remains Essential</h2><p class="prerender-p">Widescreen rectangles match desktop computer screens and camera sensors, giving subjects environmental context and rule-of-thirds composition without cramped framing.</p><h2 class="prerender-h2">Platform Dimensions &amp; Export Guidance</h2><p class="prerender-p">Format 16:9 YouTube video thumbnails at 1280×720 px, Open Graph social share cards at 1200×630 px, and website hero banners in optimized WebP or JPEG formats.</p>',
  '/shapes/vertical-ellipse': '<h1 class="prerender-h1">Crop Image into Vertical Ellipse — Free Tall Oval Cropper</h1><p class="prerender-p">Crop photos into vertical ellipse and tall oval frames with this free client-side tool. Perfect for antique cameo portraits, locket jewelry inserts, ancestral medallions, and artisanal wine labels with 32-bit transparent PNG export.</p><h2 class="prerender-h2">The Anatomical Fit of the Portrait Ellipse</h2><p class="prerender-p">The vertical ellipse naturally mirrors human head, neck, and shoulder contours, capturing full bust portraits without the aggressive lateral cropping of circles.</p><h2 class="prerender-h2">Cameo Jewelry &amp; Archival Print Exports</h2><p class="prerender-p">Center facial axes along the vertical major line. Export at high DPI in transparent PNG or SVG vector code for physical printing and laser engraving.</p>',
  '/shapes/vertical-rectangle': '<h1 class="prerender-h1">Crop Image into Vertical Rectangle — Free Tall Rectangle Cropper</h1><p class="prerender-p">Crop photos into vertical rectangles and mobile portrait formats online free. Calibrate 9:16 Instagram Stories, 2:3 Pinterest pins, and 4:5 fashion feeds with safe zone guides and client-side privacy.</p><h2 class="prerender-h2">Mobile Screen Dominance of Vertical Framing</h2><p class="prerender-p">Vertical rectangles fill 100% of smartphone viewports, capturing user attention and stopping social feed scrolling far more effectively than landscape cards.</p><h2 class="prerender-h2">Safe Zones &amp; WebP Export Optimization</h2><p class="prerender-p">Align focal subjects within the central 60% safe zone clear of platform navigation buttons. Export in lightweight WebP for lightning-fast mobile loading.</p>',
  '/editor': '<h1 class="prerender-h1">Free Online Image Shape Editor</h1><p class="prerender-p">Open the free image shape editor. Crop photos into circles, hearts, stars, hexagons, triangles, diamonds, squares, and 50+ custom SVG shapes. Upload a photo or try the sample image. Drag to reposition, pinch or scroll to scale, and rotate with the slider. Apply filter presets including B&amp;W, Sepia, Vintage, Cool, and Warm. Adjust brightness, contrast, saturation, and blur in real time. Add borders, drop shadows, or glow effects. Choose from transparent, solid, or gradient backgrounds. Export as PNG, WebP, JPEG, or SVG up to 4000×4000 px. Compress with a live file size estimate. Edit up to 5 images at once and batch export as ZIP. No uploads, no signup, 100% private — everything runs in your browser.</p>',
  '/tools/compress': '<nav aria-label="Breadcrumb" class="prerender-bc"><a href="/">Home</a> &rsaquo; <a href="/tools">Tools</a> &rsaquo; <span>Compress Image</span></nav><h1 class="prerender-h1">Compress Image Online Free — High Quality &amp; Exact File Sizes</h1><p class="prerender-p">Compress JPEG, WebP, and PNG photos directly in your web browser with zero server uploads, no watermarks, and complete privacy. Use our real-time quality slider to achieve precise file sizes under 20 KB, 50 KB, 100 KB, or 200 KB for government job portals, passport submissions, university admissions, and web optimization.</p><h2 class="prerender-h2">How In-Browser Compression Works</h2><p class="prerender-p">Unlike traditional file compressors that transmit your personal photos across the web to cloud conversion servers, Change Image Shape executes 100% of the compression process locally inside your browser runtime. Utilizing the HTML5 Canvas API and WebAssembly image encoding pipelines, your raw image data is decoded into bitmap surfaces in device memory, quantized to your exact target compression ratio, and re-encoded in real time. Your personal files never leave your device, ensuring maximum security for sensitive documents, identity proofs, and proprietary graphics.</p><h2 class="prerender-h2">Common Target File Sizes &amp; Recommended Settings</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;margin:20px 0"><div style="padding:16px;border:1px solid #e2e8f0;border-radius:8px"><h3>Under 20 KB (Strict Portals)</h3><p class="prerender-p">Required by government recruitment portals (SSC, UPSC, state exams) for candidate signatures and passport thumbnails. Set quality between 30% and 45%, or scale down pixel dimensions to 300×300 px first using our resize tool.</p></div><div style="padding:16px;border:1px solid #e2e8f0;border-radius:8px"><h3>Under 50 KB (Visa &amp; ID Photos)</h3><p class="prerender-p">The universal benchmark for online visa applications, driving license renewals, and job boards. Set quality between 50% and 65% in JPEG or WebP mode for crystal-clear facial recognition without exceeding upload limits.</p></div><div style="padding:16px;border:1px solid #e2e8f0;border-radius:8px"><h3>Under 100 KB (University Admissions)</h3><p class="prerender-p">Standard requirement for collegiate admissions, scanned certificates, and email attachments. Set quality between 65% and 80% to retain sharp typography and smooth gradients.</p></div><div style="padding:16px;border:1px solid #e2e8f0;border-radius:8px"><h3>Under 200 KB (Web &amp; E-Commerce)</h3><p class="prerender-p">The golden target for Shopify, WooCommerce, and WordPress product catalog imagery. Set quality to 80-85% in WebP format for rapid Core Web Vitals performance and instant page loading.</p></div></div><h2 class="prerender-h2">How to Compress an Image Step-by-Step</h2><ol class="prerender-ol" style="padding-left:24px;line-height:1.8"><li><strong>Upload Your Image:</strong> Drag and drop your JPG, PNG, or WebP photo into the compression tool or click the browse button.</li><li><strong>Select Output Format:</strong> Choose WebP for modern web apps (25–35% smaller), JPEG for government portals, or PNG for lossless transparency.</li><li><strong>Adjust the Quality Slider:</strong> Slide between 1% and 100% while observing the live estimated file size in kilobytes (KB) calculated instantly in memory.</li><li><strong>Download Your Optimized File:</strong> Click the Download button to save your lightweight, high-fidelity image directly to your local downloads folder.</li></ol><h2 class="prerender-h2">Frequently Asked Questions</h2><div class="faq-list"><div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q">Does compressing images compromise personal privacy?</h3><div class="faq-a">No. All compression routines execute entirely within your client browser using local WebAssembly codecs. We operate zero cloud upload servers, collect zero file copies, and store zero metadata. Your photos remain 100% private on your machine.</div></div><div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q">Which format achieves the best compression ratio?</h3><div class="faq-a">WebP provides superior compression efficiency, delivering 25% to 35% smaller file sizes than JPEG at equivalent visual quality while retaining full 32-bit alpha transparency support.</div></div><div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q">Can I compress a transparent PNG without losing transparency?</h3><div class="faq-a">Yes. You can export as compressed WebP or re-encode your PNG. Choosing WebP maintains crystal-clear alpha transparency while drastically reducing the footprint compared to raw 24-bit PNG files.</div></div><div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q">Is there a limit on how many images I can compress?</h3><div class="faq-a">No. There are no daily usage quotas, subscription tiers, or rate limits. You can compress as many photos as you need without watermarks or account signups.</div></div></div><div class="prerender-related"><h2 class="prerender-h2">Related Tools &amp; Resources</h2><ul class="prerender-ul"><li><a href="/tools/resize">Resize Image Online</a></li><li><a href="/editor">Free Image Shape Editor</a></li><li><a href="/blog/compress-image-to-50kb">How to Compress Image to 50KB Guide</a></li><li><a href="/shapes/circle">Circle Photo Cropper</a></li></ul></div>',
  '/tools/resize': '<nav aria-label="Breadcrumb" class="prerender-bc"><a href="/">Home</a> &rsaquo; <a href="/tools">Tools</a> &rsaquo; <span>Resize Image</span></nav><h1 class="prerender-h1">Resize Image Online Free — Exact Dimensions &amp; Aspect Ratio Lock</h1><p class="prerender-p">Resize photos and graphics online to exact pixel dimensions, millimeter specifications, or standardized aspect ratios without uploading your files to remote servers. Maintain pristine visual clarity, prevent image distortion with automatic aspect ratio locking, and export in PNG, WebP, or JPEG format completely free with zero watermarks.</p><h2 class="prerender-h2">Standard Image Dimensions by Platform</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;margin:20px 0"><div style="padding:16px;border:1px solid #e2e8f0;border-radius:8px"><h3>Instagram &amp; Threads</h3><p class="prerender-p">Square Feed Post (1080×1080 px, 1:1), Portrait Post (1080×1350 px, 4:5), Stories &amp; Reels (1080×1920 px, 9:16), Profile Picture (320×320 px).</p></div><div style="padding:16px;border:1px solid #e2e8f0;border-radius:8px"><h3>YouTube &amp; Video</h3><p class="prerender-p">HD Video Thumbnail (1280×720 px, 16:9), Channel Banner (2560×1440 px), Channel Profile Icon (800×800 px, 1:1).</p></div><div style="padding:16px;border:1px solid #e2e8f0;border-radius:8px"><h3>LinkedIn &amp; Professional</h3><p class="prerender-p">Personal Profile Photo (400×400 px, 1:1), Company Page Logo (300×300 px), Company Cover Banner (1128×191 px, 5.9:1).</p></div><div style="padding:16px;border:1px solid #e2e8f0;border-radius:8px"><h3>E-Commerce &amp; Marketplaces</h3><p class="prerender-p">Shopify &amp; Etsy Product Photos (1000×1000 px to 2000×2000 px), Amazon Main Listing (1600×1600 px for smooth zoom inspection).</p></div></div><h2 class="prerender-h2">Bicubic Resampling &amp; Quality Preservation</h2><p class="prerender-p">When scaling digital images down to smaller dimensions, inferior algorithms discard intermediate pixels, causing jagged edges, moiré patterns, and harsh aliasing artifacts. Change Image Shape utilizes high-quality multi-pass bicubic smoothing algorithms natively supported by HTML5 Canvas. This calculates weighted color averages across adjacent pixel clusters, preserving fine hair details, sharp typography, and subtle gradients.</p><p class="prerender-p">For the best possible results, always scale down from high-resolution originals rather than upscaling low-resolution files, and enable the Aspect Ratio Lock to ensure natural geometric proportions are preserved without unwanted stretching.</p><h2 class="prerender-h2">How to Resize Photos Step-by-Step</h2><ol class="prerender-ol" style="padding-left:24px;line-height:1.8"><li><strong>Upload Your Image:</strong> Drop your JPG, PNG, or WebP photo onto the canvas or select it from your local storage.</li><li><strong>Enter Dimensions or Pick a Preset:</strong> Type in your desired Width and Height in pixels, or click one of the quick preset buttons (1:1 Square, 4:3 Standard, 16:9 Widescreen, 9:16 Vertical).</li><li><strong>Toggle Aspect Ratio Lock:</strong> Ensure the link icon is active so modifying width automatically recalibrates height proportionally.</li><li><strong>Choose Output Format &amp; Download:</strong> Export your resized image as PNG for transparent graphics, WebP for web performance, or JPEG for standard photographs.</li></ol><h2 class="prerender-h2">Frequently Asked Questions</h2><div class="faq-list"><div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q">Will resizing distort or stretch my photo?</h3><div class="faq-a">No. With the aspect ratio lock enabled, width and height change in exact mathematical harmony, guaranteeing your image retains its natural proportions without stretching or squishing.</div></div><div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q">Can I resize an image for official 2×2 inch passport photos?</h3><div class="faq-a">Yes. Standard 2×2 inch passport photos printed at 300 DPI translate to 600×600 pixels. Simply enter 600 px for both width and height, verify centering, and export as JPEG.</div></div><div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q">Are my original images uploaded to any remote server?</h3><div class="faq-a">Never. All image decoding, resampling, and file generation execute strictly within your local browser memory. We maintain zero server storage and collect zero image data.</div></div><div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q">Can I combine resizing with image shape masking?</h3><div class="faq-a">Yes. You can open our Shape Editor, apply circular, polygonal, or custom vector masks, and set your desired export dimensions up to 4000×4000 px in the Export panel.</div></div></div><div class="prerender-related"><h2 class="prerender-h2">Related Tools &amp; Resources</h2><ul class="prerender-ul"><li><a href="/tools/compress">Compress Image Online</a></li><li><a href="/editor">Free Image Shape Editor</a></li><li><a href="/blog/resize-image-online-free">Comprehensive Image Resizing Guide</a></li><li><a href="/shapes/square">Square Photo Cropper</a></li></ul></div>',
  '/tools': '<nav aria-label="Breadcrumb" class="prerender-bc"><a href="/">Home</a> &rsaquo; <span>Tools</span></nav><h1 class="prerender-h1">Free Online Image Tools — Compress, Resize &amp; Crop Shapes</h1><p class="prerender-p">Discover our comprehensive suite of free, privacy-first image editing tools designed for creators, designers, e-commerce sellers, and developers. Compress images to precise kilobyte limits, resize photos to exact pixel dimensions, cut photos into 50+ geometric and organic shapes, create round logos, and generate SVG cut files. Every tool operates 100% client-side inside your browser with zero file uploads and zero watermarks.</p><h2 class="prerender-h2">Core Image Utilities</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px;margin:24px 0"><div style="padding:20px;border:1px solid #e2e8f0;border-radius:12px"><h3 style="margin-top:0"><a href="/tools/compress">Compress Image Online</a></h3><p class="prerender-p">Shrink JPEG, WebP, and PNG image file sizes with real-time visual quality previews and live KB calculations. Hit strict government portal limits (20KB, 50KB, 100KB) with zero quality loss.</p><p><a href="/tools/compress" style="font-weight:600">Open Compress Tool &rarr;</a></p></div><div style="padding:20px;border:1px solid #e2e8f0;border-radius:12px"><h3 style="margin-top:0"><a href="/tools/resize">Resize Image Online</a></h3><p class="prerender-p">Scale photos to exact pixel dimensions or standard aspect ratios (1:1, 16:9, 4:5, 9:16). Built-in aspect ratio lock prevents distortion and multi-pass bicubic smoothing preserves clarity.</p><p><a href="/tools/resize" style="font-weight:600">Open Resize Tool &rarr;</a></p></div><div style="padding:20px;border:1px solid #e2e8f0;border-radius:12px"><h3 style="margin-top:0"><a href="/editor">Shape Masking Studio</a></h3><p class="prerender-p">Crop photos into circles, hearts, stars, hexagons, squircles, and 50+ vector presets. Add customizable borders, drop shadows, neon glows, and transparent backgrounds.</p><p><a href="/editor" style="font-weight:600">Open Shape Editor &rarr;</a></p></div></div><h2 class="prerender-h2">Circle &amp; Round Logo Tools</h2><p class="prerender-p">Format brand logos, social avatars, and profile pictures for modern round interfaces across social platforms:</p><ul class="prerender-ul"><li><a href="/tools/make-logo-circle">Make Logo Circle Tool</a> — Transform square company logos into circular graphics with transparent backgrounds.</li><li><a href="/tools/crop-image-circle-profile-picture">Circle Profile Picture Cropper</a> — Frame headshots perfectly for Instagram, Twitter, LinkedIn, and Discord.</li><li><a href="/tools/crop-photo-into-circle">Crop Photo into Circle</a> — Cut any photo into an elegant round frame with border styling.</li><li><a href="/tools/discord-avatar-size">Discord Avatar Size Guide &amp; Cropper</a> — Format 128×128 px and 512×512 px Discord profile graphics.</li><li><a href="/tools/instagram-profile-picture-size">Instagram Profile Picture Tool</a> — Optimize 320×320 px circular avatar cutouts.</li><li><a href="/tools/linkedin-profile-picture-size">LinkedIn Profile Photo Tool</a> — Professional 400×400 px circular corporate headshot framing.</li><li><a href="/tools/social-media-profile-picture-sizes">Social Media Dimensions Directory</a> — Complete cheat sheet for all major social channels.</li></ul><h2 class="prerender-h2">Specialized Shape Workflows &amp; Vector Cutting</h2><p class="prerender-p">Explore dedicated workflows tailored for crafting, e-commerce merchandising, and graphic design:</p><ul class="prerender-ul"><li><a href="/tools/svg-cut-file-cricut">SVG Cut File for Cricut &amp; Silhouette</a> — Export vector clipping paths for vinyl cutters and heat press decals.</li><li><a href="/tools/cut-out-shape-from-image">Cut Out Shape from Image</a> — Extract custom shaped elements for digital collages and sticker packs.</li><li><a href="/tools/crop-into-square">Crop into Square Tool</a> — Convert landscape and portrait photos into 1:1 squares without distortion.</li><li><a href="/tools/crop-irregular-shape">Crop Irregular Shape Tool</a> — Apply organic fluid blob masks and multi-point star silhouettes.</li><li><a href="/tools/remove-background-shape-mask">Remove Background with Shape Mask</a> — Isolate focal subjects using transparent boundary masking.</li><li><a href="/tools/photoshop-circle-crop">Photoshop Circle Crop Alternative</a> — Free, instant in-browser alternative without expensive software licenses.</li><li><a href="/tools/etsy-product-photo-tips">Etsy Product Photo Optimizer</a> — Frame Etsy merchandise for clean, high-converting shop listings.</li><li><a href="/tools/export-image-svg-online">Export Image to SVG Online</a> — Package high-resolution bitmap assets inside scalable vector containers.</li></ul><h2 class="prerender-h2">Frequently Asked Questions</h2><div class="faq-list"><div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q">Are all the tools on this website completely free?</h3><div class="faq-a">Yes. Every single tool, cropper, compressor, and resizer on Change Image Shape is 100% free with no hidden paywalls, no watermark additions, and no user registration required.</div></div><div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q">Do my images ever get saved on your server?</h3><div class="faq-a">Never. We do not operate file upload servers or image databases. All processing is executed locally on your machine using your browser\'s native JavaScript Canvas engine.</div></div><div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q">Can I process multiple images in batch?</h3><div class="faq-a">Yes. Our Shape Editor supports loading up to 5 images simultaneously with independent shapes and adjustments, plus one-click batch export bundled in a ZIP archive.</div></div></div><div class="prerender-related"><h2 class="prerender-h2">Explore Related Sections</h2><ul class="prerender-ul"><li><a href="/shapes">Browse All 13 Shape Masks</a></li><li><a href="/templates">Design Templates Library</a></li><li><a href="/learn">Step-by-Step Masking Tutorials</a></li><li><a href="/blog">Guides &amp; Articles</a></li></ul></div>',
  '/templates': '<nav aria-label="Breadcrumb" class="prerender-bc"><a href="/">Home</a> &rsaquo; <span>Templates</span></nav><h1 class="prerender-h1">Free Image Shape Templates — Social Media, Branding &amp; Print Presets</h1><p class="prerender-p">Explore our collection of 24+ professionally designed image shape templates tailored for social avatars, video thumbnails, corporate branding, sticker making, and digital scrapbooking. Every template comes pre-configured with mathematically harmonized vector masks, curated color palettes, and styled background treatments ready for one-click customization in our client-side editor.</p><h2 class="prerender-h2">Templates by Category &amp; Style</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px;margin:24px 0"><div style="padding:20px;border:1px solid #e2e8f0;border-radius:12px"><h3 style="margin-top:0">Social &amp; Avatars</h3><p class="prerender-p"><strong>Profile Avatar:</strong> Circle mask with high-contrast vibrant orange solid background.<br><strong>Instagram Story:</strong> Rounded square mask paired with a warm sunset gradient.<br><strong>Heart Card:</strong> Romantic heart mask with passion red to sunny gold gradient fill.<br><strong>Star Highlight:</strong> 5-point star cutout with golden amber framing.<br><strong>Speech Quote:</strong> Playful speech bubble mask for quotes and testimonials.</p></div><div style="padding:20px;border:1px solid #e2e8f0;border-radius:12px"><h3 style="margin-top:0">Branding &amp; Identity</h3><p class="prerender-p"><strong>Hexagon Badge:</strong> Emerald green polygon badge for modern tech certifications.<br><strong>Shield Crest:</strong> Royal blue gradient heraldic shield for security and trust badges.<br><strong>Diamond Frame:</strong> Elegant 45-degree rotated diamond frame for luxury goods.<br><strong>Octagon Stamp:</strong> Industrial stop-sign octagon seal for official approvals.<br><strong>Pentagon Award:</strong> Warm amber to orange gradient polygon for trophies and milestones.<br><strong>Ring Frame:</strong> Circular donut cutout framing key focal elements.</p></div><div style="padding:20px;border:1px solid #e2e8f0;border-radius:12px"><h3 style="margin-top:0">Web &amp; UI Components</h3><p class="prerender-p"><strong>Squircle Modern:</strong> iOS-inspired superellipse curve for modern app icons.<br><strong>Pill Banner:</strong> Elongated pill capsule shape with dynamic sunset gradient.<br><strong>Plus Tag:</strong> Cross/plus icon frame for medical, gaming, or status callouts.<br><strong>Arrow Direction:</strong> Wayfinding chevron arrow frame pointing to calls-to-action.</p></div><div style="padding:20px;border:1px solid #e2e8f0;border-radius:12px"><h3 style="margin-top:0">Print, Stickers &amp; Creative</h3><p class="prerender-p"><strong>Cloud Sticker:</strong> Puffy cloud outline with sky blue backdrop for sticker sheets.<br><strong>Blob Wallpaper:</strong> Organic fluid blob mask with energetic emerald gradient.<br><strong>Polaroid Print:</strong> Classic rounded square frame mimicking instant vintage prints.<br><strong>Droplet Card:</strong> Tear droplet silhouette for water, wellness, and beauty branding.<br><strong>Bean Sticker &amp; Leaf Organic:</strong> Botanical and pebble organic cutouts for nature brands.</p></div></div><h2 class="prerender-h2">How to Use &amp; Customize Templates</h2><ol class="prerender-ol" style="padding-left:24px;line-height:1.8"><li><strong>Choose Your Desired Preset:</strong> Select any template that matches your creative vision or platform destination.</li><li><strong>Upload Your Photo:</strong> Drop your JPG, PNG, or WebP photo into the editor. The template mask and background styling apply instantly.</li><li><strong>Fine-Tune Composition:</strong> Pan to center your subject, scale to tighten the framing, and rotate if desired.</li><li><strong>Customize Effects:</strong> Tweak border thickness, adjust drop shadow blur, or switch from solid color to a transparent PNG background.</li><li><strong>Export in High Resolution:</strong> Download as transparent PNG, WebP, JPEG, or SVG up to 4000×4000 px resolution for print and digital use.</li></ol><h2 class="prerender-h2">Frequently Asked Questions</h2><div class="faq-list"><div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q">Are these templates free for commercial use?</h3><div class="faq-a">Yes. All templates and derivative graphics you create are 100% royalty-free for personal, commercial, client, and merchandising projects without watermarks or attribution.</div></div><div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q">Can I edit the colors and background styles of a template?</h3><div class="faq-a">Yes. Once loaded into the editor, every template property—including mask shape, background color, gradient stops, borders, and shadows—remains fully editable.</div></div><div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q">Can I export templates with transparent backgrounds for stickers?</h3><div class="faq-a">Yes. Simply select "Transparent" in the Background panel and export as PNG or WebP. The shape cutout will be surrounded by true 32-bit alpha transparency.</div></div></div><div class="prerender-related"><h2 class="prerender-h2">Related Tools &amp; Tutorials</h2><ul class="prerender-ul"><li><a href="/editor">Open Image Shape Editor</a></li><li><a href="/shapes">Browse All Shape Masks</a></li><li><a href="/learn/styling-effects">Styling with Borders &amp; Effects Tutorial</a></li><li><a href="/learn/background-options">Background Styling Guide</a></li></ul></div>',
  '/learn': '<nav aria-label="Breadcrumb" class="prerender-bc"><a href="/">Home</a> &rsaquo; <span>Learn</span></nav><h1 class="prerender-h1">Image Masking Tutorials &amp; Step-by-Step Learning Center</h1><p class="prerender-p">Welcome to the Change Image Shape Learning Center. Whether you are cropping your very first circular social avatar or preparing a batch of 50 e-commerce product photos, our structured 9-part curriculum walks you through every tool, adjustment slider, and export setting available in our client-side editor. Master precision framing, border effects, drop shadows, gradient backgrounds, and batch exports with zero privacy compromises.</p><h2 class="prerender-h2">Complete 9-Part Image Masking Curriculum</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px;margin:24px 0"><div style="padding:20px;border:1px solid #e2e8f0;border-radius:12px"><h3 style="margin-top:0"><a href="/learn/getting-started">01. Getting Started Tutorial</a></h3><p class="prerender-p">Learn the fundamentals of browser-based photo masking. Uploading images, selecting preset vector shapes, adjusting crop zoom and pan, and downloading crisp PNGs.</p><p style="font-size:0.85rem;color:#64748b">Beginner · 3 min read</p></div><div style="padding:20px;border:1px solid #e2e8f0;border-radius:12px"><h3 style="margin-top:0"><a href="/learn/shape-library">02. Shape Library Guide (50+ Presets)</a></h3><p class="prerender-p">Explore all six shape categories: Popular, Basic, Geometric polygons, Stars &amp; Badges, Symbols, and Organic fluid blobs. Includes custom SVG path clipping instructions.</p><p style="font-size:0.85rem;color:#64748b">Beginner · 4 min read</p></div><div style="padding:20px;border:1px solid #e2e8f0;border-radius:12px"><h3 style="margin-top:0"><a href="/learn/adjustments">03. Image Adjustments: Pan, Zoom &amp; Rotate</a></h3><p class="prerender-p">Master interactive canvas gestures. Drag to pan, scroll or pinch to zoom, and fine-tune angles with the 360-degree rotation slider to achieve flawless composition.</p><p style="font-size:0.85rem;color:#64748b">Beginner · 4 min read</p></div><div style="padding:20px;border:1px solid #e2e8f0;border-radius:12px"><h3 style="margin-top:0"><a href="/learn/styling-effects">04. Styling with Effects: Borders &amp; Shadows</a></h3><p class="prerender-p">Add visual polish to your masked graphics. Customize stroke borders (0–20 px), color pickers, soft drop shadows, and neon glow effects for avatars and digital stickers.</p><p style="font-size:0.85rem;color:#64748b">Beginner · 4 min read</p></div><div style="padding:20px;border:1px solid #e2e8f0;border-radius:12px"><h3 style="margin-top:0"><a href="/learn/background-options">05. Background Options: Solid, Gradient &amp; Alpha</a></h3><p class="prerender-p">Explore background modes: 32-bit transparent alpha for sticker cutouts, solid backdrop colors, linear two-color gradients with angle rotation, and radial spotlight gradients.</p><p style="font-size:0.85rem;color:#64748b">Beginner · 4 min read</p></div><div style="padding:20px;border:1px solid #e2e8f0;border-radius:12px"><h3 style="margin-top:0"><a href="/learn/creative-filters">06. Creative Photo Filter Presets</a></h3><p class="prerender-p">Transform visual mood instantly with one-tap styles: Monochrome Black &amp; White, vintage Sepia, 35mm film grain, modern Cool blues, and cozy Warm sunset glows.</p><p style="font-size:0.85rem;color:#64748b">Beginner · 4 min read</p></div><div style="padding:20px;border:1px solid #e2e8f0;border-radius:12px"><h3 style="margin-top:0"><a href="/learn/multi-image-workflow">07. Multi-Image Workflow (Edit 5 Photos)</a></h3><p class="prerender-p">Edit up to 5 photos concurrently with complete parameter isolation per slot. Switch between images via the interactive filmstrip for cohesive brand avatar sets.</p><p style="font-size:0.85rem;color:#64748b">Intermediate · 4 min read</p></div><div style="padding:20px;border:1px solid #e2e8f0;border-radius:12px"><h3 style="margin-top:0"><a href="/learn/export-quality">08. Export &amp; Quality Control Guide</a></h3><p class="prerender-p">Format comparison: PNG vs WebP vs JPEG vs SVG. Dial in resolution up to 4000×4000 px, 300 DPI print scaling, and real-time kilobyte compression estimation.</p><p style="font-size:0.85rem;color:#64748b">Beginner · 5 min read</p></div><div style="padding:20px;border:1px solid #e2e8f0;border-radius:12px"><h3 style="margin-top:0"><a href="/learn/batch-export-zip">09. Batch Export with ZIP Tutorial</a></h3><p class="prerender-p">Bundle all loaded assets into an organized ZIP archive with one click using client-side JSZip. Synchronize dimensions and format settings across multi-photo batches.</p><p style="font-size:0.85rem;color:#64748b">Intermediate · 4 min read</p></div></div><h2 class="prerender-h2">Learning Paths by Objective</h2><p class="prerender-p"><strong>For Social Media Creators:</strong> Start with Tutorials 01, 03, and 05 to frame avatars, master zoom ratios, and export transparent PNGs ready for Instagram and Discord.<br><strong>For E-Commerce Sellers:</strong> Focus on Tutorials 04, 07, and 09 to establish uniform white borders, process product batches across 5 slots, and download complete catalogs in a single ZIP.<br><strong>For Crafters &amp; Cricut Users:</strong> Read Tutorials 02 and 08 to master SVG vector path export and high-resolution 300 DPI transparent masking.</p><h2 class="prerender-h2">All Step-by-Step Tutorials</h2>',
  '/faq': '<h1 class="prerender-h1">Image Shape, Resize & Compress FAQ</h1><p class="prerender-p">Answers to common questions about image shape masking, resizing, compressing, privacy, formats, and exports. You can jump directly into our free <a href="/editor/">photo shape editor</a>, explore all <a href="/tools/">online image tools</a>, or crop photos into a <a href="/shapes/circle/">circle shape mask</a>. Free, no signup, 100% browser-based.</p>',
  '/about': '<h1 class="prerender-h1">About Us — Privacy-First Free Image Editor</h1><p class="prerender-p">Browser image editor privacy-first design. No uploads, no servers, no tracking. Built by Gobinda Adhikari.</p>',
  '/contact': '<nav aria-label="Breadcrumb" class="prerender-bc"><a href="/">Home</a> &rsaquo; <span>Contact</span></nav><h1 class="prerender-h1">Contact Us — Change Image Shape Support &amp; Inquiries</h1><p class="prerender-p">Have a question, feedback, bug report, or feature suggestion for Change Image Shape? We read and respond to every message from our community of creators, designers, and developers. As an independent developer-maintained tool, your direct feedback directly shapes our roadmap and product improvements.</p><h2 class="prerender-h2">Direct Support &amp; Technical Inquiries</h2><p class="prerender-p">For fastest assistance, you can email our core creator and lead developer directly:</p><ul class="prerender-ul"><li><strong>Developer &amp; Creator:</strong> Gobinda Adhikari</li><li><strong>Primary Email:</strong> <a href="mailto:gobinda3113@gmail.com">gobinda3113@gmail.com</a></li><li><strong>Response SLA:</strong> We typically respond to all technical inquiries, bug reports, and partnership questions within 24–48 business hours.</li><li><strong>Location &amp; Time Zone:</strong> Kathmandu, Nepal (UTC+05:45)</li></ul><h2 class="prerender-h2">What We Can Help You With</h2><ul class="prerender-ul"><li><strong>Bug Reports &amp; Canvas Rendering Issues:</strong> Found an unexpected visual glitch on iOS Safari, Firefox, Android Chrome, or high-refresh-rate desktop displays? Send us your device OS version and browser build so we can replicate and ship an instant hotfix.</li><li><strong>Feature Requests &amp; Shape Presets:</strong> Need a specialized geometric polygon, company badge template, or specific SVG clipping silhouette for your creative workflow? We frequently add community-requested shapes.</li><li><strong>Commercial &amp; Educational Licensing:</strong> Inquiries regarding university computer lab usage, graphic design bootcamps, or batch processing pipelines.</li><li><strong>Privacy &amp; Architecture Inquiries:</strong> Questions regarding our local-first client-side data isolation, zero-log policies, or GDPR/CCPA data verification.</li></ul><h2 class="prerender-h2">Helpful Details to Include When Reporting an Issue</h2><p class="prerender-p">To help us diagnose and resolve technical bugs as swiftly as possible, please consider including the following details in your message:</p><ol class="prerender-ol" style="padding-left:24px;line-height:1.8"><li>Your operating system (Windows 11, macOS Sequoia, iOS 18, Android 15, Ubuntu Linux).</li><li>Your web browser and version number (e.g. Google Chrome 133, Safari 18, Firefox 135).</li><li>The dimensions and file format of the source photo you were attempting to edit (e.g. 4000×3000 JPEG, 12 MB).</li><li>A brief description of what happened versus what you expected to see.</li></ol><h2 class="prerender-h2">Feature Requests &amp; Community Contributions</h2><p class="prerender-p">Are you a designer or developer with ideas for new vector shapes, sticker templates, or workflow shortcuts? We welcome community suggestions for geometric polygons, social platform dimensions, and export formats. Feel free to submit your vector path ideas or usability feedback directly via email, and we will happily review them for inclusion in upcoming releases.</p><h2 class="prerender-h2">Our Privacy Promise</h2><p class="prerender-p">Change Image Shape is architected from day one as a client-side, local-first utility. When you use our shape editor, compress tool, or resize utility, your photos are decoded and manipulated entirely inside your device\'s local RAM. We do not operate remote file ingestion pipelines, cloud databases, or behavioral trackers that inspect your media. Your creative work remains strictly private to you.</p><div class="prerender-related"><h2 class="prerender-h2">Explore Resources</h2><ul class="prerender-ul"><li><a href="/about">About Developer &amp; Mission</a></li><li><a href="/faq">Frequently Asked Questions</a></li><li><a href="/privacy">Privacy Policy</a></li><li><a href="/terms">Terms of Service</a></li><li><a href="/legal">Legal Information Hub</a></li></ul></div>',
  '/legal': '<nav aria-label="Breadcrumb" class="prerender-bc"><a href="/">Home</a> &rsaquo; <span>Legal Hub</span></nav><h1 class="prerender-h1">Legal Information, Privacy &amp; Terms of Service</h1><p class="prerender-p">Change Image Shape is an independent, browser-based photo editing utility designed with transparency, open standards, and user sovereignty at its core. We maintain unambiguous, straightforward legal policies that protect your digital privacy and grant you unrestricted ownership over everything you create.</p><h2 class="prerender-h2">Client-Side Architecture &amp; Data Ownership</h2><p class="prerender-p">Unlike traditional cloud photo editing platforms that upload your sensitive images to remote server clusters for processing, Change Image Shape is a local-first software utility. All image decoding, vector clipping path calculations, pixel resampling, color filtering, and compression encoding take place strictly inside your local browser memory via HTML5 Canvas APIs and client-side WebAssembly codecs.</p><p class="prerender-p">Because your source files never leave your device, we have zero technical capacity to view, inspect, harvest, train AI models on, or monetize your images. What you create remains 100% your private property.</p><h2 class="prerender-h2">Commercial Use &amp; Intellectual Property Rights</h2><p class="prerender-p">All images, masks, and graphic assets exported from Change Image Shape are free for both personal and commercial use without royalty fees, licensing restrictions, or required attribution. You retain complete copyright ownership of your source media and all derivative outputs. You are free to utilize exported graphics across commercial advertising campaigns, client deliverables, physical merchandise, mobile applications, and published books.</p><h2 class="prerender-h2">Open Source Software &amp; Third-Party Credits</h2><p class="prerender-p">Change Image Shape is built on top of robust, battle-tested open-source libraries and web standards, including React 19, Vite 7, TypeScript 5.9, Tailwind CSS 4, JSZip, and Lucide Icons. We express our deep appreciation to the global open-source community whose tools make high-performance client-side web computing possible.</p><h2 class="prerender-h2">Policy Hub &amp; Governance</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;margin:24px 0"><div style="padding:20px;border:1px solid #e2e8f0;border-radius:10px"><h3><a href="/privacy">Privacy Policy</a></h3><p class="prerender-p">Comprehensive documentation of how our client-side runtime operates, cookie preferences, Google Analytics 4 consent frameworks, and third-party advertising disclosures.</p><p><a href="/privacy" style="font-weight:600">Read Privacy Policy &rarr;</a></p></div><div style="padding:20px;border:1px solid #e2e8f0;border-radius:10px"><h3><a href="/terms">Terms of Service</a></h3><p class="prerender-p">Rules governing website access, intellectual property protections, commercial permissions, warranty disclaimers, and user obligations.</p><p><a href="/terms" style="font-weight:600">Read Terms of Service &rarr;</a></p></div></div><h2 class="prerender-h2">Data Security &amp; Compliance Standards</h2><p class="prerender-p">Change Image Shape does not sell, rent, lease, or monetize user data. By executing client-side in the user\'s local web browser, our technical architecture minimizes data collection by design, aligning with European Union General Data Protection Regulation (GDPR), California Consumer Privacy Act (CCPA), and international privacy benchmarks for non-invasive web utilities.</p><h2 class="prerender-h2">Disclaimer of Warranties</h2><p class="prerender-p">The Change Image Shape software is provided on an "as is" and "as available" basis without warranties of any kind, either express or implied. While we strive for absolute browser compatibility and mathematical color precision across all devices, users are advised to verify export dimensions and color profiles prior to initiating large-scale commercial print runs.</p><div class="prerender-related"><h2 class="prerender-h2">Contact Legal &amp; Support</h2><ul class="prerender-ul"><li><a href="/contact">Contact Developer</a></li><li><a href="mailto:gobinda3113@gmail.com">Direct Email: gobinda3113@gmail.com</a></li><li><a href="/about">About Creator</a></li></ul></div>',
  '/extension': '<nav aria-label="Breadcrumb" class="prerender-bc"><a href="/">Home</a> &rsaquo; <span>Chrome Extension</span></nav><h1 class="prerender-h1">Chrome Extension — Crop Images into Shapes on Any Webpage</h1><p class="prerender-p">Transform any photo or graphic you discover across the internet into circles, hearts, stars, hexagons, or custom vector shapes without leaving your active tab. Our official Google Chrome extension integrates the complete Change Image Shape masking engine directly into your desktop browser, enabling seamless right-click cropping on any webpage.</p><div style="margin:24px 0;padding:20px;background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;text-align:center"><h2 class="prerender-h2" style="margin-top:0">Install from the Official Chrome Web Store</h2><p class="prerender-p">Available for Google Chrome, Microsoft Edge, Brave, and all modern Chromium desktop browsers. Free, lightweight, and 100% private.</p><p><a href="https://chromewebstore.google.com/detail/change-image-shape/llmajejimookdejehnebefpgpfjbckmp" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="display:inline-block;padding:12px 28px;background:#2563eb;color:#fff;border-radius:10px;text-decoration:none;font-weight:600">Add to Chrome &mdash; Free</a></p></div><h2 class="prerender-h2">How the Extension Works in 3 Simple Steps</h2><ol class="prerender-ol" style="padding-left:24px;line-height:1.8"><li><strong>Right-Click Any Image:</strong> Browse any website or social media feed. Right-click on any image and select "Change Shape of this Image" from the context menu.</li><li><strong>Customize Inside the Studio:</strong> The editor modal opens immediately with your chosen image pre-loaded on the high-DPI canvas. Select from 50+ vector shapes, pan and zoom to frame your subject, and apply borders, shadows, or color filters.</li><li><strong>Download Instantly:</strong> Save your newly cropped graphic as a transparent PNG, lightweight WebP, or crisp JPEG directly to your computer.</li></ol><h2 class="prerender-h2">Key Features &amp; Capabilities</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;margin:20px 0"><div style="padding:16px;border:1px solid #e2e8f0;border-radius:8px"><h3>Right-Click Context Menu</h3><p class="prerender-p">Instantly capture any web image for editing without saving it to disk first or toggling between browser tabs.</p></div><div style="padding:16px;border:1px solid #e2e8f0;border-radius:8px"><h3>50+ Built-in Vector Masks</h3><p class="prerender-p">Access circles, hearts, stars, polygons, badges, squircle curves, and fluid organic blobs in one click.</p></div><div style="padding:16px;border:1px solid #e2e8f0;border-radius:8px"><h3>100% Local-First Privacy</h3><p class="prerender-p">All image manipulation runs in Chrome\'s sandboxed client runtime. No images are transmitted over the internet.</p></div><div style="padding:16px;border:1px solid #e2e8f0;border-radius:8px"><h3>Works Offline</h3><p class="prerender-p">The extension packages the entire editing engine locally, allowing you to crop and format photos without an internet connection.</p></div></div><h2 class="prerender-h2">Privacy &amp; Permission Transparency</h2><p class="prerender-p">We believe browser extensions should respect user trust. The Change Image Shape extension requires minimal browser permissions solely to capture the image URL you explicitly right-click. It does not monitor your browsing history, read keystrokes, inject advertisements, or collect telemetry data. What you crop remains completely confidential on your machine.</p><h2 class="prerender-h2">Frequently Asked Questions</h2><div class="faq-list"><div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q">Which browsers support the extension?</h3><div class="faq-a">The extension works on Google Chrome (version 88 and later) as well as all Chromium-based browsers including Microsoft Edge, Brave, Vivaldi, and Opera.</div></div><div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q">Is the extension free to use?</h3><div class="faq-a">Yes. The extension is free to download and use. It includes complete access to all 50+ shapes, background customization, and export options.</div></div><div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q">Can I use local photos with the extension?</h3><div class="faq-a">Yes. Clicking the extension icon in your browser toolbar opens the full editor where you can drag and drop photos from your computer just like our web studio.</div></div></div><div class="prerender-related"><h2 class="prerender-h2">Explore Web Tools &amp; Guides</h2><ul class="prerender-ul"><li><a href="/editor">Open Web Shape Editor</a></li><li><a href="/tools">All Image Tools</a></li><li><a href="/privacy">Extension Privacy Policy</a></li><li><a href="/contact">Support &amp; Feedback</a></li></ul></div>',
  '/privacy': '<h1 class="prerender-h1">Privacy Policy — Change Image Shape</h1><p class="prerender-p">Your data stays yours. Change Image Shape is a local-first application — no uploads, no tracking, no data collection.</p>',
  '/terms': '<h1 class="prerender-h1">Terms of Service — Change Image Shape</h1><p class="prerender-p">Free to use. Yours to keep. Change Image Shape is provided as a free, browser-based tool.</p>',
  '/shapes': '<h1 class="prerender-h1">All Image Shape Masks — Crop Photos into Any Shape Free</h1><p class="prerender-p">Browse all 13 shape masks: circle, heart, star, hexagon, triangle, diamond, square, rounded square, squircle, ellipse, rectangle, vertical ellipse, and vertical rectangle. Free, no signup, 100% private.</p>',
  '/blog': '<nav aria-label="Breadcrumb" class="prerender-bc"><a href="/">Home</a> &rsaquo; <span>Blog</span></nav><h1 class="prerender-h1">Free Image Cropping, Shape Masking &amp; Photo Editing Guides</h1><p class="prerender-p">Master the craft of digital photo shaping, vector masking, transparent PNG sticker creation, and web image optimization. Explore in-depth tutorials, dimension cheat-sheets, and technical comparisons written by our engineering and design team. All techniques discussed leverage 100% private, client-side browser processing without cloud uploads or expensive graphic design subscriptions.</p><h2 class="prerender-h2">Featured Articles &amp; Comprehensive Tutorials</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px;margin:24px 0"><div style="padding:20px;border:1px solid #e2e8f0;border-radius:12px"><h3 style="margin-top:0"><a href="/blog/best-image-shape-changing-tool">Best Image Shape Changing Tools Online Free</a></h3><p class="prerender-p">Comprehensive 2026 technical benchmark comparing client-side HTML5 Canvas editors against legacy cloud converters. In-depth analysis of zero-upload privacy, SVG vector precision, and rendering speeds.</p><p style="font-size:0.85rem;color:#64748b">6 min read · Comparison &amp; Architecture</p></div><div style="padding:20px;border:1px solid #e2e8f0;border-radius:12px"><h3 style="margin-top:0"><a href="/blog/image-shape-changer">Image Shape Changer: Cut Photos into Shapes Online</a></h3><p class="prerender-p">Complete guide on non-destructive vector clipping masks versus raster deletion. Learn how to preserve 100% source fidelity while framing photos for modern branding.</p><p style="font-size:0.85rem;color:#64748b">6 min read · Design Principles</p></div><div style="padding:20px;border:1px solid #e2e8f0;border-radius:12px"><h3 style="margin-top:0"><a href="/blog/crop-image-to-circle">Crop Image into Circle Online Free</a></h3><p class="prerender-p">How to crop photos into perfect circles with transparent backgrounds. Covers rule-of-thirds facial alignment, high-DPI retina avatars, and 32-bit alpha transparency.</p><p style="font-size:0.85rem;color:#64748b">5 min read · Avatar Optimization</p></div><div style="padding:20px;border:1px solid #e2e8f0;border-radius:12px"><h3 style="margin-top:0"><a href="/blog/crop-image-to-heart">Make Photo Heart Shaped Online Free</a></h3><p class="prerender-p">Create romantic heart-shaped photo cutouts for anniversary prints, wedding cards, and scrapbooking. Includes 300 DPI print guidelines and custom border styling.</p><p style="font-size:0.85rem;color:#64748b">5 min read · Print &amp; Celebrations</p></div><div style="padding:20px;border:1px solid #e2e8f0;border-radius:12px"><h3 style="margin-top:0"><a href="/blog/squircle-vs-rounded-square">Squircle vs Rounded Square: Key Differences Explained</a></h3><p class="prerender-p">The mathematical geometry behind Apple superellipses (Lamé curves) versus standard CSS border-radius. Why curvature continuity eliminates visual harshness in UI icons.</p><p style="font-size:0.85rem;color:#64748b">5 min read · UI/UX Design</p></div><div style="padding:20px;border:1px solid #e2e8f0;border-radius:12px"><h3 style="margin-top:0"><a href="/blog/compress-image-to-50kb">How to Compress Image to 50KB Online Free</a></h3><p class="prerender-p">Actionable walkthrough for hitting strict 50 KB and 20 KB upload limits on government job applications, visa portals, and academic admissions without pixelation.</p><p style="font-size:0.85rem;color:#64748b">4 min read · Web Performance</p></div></div><h2 class="prerender-h2">Curated Categories &amp; Topics</h2><p class="prerender-p">Our editorial guides span three core disciplines: <strong>Social Media Avatars &amp; Branding</strong> (optimizing dimensions for Instagram, Discord, LinkedIn, and YouTube), <strong>Vector Masking &amp; Silhouette Cutting</strong> (leveraging SVG vector paths for Cricut cutting, vinyl decals, and sticker packs), and <strong>Web Performance Optimization</strong> (compressing and converting PNG, WebP, and JPEG files for sub-second page load times).</p><h2 class="prerender-h2">Frequently Asked Questions About Our Guides</h2><div class="faq-list"><div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q">Are the techniques in these articles free to use?</h3><div class="faq-a">Yes. Every tutorial and guide demonstrates techniques achievable directly within Change Image Shape\'s free client-side editor without requiring paid software or accounts.</div></div><div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q">How often are guides and dimensions updated?</h3><div class="faq-a">Our team regularly audits platform specifications across Instagram, Discord, X, and LinkedIn to ensure all recommended pixel dimensions reflect current platform UI requirements.</div></div></div><h2 class="prerender-h2">All Published Articles &amp; Walkthroughs</h2>',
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
        parts.push('<h2 class="prerender-h2">Step-by-Step Instructions</h2>');
        parts.push('<ol class="prerender-ol" style="padding-left:24px;line-height:1.8">');
        for (const step of page.steps) {
          parts.push(`<li>${esc(step)}</li>`);
        }
        parts.push('</ol>');
      }
      if (page.useCases && page.useCases.length > 0) {
        parts.push('<h2 class="prerender-h2">Common Uses &amp; Applications</h2>');
        parts.push('<ul class="prerender-ul">');
        for (const uc of page.useCases) {
          parts.push(`<li>${esc(uc)}</li>`);
        }
        parts.push('</ul>');
      }
      if (page.tips) {
        parts.push('<h2 class="prerender-h2">Design &amp; Composition Best Practices</h2>');
        parts.push(`<p class="prerender-p">${esc(page.tips)}</p>`);

        parts.push('<h2 class="prerender-h2">Frequently Asked Questions</h2><div class="faq-list">');
        for (const faq of page.faq) {
          parts.push(`<div class="faq-item" style="margin-bottom:1.5rem"><h3 class="faq-q" style="font-size:1.15rem;font-weight:600;margin-bottom:0.5rem">${esc(faq.q)}</h3><div class="faq-a" style="font-size:0.95rem;color:#555;line-height:1.6">${esc(faq.a)}</div></div>`);
        }
        parts.push('</div>');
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
    shapesHtml += `<p class="prerender-p">The full editor includes 50+ vector shapes including geometric polygons, organic blobs, stars, callout symbols, and an algorithmic random shape generator. Everything is processed client-side with zero data uploads, zero watermarks, and instant high-resolution downloads.</p>`;
    shapesHtml += `<p><a href="/editor/" class="btn btn-primary" style="display:inline-block;padding:10px 20px;background:#2563eb;color:#fff;border-radius:8px;text-decoration:none;font-weight:600">Open Full Shape Editor</a></p>`;
    shapesHtml += `</div>`;
    shapesHtml += `<section class="prerender-guide" style="margin:30px 0"><h2 class="prerender-h2">Understanding Vector Clipping Masks vs Raster Cropping</h2><p class="prerender-p">Traditional photo cropping permanently discards outer pixels, forcing you to modify or overwrite the original file. In contrast, vector shape masking uses mathematical path equations (Bézier curves and polygon coordinates) as a stencil over your photo. The source image is non-destructively aligned inside the clipping path, allowing you to pan, zoom, scale, and rotate your image without degrading pixel fidelity.</p><p class="prerender-p">When exported with a transparent background, the outer pixels receive zero alpha values (fully transparent 32-bit alpha channel), making your cutouts ready for seamless placement on websites, presentation slides, physical merchandise, or sticker sheets without awkward white rectangular bounding boxes.</p></section>`;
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


// Dynamically extract full blog posts from src/pages/blog/data.tsx
const blogSource = readFileSync('./src/pages/blog/data.tsx', 'utf-8');
const blogRegex = /slug:\s*'([^']+)'/g;
let bMatch;
const blogSlugs = [];
while ((bMatch = blogRegex.exec(blogSource)) !== null) {
  blogSlugs.push({ slug: bMatch[1], index: bMatch.index });
}

const blogRelatedMap = {};
for (let i = 0; i < blogSlugs.length; i++) {
  const current = blogSlugs[i];
  const next = blogSlugs[i + 1];
  const chunk = next ? blogSource.slice(current.index, next.index) : blogSource.slice(current.index);

  const titleMatch = chunk.match(/title:\s*'((?:\\'|[^'])+)'/);
  const title = titleMatch ? titleMatch[1].replace(/\\'/g, "'") : '';

  const relatedMatch = chunk.match(/related:\s*(\[[^\]]+\])/);
  if (relatedMatch) {
    try {
      blogRelatedMap[`/blog/${current.slug}`] = JSON.parse(relatedMatch[1]);
    } catch (e) {}
  }

  const contentIndex = chunk.indexOf('content: (');
  const start = chunk.indexOf('<>', contentIndex) + 2;
  const end = chunk.indexOf('</>', start);
  if (start > 1 && end !== -1) {
    const raw = chunk.substring(start, end)
      .replace(/<ArrowRightIcon[^>]*\/>/g, '')
      .replace(/className="display-lg"/g, 'class="prerender-h1"')
      .replace(/className="text-muted"/g, 'class="prerender-p"')
      .replace(/className="([^"]+)"/g, 'class="$1"')
      .replace(/style=\{\{[^}]*\}\}/g, '')
      .replace(/onClick=\{[^}]*\}/g, '')
      .replace(/\{' '\}/g, ' ')
      .replace(/\{'\s*\/\s*'\}/g, ' / ')
      .replace(/\{[^}]+\}/g, '')
      .trim();
    PAGE_CONTENT[`/blog/${current.slug}`] = `<h1 class="prerender-h1">${esc(title)}</h1>${raw}`;
  }
}

// Add breadcrumbs and related links for blog posts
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

// Dynamically extract full tutorials from src/pages/learn/data.tsx
const learnSource = readFileSync('./src/pages/learn/data.tsx', 'utf-8');
const lRelRegex = /slug:\s*'([^']+)'(?:(?!\bslug:).)*?related:\s*(\[[^\]]+\])/gs;
let lMatchRel;
const learnRelatedMap = {};
while ((lMatchRel = lRelRegex.exec(learnSource)) !== null) {
  try {
    learnRelatedMap[`/learn/${lMatchRel[1]}`] = JSON.parse(lMatchRel[2]);
  } catch (e) {}
}

const lMatch = learnSource.match(/export const TUTORIALS:\s*Tutorial\[\]\s*=\s*(\[[\s\S]*?\]);\s*export const STEPS_BY_TUTORIAL/);
const stepsMatch = learnSource.match(/export const STEPS_BY_TUTORIAL:\s*Record<[^>]+>\s*=\s*(\{[\s\S]*?\});/);
let stepsByTut = {};
if (stepsMatch) {
  try {
    stepsByTut = eval('(' + stepsMatch[1] + ')');
  } catch (e) {}
}

if (lMatch) {
  try {
    const tutorials = eval(lMatch[1]);
    for (const t of tutorials) {
      const path = `/learn/${t.slug}`;
      let tutHtml = `<h1 class="prerender-h1">${esc(t.title)}</h1><p class="prerender-p">${esc(t.desc)}</p>`;
      for (const step of t.content) {
        tutHtml += `<h2 class="prerender-h2">${esc(step.heading)}</h2><p class="prerender-p">${esc(step.text)}</p>`;
      }
      const steps = stepsByTut[t.num];
      if (steps && steps.length > 0) {
        tutHtml += '<h2 class="prerender-h2">Actionable Step-by-Step Checklist</h2><ol class="prerender-ol" style="padding-left:24px;line-height:1.8">';
        for (const s of steps) {
          tutHtml += `<li><strong>${esc(s.name)}:</strong> ${esc(s.text)}</li>`;
        }
        tutHtml += '</ol>';
      }
      if (t.tip) {
        tutHtml += `<div class="prerender-tip" style="padding:16px;background:#f8fafc;border-left:4px solid #2563eb;margin:20px 0;border-radius:4px"><p class="prerender-p" style="margin:0"><strong>Pro Tip:</strong> ${esc(t.tip)}</p></div>`;
      }
      PAGE_CONTENT[path] = tutHtml;
    }
  } catch (e) {
    console.error('Error evaluating learn tutorials:', e);
  }
}

// Add breadcrumbs and related links for learn articles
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

  // Remove AdSense tag on editor routes so served HTML has it absent
  if (pathname.startsWith('/editor')) {
    html = html.replace(/<script>[\s\S]*?pagead2\.googlesyndication\.com[\s\S]*?<\/script>\s*/, '');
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
