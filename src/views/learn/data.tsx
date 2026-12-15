export interface TutorialStep {
  heading: string;
  text: string;
}

export interface Tutorial {
  slug: string;
  related?: { label: string; url: string; }[];
  num: string;
  title: string;
  shortTitle?: string;
  desc: string;
  time: string;
  level: string;
  content: TutorialStep[];
  tip?: string;
}

export const TUTORIALS: Tutorial[] = [
  {
    slug: 'getting-started',
    related: [
      { "label": "Next: Mastering the Shape Library", "url": "/learn/mastering-shapes/" },
      { "label": "Circle Image Cropper", "url": "/shapes/circle/" },
      { "label": "Image Shape Editor", "url": "/editor/" }
    ],
    num: '01',
    title: 'Getting Started with Image Shape Editor — Free Tutorial',
    shortTitle: 'Getting Started',
    desc: 'Learn how to upload photos, apply custom shape masks, and export clean transparent PNGs in under 60 seconds with our free online image shape editor.',
    time: '4 min read',
    level: 'Beginner',
    content: [
      {
        heading: '1. Uploading Your Source Image',
        text: 'Getting started is instantaneous. Click the Upload button in the editor toolbar or simply drag and drop your photo directly onto the canvas area. Change Image Shape supports all standard raster image formats including JPEG, PNG, WebP, and non-animated GIF files up to 25 MB per file. If you are browsing on a mobile device or tablet, tapping the upload button will also offer direct access to your camera roll or live camera capture. Because the editor operates entirely client-side, your image is loaded directly into your browser memory via the HTML5 FileReader API — not a single byte is uploaded to any remote server or external cloud storage.'
      },
      {
        heading: '2. Selecting from 50+ SVG Shape Masks',
        text: 'Once your photo appears on the canvas, the shape selection panel on the right (or bottom sheet on mobile devices) presents over 50 built-in vector clipping masks. The default shape is a classic Circle, which is the universal standard for social media avatars. You can effortlessly switch between six curated categories: Popular (Circle, Heart, Star, Hexagon), Basic (Square, Rounded Square, Squircle, Triangle), Geometric (Diamond, Octagon, Chevron), Symbols (Shield, Flower, Ribbon), and Organic Blobs. Clicking any shape mask immediately recalculates the canvas clipping path in real time, clipping your photo into the new silhouette without modifying or destructively altering your original image.'
      },
      {
        heading: '3. Framing, Panning, and Zooming',
        text: 'Positioning your subject inside the mask requires no complex crop tools. Click and drag anywhere on the canvas (or use a single-finger touch drag on smartphones) to pan your photo within the boundary of the shape. To zoom in or out, use the Scale slider in the Adjustments panel or use your mouse wheel / pinch gesture directly on the canvas. The canvas zoom is strictly contained to the editing stage, so your browser window never zooms uncomfortably. For portrait photos and profile pictures, aim to center your eyes and facial features within the upper-middle third of the shape mask for optimal visual balance.'
      },
      {
        heading: '4. Styling with Borders, Backgrounds, and Filters',
        text: 'Elevate your shaped cutout by applying visual enhancements. In the Effects section, toggle the Border switch to frame your cutout with a crisp solid stroke — you can adjust the stroke thickness from 1 px to 30 px and select any color using the color picker or hex input. In the Backgrounds panel, choose between Transparent (essential for circular avatars, stickers, and graphic design overlays), Solid Color (ideal for product cards), or modern Two-Color Linear Gradients. You can also explore the Filter presets to apply one-tap styles like Black & White, Sepia, or Warm tones.'
      },
      {
        heading: '5. Exporting High-Resolution Files',
        text: 'When your design looks complete, navigate to the Export tab. You can download your cutout in four versatile formats: PNG for lossless transparency, WebP for compact high-performance web graphics, JPEG for solid-background photos, or SVG for a vector container with an embedded image mask. Choose from quick resolution presets (such as Instagram 1:1 at 1080×1080 px or Full HD at 1920×1080 px) or type custom dimensions up to 4000×4000 px for ultra-crisp print quality. Click Export to immediately save the finished image directly to your device.'
      }
    ],
    tip: 'Try uploading a high-resolution square photo when cropping into circles or squircles. Starting with a square source prevents blank margins and ensures maximum sharpness upon export.',
  },
  {
    slug: 'mastering-shapes',
    related: [
      { "label": "Next: Adjustments & Fine-Tuning Guide", "url": "/learn/adjustments-fine-tuning/" },
      { "label": "Geometric Shape Ideas", "url": "/blog/geometric-shapes/" },
      { "label": "All Shape Masks", "url": "/shapes/" }
    ],
    num: '02',
    title: 'Mastering the Shape Mask Library — 50+ Preset Guide',
    shortTitle: 'Mastering the Shape Library',
    desc: 'Explore 50+ preset shape masks across 6 categories. Find the perfect circle, polygon, symbol, or organic blob cutout for any graphic design project.',
    time: '5 min read',
    level: 'Beginner',
    content: [
      {
        heading: '1. Popular Masks & Profile Avatars',
        text: 'The Popular category houses the most searched shape masks across digital design: Circle, Heart, Star, Hexagon, and Squircle. Circular masks are essential for avatars on Twitter/X, Instagram, LinkedIn, and Discord, drawing the viewer focus directly to the center. Heart masks provide an immediate emotional connection, making them ideal for wedding announcements, Valentine cards, and couple photo albums. Stars convey celebration, awards, and customer testimonials. Hexagons lend a structured, high-tech aesthetic favored in gaming profiles and tech badges.'
      },
      {
        heading: '2. Basic Geometry: Squares, Rectangles & Squircles',
        text: 'The Basic category focuses on foundational design elements. Beyond classic Squares and Rectangles, you will find Rounded Squares and Squircles. While a standard rounded rectangle uses straight edges connected by circular arc corners (standard CSS border-radius), a Squircle utilizes continuous mathematical curvature (based on superellipse formulas). Squircles eliminate harsh tangential transition points, producing the ultra-premium aesthetic seen across Apple iOS app icons and luxury interface design.'
      },
      {
        heading: '3. Geometric Polygons for Modern Branding',
        text: 'For structured, architectural compositions, the Geometric category provides sharp polygonal silhouettes: Pentagon, Heptagon, Octagon, Nonagon, Decagon, and Dodecagon, alongside Diamond, Parallelogram, Trapezoid, Kite, Chevron, and Rhombus. Octagons create authoritative notice badges and warning icons. Diamonds add a jewelry-like luxury tone that elevates fashion and lifestyle photography. Chevrons and Parallelograms introduce visual motion, making them popular in sports branding and action photography.'
      },
      {
        heading: '4. Organic Blobs & Natural Silhouettes',
        text: 'Stepping away from rigid geometry, the Organic category introduces soft, fluid masks such as Clouds, Droplets, Beans, Leaves, and Speech Bubbles. These natural silhouettes soften photography, creating friendly, human-centric layouts for modern websites, health and wellness branding, and lifestyle blogs. Our editor also features an algorithmic Random Blob generator that synthesizes unique, one-of-a-kind organic shapes with smooth cubic Bézier curves at the tap of a button.'
      },
      {
        heading: '5. Custom SVG Vector Masking',
        text: 'If your project requires a custom company logo, icon, or unique silhouette not included in our presets, our editor supports custom SVG path masking. Simply select the Custom SVG option and paste any valid SVG path string (the "d" attribute). The editor automatically normalizes, scales, and centers the vector coordinates to match your canvas boundaries, allowing you to crop photos into state outlines, typography silhouettes, or proprietary brand marks.'
      }
    ],
    tip: 'The Random Blob generator uses a deterministic mathematical seed. If you find an organic shape you love, keep the editor tab open while batch processing to reuse the identical silhouette across photos.',
  },
  {
    slug: 'adjustments-fine-tuning',
    related: [
      { "label": "Next: Adding Borders, Glows & Shadows", "url": "/learn/effects-borders-glows-shadows/" },
      { "label": "Image Shape Editor", "url": "/editor/" },
      { "label": "Heart Shape Mask", "url": "/shapes/heart/" }
    ],
    num: '03',
    title: 'Image Adjustments & Fine-Tuning Guide — Free Editor',
    shortTitle: 'Adjustments & Fine-Tuning',
    desc: 'Master scale, rotation, positioning, brightness, contrast, and saturation controls. Fine-tune your photos inside custom shape masks with ease.',
    time: '5 min read',
    level: 'Beginner',
    content: [
      {
        heading: '1. Precision Scaling (Zoom)',
        text: 'The Scale control allows you to zoom your photo inside the mask boundary from 10% up to 300%. Scaling down is helpful when your source image is larger than the shape and you wish to show the full context or surround it with a solid background fill. Scaling up allows you to zoom in on specific focal details, such as cropping closely around a face for a professional headshot or highlighting a single product on a busy table.'
      },
      {
        heading: '2. 360-Degree Angle Rotation',
        text: 'The Rotation slider adjusts the orientation of your photo from -180° to +180° in smooth 1-degree increments. This is crucial for leveling crooked horizon lines in outdoor landscape photography, straightening tilted portrait selfies, or introducing dynamic diagonal energy into action sports and fashion imagery. The rotation operates around the center of the image, keeping your subject anchored while spinning.'
      },
      {
        heading: '3. Pixel-Accurate Positioning (X & Y Offsets)',
        text: 'While freehand dragging on the canvas is the quickest way to reposition your image, the Position controls in the Adjust panel provide exact horizontal (X) and vertical (Y) coordinate nudging. This proves invaluable when aligning multiple team headshots to ensure everyone eyes sit at the exact same horizontal height across a row of circular masks.'
      },
      {
        heading: '4. Exposure Balancing: Brightness & Contrast',
        text: 'Lighting can make or break a shaped graphic. The Brightness slider lets you brighten underexposed shadows or tone down harsh highlights (from 0% to 200%, with 100% being untouched neutral). The Contrast slider expands or compresses the tonal difference between dark and light pixels. Boosting contrast gives shape cutouts a punchy, vivid finish that stands out on small mobile screens.'
      },
      {
        heading: '5. Color Vibrancy & Saturation',
        text: 'The Saturation slider controls color intensity. Increasing saturation to 130–150% makes outdoor landscapes and vibrant illustrations pop with life. Conversely, dropping saturation down to 0% creates an authentic monochrome grayscale image. Because adjustments stack non-destructively on the GPU, you can tweak sliders in any order and reset to factory defaults with a single click of the Reset button.'
      }
    ],
    tip: 'When framing portraits, ensure the top of the subject head has a small breathing room below the mask boundary. Touching the upper edge creates a cramped appearance.',
  },
  {
    slug: 'effects-borders-glows-shadows',
    related: [
      { "label": "Next: Backgrounds Tutorial", "url": "/learn/backgrounds-solid-gradient-transparent/" },
      { "label": "Crop Image Heart Shape", "url": "/tools/crop-image-heart-shape/" },
      { "label": "Image Shape Editor", "url": "/editor/" }
    ],
    num: '04',
    title: 'Adding Borders, Glows & Shadows to Shaped Images',
    shortTitle: 'Effects: Borders, Glows, Shadows',
    desc: 'Add depth to your cutout photos with layered borders, soft neon glows, and natural drop shadows. Step-by-step tutorial for stylish masked graphics.',
    time: '5 min read',
    level: 'Intermediate',
    content: [
      {
        heading: '1. Outlining with Custom Borders',
        text: 'A clean border defines the silhouette of your shaped image and ensures clear separation from any background surface. Toggling the Border effect adds an outline stroke directly tracing the perimeter of your vector mask. You can fine-tune the border width from a delicate 1 px accent up to a bold 30 px frame. The integrated color picker and hex code input allow you to perfectly match brand colors. A crisp white 3–4 px border is universally popular for circular avatars on dark social media themes.'
      },
      {
        heading: '2. Creating Natural Depth with Drop Shadows',
        text: 'Without shadows, cutouts can look flat. The Drop Shadow effect simulates realistic directional lighting behind your shaped image. You have granular control over the blur radius (0 to 80 px) to transition from sharp cast shadows to soft ambient diffuse shading. The X and Y offset controls determine where the virtual light source originates — a slight positive Y offset (e.g., 6–10 px) simulates natural overhead sunlight, making your avatar gently float above the webpage.'
      },
      {
        heading: '3. Vibrant Neon Glow Effects',
        text: 'Unlike directional drop shadows, the Glow effect renders as a multi-layered omnidirectional radiant halo surrounding the entire shape perimeter. By configuring the glow size and picking saturated accent colors (such as electric blue, hot pink, or radiant emerald), you can create eye-catching cyber aesthetics, gamer profile badges, and festive holiday graphics.'
      },
      {
        heading: '4. Effect Stacking & Combinations',
        text: 'Our rendering engine allows you to stack borders, shadows, and glows simultaneously without clipping or artifacting. For a high-end corporate profile picture, pair a 2 px neutral gray border with a subtle 12 px soft black drop shadow. For festive Valentine or anniversary graphics, combine a heart mask with a delicate rose-gold border and a soft pink glow.'
      },
      {
        heading: '5. Transparency Export Considerations',
        text: 'When exporting shaped images with drop shadows or glow effects, always choose PNG or WebP format with a transparent background. Both formats fully support 8-bit alpha transparency, ensuring the semi-transparent outer pixels of the shadow blend seamlessly onto any colored surface or wallpaper.'
      }
    ],
    tip: 'Keep shadow blur between 10 px and 20 px with low opacity for the most natural, modern look. Heavy dark shadows can feel dated.',
  },
  {
    slug: 'backgrounds-solid-gradient-transparent',
    related: [
      { "label": "Next: Creative Photo Filters", "url": "/learn/creative-filters/" },
      { "label": "SVG Mask Photo", "url": "/tools/svg-mask-photo/" },
      { "label": "Image Shape Editor", "url": "/editor/" }
    ],
    num: '05',
    title: 'Transparent, Solid & Gradient Backgrounds Tutorial',
    shortTitle: 'Backgrounds: Solid, Gradient, Transparent',
    desc: 'Choose the right background for your masked images. Learn how to preserve transparency or design custom solid and gradient backdrops in seconds.',
    time: '4 min read',
    level: 'Intermediate',
    content: [
      {
        heading: '1. Transparent Backgrounds for Overlay Use',
        text: 'The default background setting in Change Image Shape is Transparent (indicated by the subtle checkerboard pattern on the canvas). This preserves the alpha channel around the exterior of your shape mask. When exported as a PNG or WebP, the area outside the shape is completely invisible, allowing your circle, star, or heart cutout to float seamlessly over colored banners, website headers, stickers, and slide presentations. Note that JPEG does not support transparency — exporting as JPEG will automatically fill transparent areas with white.'
      },
      {
        heading: '2. Solid Color Studio Backdrops',
        text: 'Selecting a solid color background fills the area behind your masked image with a uniform tone. This is particularly useful when your source image does not completely fill the shape mask, or when creating consistent badge cards for e-commerce product grids. You can pick colors from preset palettes or input specific brand hex codes to maintain strict brand consistency.'
      },
      {
        heading: '3. Designing Two-Color Linear Gradients',
        text: 'Linear gradients provide visual dynamism and depth. In the Gradient background mode, you can select two contrasting or complementary color stops and rotate the gradient angle from 0° to 360°. A gentle sunset gradient (blending warm orange into soft magenta) provides an elegant backdrop for portrait cutouts, while deep navy to purple blends create modern technological atmospheres.'
      },
      {
        heading: '4. Radial Gradients for Dramatic Spotlights',
        text: 'In addition to linear gradients, radial gradient fills originate from the center of the canvas and radiate outward in concentric circles. Radial gradients act like a photographer spotlight, naturally drawing the viewer gaze toward the subject in the center of the shape while gently darkening toward the edges.'
      },
      {
        heading: '5. Color Harmony and Contrast Guidelines',
        text: 'When choosing background colors, aim for deliberate contrast with your subject. If your photo features a dark subject or clothing, opt for a light or pastel background. If your portrait is bright, a deep charcoal or saturated navy background will make your shape cutout pop with maximum clarity on both desktop monitors and mobile OLED screens.'
      }
    ],
    tip: 'For printable stickers and digital badge overlays, always stick with Transparent background and export as PNG to avoid unintended white bounding boxes.',
  },
  {
    slug: 'creative-filters',
    related: [
      { "label": "Next: Multi-Image Workflow", "url": "/learn/multi-image-workflow/" },
      { "label": "Image Shape Editor", "url": "/editor/" },
      { "label": "Star Shape Mask", "url": "/shapes/star/" }
    ],
    num: '06',
    title: 'Creative Photo Filter Presets — One-Tap Styling Guide',
    shortTitle: 'Creative Filters',
    desc: 'Apply one-tap filter presets including Black & White, Sepia, Vintage, Cool, and Warm to transform your shape-masked photos quickly and effortlessly.',
    time: '4 min read',
    level: 'Beginner',
    content: [
      {
        heading: '1. Accessing Filter Presets',
        text: 'Styling your photo does not require hours of manual color grading or complex curve adjustments. In the Adjustments panel, scroll down to the Filter Presets section to find six instant one-tap styles: Original, Black & White (B&W), Sepia, Vintage, Cool, and Warm. Each preset applies a mathematically calibrated formula of CSS matrix filters that transforms the lighting mood of your photo instantly with zero processing lag.'
      },
      {
        heading: '2. Classic Black & White (Monochrome)',
        text: 'The Black & White filter strips all chrominance while recalibrating tonal luminance across your canvas. It produces a timeless, high-contrast monochrome aesthetic that accentuates architectural geometry, dramatic facial expressions, and editorial portraiture. B&W cutouts pair exceptionally well with sharp polygonal masks like hexagons, triangles, and diamonds, creating stark, modern graphic icons.'
      },
      {
        heading: '3. Nostalgic Sepia & Vintage Film',
        text: 'The Sepia preset introduces rich golden-brown tones that evoke late 19th-century photography, making it a favorite for historical projects, antique photo restoration, and family archives. The Vintage preset combines muted color saturation with slightly elevated black levels and soft warm highlights, mimicking the organic grain and tonal curve of classic 35mm film stock for lifestyle and travel photography. It introduces gentle nostalgia without washing out focal elements.'
      },
      {
        heading: '4. Cool & Warm Color Temperatures',
        text: 'The Cool preset subtly shifts the color spectrum toward calm blues and teals, producing a modern, crisp, and technological ambiance well-suited for corporate avatars, fintech branding, and SaaS illustrations. Conversely, the Warm preset elevates golden, amber, and reddish tones, adding a cozy, welcoming glow ideal for wedding photos, summer portraits, culinary photography, and holiday greeting cards. Both presets are engineered to preserve natural skin undertones without oversaturating.'
      },
      {
        heading: '5. Stacking Presets with Manual Sliders',
        text: 'Filter presets are fully non-destructive and stack on top of your manual adjustments. For instance, you can select the B&W preset and then push the Contrast slider to +40% for an intense, dramatic film-noir look, or soften the image with a subtle 2 px Gaussian blur. Tapping "Original" at any time resets the filter preset while leaving your custom crop, scale, and framing completely intact.'
      },
      {
        heading: '6. Tonal Calibration and Screen Contrast',
        text: 'Different display technologies—such as mobile OLED screens versus matte desktop IPS monitors—render contrast differently. When preparing masked photos for multi-platform delivery, inspect your image under both bright and dim settings. If your subject appears too dark within a dark border, a quick +10% boost to Brightness or a subtle Warm preset can restore shadow detail without blowing out highlights.'
      }
    ],
    tip: 'Apply the Warm preset when using Heart shape masks — the golden-red hue naturally complements romantic and celebratory occasions.',
  },
  {
    slug: 'multi-image-workflow',
    related: [
      { "label": "Next: Export & Quality Control", "url": "/learn/export-quality/" },
      { "label": "Crop Into Square Tool", "url": "/tools/crop-into-square/" },
      { "label": "Image Shape Editor", "url": "/editor/" }
    ],
    num: '07',
    title: 'Multi-Image Workflow Tutorial — Edit 5 Photos at Once',
    shortTitle: 'Multi-Image Workflow',
    desc: 'Edit up to 5 images simultaneously in your browser. Maintain independent shapes, adjustments, and effects per image with instant switching.',
    time: '4 min read',
    level: 'Intermediate',
    content: [
      {
        heading: '1. Loading Multiple Photos Simultaneously',
        text: 'When preparing a set of team headshots, product catalogs, or social media icon packs, editing images one by one can be tedious and prone to formatting inconsistencies. Change Image Shape allows you to load up to 5 photos simultaneously. You can select multiple files in the upload file dialog or drag and drop several images onto the canvas together. Each image is allocated its own active memory buffer in your browser with zero network latency.'
      },
      {
        heading: '2. The Interactive Filmstrip Navigator',
        text: 'Once multiple images are loaded, an interactive filmstrip appears directly below the canvas workspace. Each thumbnail displays a miniature live preview of that image with its currently assigned shape mask and crop. Clicking any thumbnail instantly switches the main canvas focus to that photo without reloading, re-rendering, or losing state.'
      },
      {
        heading: '3. Complete State Isolation Per Slot',
        text: 'Every image slot maintains complete parameter independence. Image 1 can be cropped into a circle with a white border, Image 2 into a heart with a warm filter, and Image 3 into a squircle with a drop shadow. Scaling, rotation angles, position offsets, and color adjustments are saved specifically to that slot as you switch between them, making rapid A/B testing seamless and reliable.'
      },
      {
        heading: '4. Batch Consistency for Brand Assets',
        text: 'The multi-image workflow is ideal for creating visual uniformity across corporate websites and design systems. By switching through all 5 loaded team member photos, you can ensure that each portrait shares the identical shape mask, border thickness, drop shadow blur, and scale ratio, creating a harmonized, professional aesthetic across your "About Us" page or company directory.'
      },
      {
        heading: '5. Removing and Replacing Photos',
        text: 'Hovering over any thumbnail in the filmstrip reveals a close button (X) that allows you to discard that individual photo without disrupting the remaining session. You can continue adding replacement images up to the 5-slot limit at any time, allowing for an ongoing, frictionless editing pipeline that speeds up repetitive asset production.'
      },
      {
        heading: '6. In-Memory Performance and Privacy',
        text: 'Because all 5 images reside strictly in browser RAM as HTMLImageElement instances and decoded canvas surfaces, you experience zero lag when toggling between slots. Furthermore, since no files are ever transmitted across the network, you can safely batch-edit confidential team photos, client proofs, or unreleased product previews with absolute privacy guaranteed.'
      }
    ],
    tip: 'Combine the multi-image workflow with our Batch Export feature to download all 5 finished assets simultaneously in a single compressed ZIP file.',
  },
  {
    slug: 'export-quality',
    related: [
      { "label": "Next: Batch Export with ZIP", "url": "/learn/batch-export-zip/" },
      { "label": "How to Compress to 50KB", "url": "/blog/compress-image-to-50kb/" },
      { "label": "Compress Image Online", "url": "/tools/compress/" }
    ],
    num: '08',
    title: 'Image Export & Quality Guide — PNG, WebP, JPEG & SVG',
    shortTitle: 'Export & Quality Control',
    desc: 'Pick the right format for your project between PNG, WebP, JPEG, and SVG. Control resolution up to 4000px and estimate file sizes before downloading.',
    time: '5 min read',
    level: 'Beginner',
    content: [
      {
        heading: '1. Format Selection: PNG vs WebP vs JPEG vs SVG',
        text: 'Choosing the correct export format depends on where your shaped graphic will live. PNG is the gold standard for graphic design, stickers, and logos because it offers 100% lossless compression and crisp 8-bit alpha transparency. WebP provides comparable transparency support with 25–35% smaller file sizes, making it the ideal choice for modern websites and web applications. JPEG produces the smallest file sizes for complex photographs but does not support transparency (empty areas will render white). SVG export embeds the image inside a scalable vector mask container, perfect for importing into vector design suites like Figma or Adobe Illustrator.'
      },
      {
        heading: '2. Resolution Control up to 4000×4000 Pixels',
        text: 'The Export panel includes high-precision dimension inputs allowing you to set width and height up to 4000 pixels. For social media avatars, quick preset buttons automatically configure common dimensions: Instagram 1:1 (1080×1080 px), Twitter/X Landscape 16:9 (1200×675 px), Pinterest 2:3 (1000×1500 px), and Full HD (1920×1080 px). Exporting at 2x or 3x the display resolution guarantees crisp, razor-sharp rendering on modern Apple Retina and high-DPI displays.'
      },
      {
        heading: '3. Compression Slider and Live File Size Preview',
        text: 'When selecting JPEG or WebP, a Quality slider (ranging from 1 to 100) becomes active. As you adjust the slider, the editor calculates an instant, real-time file size estimate in kilobytes (KB). This allows you to dial in the exact compression level needed to satisfy strict file size caps on job applications, government portals, or passport systems (such as keeping files strictly under 50 KB or 100 KB) before clicking download.'
      },
      {
        heading: '4. Print DPI & Physical Sizing Guidelines',
        text: 'If you are preparing shaped photos for physical print (such as wedding invitations, greeting cards, or photo albums), standard commercial printing requires 300 DPI (dots per inch). To print a 4×4 inch circular photo at 300 DPI, set your export dimensions to at least 1200×1200 pixels. For an 8×8 inch print, export at 2400×2400 pixels.'
      },
      {
        heading: '5. Browser-Based Encoding Performance',
        text: 'All compression and file formatting are executed directly within your browser utilizing optimized WebAssembly (Wasm) codecs. This ensures blazing-fast rendering times without sending your high-resolution original files across the internet.'
      }
    ],
    tip: 'For digital web use, WebP at 85% quality provides visually indistinguishable fidelity compared to lossless PNG while saving over 60% in bandwidth.',
  },
  {
    slug: 'batch-export-zip',
    related: [
      { "label": "Next: Getting Started Tutorial", "url": "/learn/getting-started/" },
      { "label": "Compress Image Online", "url": "/tools/compress/" },
      { "label": "Image Shape Editor", "url": "/editor/" }
    ],
    num: '09',
    title: 'Batch Export Images with ZIP — Free Packaging Tutorial',
    shortTitle: 'Batch Export with ZIP',
    desc: 'Process and download all your masked images at once in a single ZIP archive. Perfect for social media asset packs, sticker sets, and batch workflows.',
    time: '4 min read',
    level: 'Intermediate',
    content: [
      {
        heading: '1. The Power of Batch Exporting',
        text: 'Downloading multiple shaped photos individually can clutter your downloads folder and slow down multi-asset workflows. When you have loaded up to 5 images into the editor, the Export panel unlocks the "Export All as ZIP" button. This feature processes every loaded image according to your specifications and bundles them into a single, organized ZIP archive ready for immediate deployment or client handover.'
      },
      {
        heading: '2. Synchronized Output Settings',
        text: 'Batch exporting applies your chosen export format (PNG, WebP, or JPEG) and target resolution uniformly across every image in the archive. For instance, you can load 5 different team headshots, select PNG format at 800×800 px, and export — every file in the ZIP will be generated with identical dimensions and format consistency, guaranteeing perfect layout alignment across your web or print project.'
      },
      {
        heading: '3. In-Browser Archive Generation with JSZip',
        text: 'Unlike cloud conversion websites that upload your files to a server to assemble a ZIP archive, Change Image Shape leverages the JSZip library directly in your browser. Each canvas is converted into a binary Blob, added to the archive stream, and compressed in client memory. The resulting ZIP file is triggered as a direct browser download without consuming cloud bandwidth or compromising file privacy.'
      },
      {
        heading: '4. File Naming Conventions and Organization',
        text: 'Files packaged within the ZIP archive automatically retain their original source file names appended with their corresponding shape identifier (for example, "photo-circle.png" or "avatar-heart.webp"). This makes it effortless to distinguish your cutouts once extracted into your project folder without manual renaming, ensuring smooth handoff for graphic designers and web developers.'
      },
      {
        heading: '5. Best Practices for Asset Packs and Stickers',
        text: 'Batch exporting is especially valuable for creating sticker packs, e-commerce thumbnail sets, digital scrapbooking elements, and social avatar packs. Ensure all source images have similar aspect ratios before batch exporting to maintain uniform framing across the entire set, and verify transparent PNG background settings to avoid unwanted white borders.'
      },
      {
        heading: '6. Workflow Efficiency for Design Teams',
        text: 'By combining multi-image loading with one-click ZIP compilation, design workflows that previously took thirty minutes in desktop photo software can now be completed in under two minutes directly within your browser. Once downloaded, the archive can be unzipped instantly and deployed into Figma components, Shopify stores, or WordPress media libraries.'
      }
    ],
    tip: 'Before clicking "Export All as ZIP", quickly review each image thumbnail in the filmstrip to ensure your subjects are centered inside their respective masks.',
  },
];

export const STEPS_BY_TUTORIAL: Record<string, { name: string; text: string }[]> = {
  '01': [
    { name: 'Upload an image', text: 'Upload a JPG, PNG, or WebP file onto the canvas with zero server uploads.' },
    { name: 'Choose a shape', text: 'Select from 50+ preset vector masks across six curated categories.' },
    { name: 'Position the image', text: 'Drag, scale, and rotate to frame your subject perfectly within the mask.' },
    { name: 'Style with effects', text: 'Add borders, glows, shadows, or transparent/gradient backgrounds.' },
    { name: 'Export high-res', text: 'Download as PNG, WebP, JPEG, or SVG up to 4000×4000 px.' },
  ],
  '02': [
    { name: 'Explore categories', text: 'Browse Popular, Basic, Geometric, Stars, Symbols, and Organic categories.' },
    { name: 'Compare squircle vs square', text: 'Understand Apple superellipse curves vs standard rounded corners.' },
    { name: 'Apply geometric polygons', text: 'Leverage octagons, diamonds, and chevrons for bold modern branding.' },
    { name: 'Generate organic blobs', text: 'Create unique fluid silhouettes using algorithmic random generation.' },
    { name: 'Use custom SVG masks', text: 'Paste proprietary SVG path coordinates for custom vector clipping.' },
  ],
  '03': [
    { name: 'Precision scale', text: 'Zoom image from 10% to 300% inside the mask boundary.' },
    { name: 'Level rotation', text: 'Straighten horizon lines or create dynamic angles with 1-degree precision.' },
    { name: 'Nudge coordinates', text: 'Fine-tune horizontal and vertical alignment with X/Y position sliders.' },
    { name: 'Balance exposure', text: 'Adjust brightness and contrast for optimal visibility on OLED screens.' },
    { name: 'Control saturation', text: 'Boost color vibrancy or dial down to zero for classic monochrome.' },
  ],
  '04': [
    { name: 'Add border stroke', text: 'Define silhouette with custom stroke widths from 1 px to 30 px.' },
    { name: 'Simulate drop shadows', text: 'Add realistic directional lighting with blur, offset, and color controls.' },
    { name: 'Apply radiant glow', text: 'Surround cutouts with a dual-layer neon halo for gaming/social graphics.' },
    { name: 'Stack effects', text: 'Combine subtle borders with ambient shadows for professional headshots.' },
    { name: 'Preserve alpha channel', text: 'Export as transparent PNG or WebP so outer shadows blend onto backgrounds.' },
  ],
  '05': [
    { name: 'Transparent alpha', text: 'Keep outer areas transparent for stickers, logos, and UI overlays.' },
    { name: 'Solid color studio', text: 'Apply single-color backdrops to match brand guidelines and product cards.' },
    { name: 'Two-color linear gradients', text: 'Design smooth directional color transitions with 360-degree angle control.' },
    { name: 'Radial spotlights', text: 'Center attention on your subject with concentric radial gradient lighting.' },
    { name: 'Contrast guidelines', text: 'Ensure strong luminance contrast between subject and background tone.' },
  ],
  '06': [
    { name: 'Open filter presets', text: 'Access six one-tap CSS matrix filters in the Adjustments panel.' },
    { name: 'Apply black & white', text: 'Strip color for timeless, high-contrast monochrome portraits.' },
    { name: 'Vintage & sepia tones', text: 'Infuse photographs with 19th-century sepia or 35mm film aesthetics.' },
    { name: 'Cool & warm temperatures', text: 'Shift color temperatures to match tech or celebratory moods.' },
    { name: 'Stack with sliders', text: 'Combine one-tap presets with manual exposure adjustments non-destructively.' },
  ],
  '07': [
    { name: 'Load up to 5 photos', text: 'Upload multiple files simultaneously into browser client memory.' },
    { name: 'Navigate filmstrip', text: 'Switch editing focus instantly using the bottom live thumbnail bar.' },
    { name: 'Independent state', text: 'Retain custom shapes, adjustments, and effects per image slot.' },
    { name: 'Uniform brand styling', text: 'Harmonize shapes and scale across an entire team photo collection.' },
    { name: 'Manage session', text: 'Add, discard, and replace images freely without session resets.' },
  ],
  '08': [
    { name: 'Choose export format', text: 'Evaluate PNG for lossless quality, WebP for web, JPEG for small photos, SVG for vectors.' },
    { name: 'Set custom resolution', text: 'Configure custom dimensions up to 4000 px or choose social media presets.' },
    { name: 'Live size estimation', text: 'Monitor real-time KB estimates to meet strict form and portal upload limits.' },
    { name: 'Target 300 DPI print', text: 'Calculate pixel dimensions for physical greeting cards and invitations.' },
    { name: 'Wasm client encoding', text: 'Encode high-res images in browser memory using WebAssembly codecs.' },
  ],
  '09': [
    { name: 'Initiate batch export', text: 'Click Export All as ZIP to process all active session images.' },
    { name: 'Synchronize settings', text: 'Apply identical format and resolution across every asset in the bundle.' },
    { name: 'In-browser JSZip', text: 'Compress and package files client-side without server upload latency.' },
    { name: 'Automatic naming', text: 'Retain original file basenames with clear shape suffix tags.' },
    { name: 'Sticker & asset packs', text: 'Produce cohesive digital asset packages ready for immediate distribution.' },
  ],
};

export const TUTORIAL_SLUGS: Record<string, Tutorial> = {
  'getting-started': TUTORIALS[0],
  'mastering-shapes': TUTORIALS[1],
  'adjustments-fine-tuning': TUTORIALS[2],
  'effects-borders-glows-shadows': TUTORIALS[3],
  'backgrounds-solid-gradient-transparent': TUTORIALS[4],
  'creative-filters': TUTORIALS[5],
  'multi-image-workflow': TUTORIALS[6],
  'export-quality': TUTORIALS[7],
  'batch-export-zip': TUTORIALS[8],
};

export function getTutorialBySlug(slug: string): Tutorial | undefined {
  return TUTORIAL_SLUGS[slug];
}
