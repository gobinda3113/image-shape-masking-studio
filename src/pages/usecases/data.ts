/**
 * Long-tail use-case page data.
 * Each entry generates a dedicated page at /tools/<slug>
 * targeting a specific user intent + shape combination.
 */
export interface UseCasePage {
  slug: string;
  title: string;
  h1: string;
  desc: string;
  shape: string;       // shape id to pre-load in editor
  bg?: string;         // bg type: transparent | solid | gradient
  color?: string;
  eyebrow?: string;
  intro: string;
  steps: string[];
  useCases: string[];
  tips: string;
  faq: Array<{ q: string; a: string }>;
  cta: string;
}

export const USE_CASE_PAGES: UseCasePage[] = [
  {
    slug: 'crop-image-circle-profile-picture',
    title: 'Crop Image into Circle for Profile Picture Free — Change Image Shape',
    h1: 'Crop Image into Circle for Profile Picture',
    desc: 'Free online tool to crop any photo into a perfect circle for your profile picture. Works for Instagram, Twitter, LinkedIn, Discord, and YouTube. No signup, 100% private.',
    shape: 'circle',
    bg: 'transparent',
    eyebrow: 'Free Tool · No Upload',
    intro: 'Need a circular profile picture? Upload your photo, center your face inside the circle, and download a perfect round avatar in seconds — with a transparent background ready for any platform.',
    steps: [
      'Upload your photo using the button below or drag & drop onto the canvas.',
      'Drag to center your subject inside the circle mask.',
      'Use the Scale slider to zoom in for a tighter crop.',
      'Export as PNG (transparent) or JPEG for platforms that don\'t support transparency.',
    ],
    useCases: [
      'Instagram profile picture (1080×1080 px recommended)',
      'Twitter / X avatar (400×400 px)',
      'LinkedIn profile photo (400×400 px)',
      'Discord server icon (512×512 px)',
      'YouTube channel icon (800×800 px)',
      'Zoom and Teams meeting avatar',
      'WhatsApp profile photo',
    ],
    tips: 'For the sharpest result, start with a photo that is at least 1000×1000 px. Export at 1080×1080 px to cover Instagram\'s native size. Turn on the transparent background option if you plan to overlay the circle on a coloured banner. Adding a thin white border (3–4 px) makes the avatar stand out on both light and dark backgrounds.',
    faq: [
      { q: 'How do I make my profile picture a circle?', a: 'Upload your photo, select the circle shape, drag to position your face, then download as PNG. The result is a perfect circle with a transparent background.' },
      { q: 'What size should a circular profile picture be?', a: 'Export at 400×400 px for most platforms. Use 1080×1080 px for Instagram and 800×800 px for YouTube for the best quality.' },
      { q: 'Does the circle profile picture keep its transparent background?', a: 'Yes — export as PNG or WebP to preserve the transparent area around the circle. JPEG replaces transparency with white.' },
      { q: 'Is this tool free to use?', a: 'Yes, completely free with no watermarks, no limits, and no account required. All processing runs in your browser.' },
    ],
    cta: 'Crop Profile Picture to Circle',
  },
  {
    slug: 'make-logo-circle',
    title: 'Make a Logo Circle Online Free — Round Logo Creator | Change Image Shape',
    h1: 'Make a Logo Circle Online Free',
    desc: 'Turn any logo or brand icon into a perfect circle shape online. Free, no signup, transparent PNG output. Ideal for app icons, favicons, and social media profiles.',
    shape: 'circle',
    bg: 'transparent',
    eyebrow: 'Brand Tool · Free',
    intro: 'Transform a rectangular or square logo into a clean circular badge ready for app stores, social platforms, and branded materials. Works with PNG, SVG-rasterised, and JPEG logos.',
    steps: [
      'Upload your logo file (PNG with transparency works best).',
      'The circle mask is applied automatically — scale and centre as needed.',
      'Toggle the transparent background to see your logo on colour.',
      'Export as PNG to keep the transparent edges around the circle.',
    ],
    useCases: [
      'App store icon (iOS, Android)',
      'Favicon and browser tab icon',
      'LinkedIn company logo',
      'Twitter/X brand account avatar',
      'Email signature icon',
      'Circular business card logo',
      'Slack and Discord server icon',
    ],
    tips: 'Logos with flat colours and clear edges look best as round icons. If your logo has an existing square background, set the Background to "Transparent" before exporting so only the circular logo remains. For app icons, export at 1024×1024 px for full resolution across all screen densities.',
    faq: [
      { q: 'Can I make my logo a circle without Photoshop?', a: 'Yes — upload it here, select the circle shape, and export as PNG. No design software needed.' },
      { q: 'Will the transparent background be preserved?', a: 'Yes. PNG export preserves the transparent area outside the circle. Perfect for placing the icon on any background colour.' },
      { q: 'What file formats are supported for logo upload?', a: 'You can upload PNG, JPEG, WebP, and GIF logos. For SVG logos, convert them to PNG first using a browser-based SVG-to-PNG tool.' },
    ],
    cta: 'Make My Logo a Circle',
  },
  {
    slug: 'crop-image-heart-shape',
    title: 'Crop Image into Heart Shape Online Free | Change Image Shape',
    h1: 'Crop Image into Heart Shape Online',
    desc: 'Free online heart shape image cropper. Cut any photo into a romantic heart shape for Valentine\'s Day cards, wedding invites, gifts, and social media. No signup, instant download.',
    shape: 'heart',
    bg: 'transparent',
    eyebrow: 'Free Tool · Instant Download',
    intro: 'Cut your favourite photo into a beautiful heart shape in seconds. Perfect for Valentine\'s Day, anniversaries, wedding invitations, or as a loving gift for someone special.',
    steps: [
      'Upload your photo — a portrait or couple photo works best.',
      'Drag to center the subjects within the heart outline.',
      'Optionally add a background colour or gradient for a card-ready design.',
      'Download as PNG for transparent hearts, or JPEG for solid-background versions.',
    ],
    useCases: [
      'Valentine\'s Day cards and e-cards',
      'Wedding invitation photo inserts',
      'Anniversary collage pieces',
      'Instagram and Pinterest posts',
      'Photo gift printing (mugs, cushions)',
      'Scrapbooking and memory books',
      'Romantic desktop wallpaper',
    ],
    tips: 'For a card-ready heart image, choose a solid pink or red background under the Design tab before downloading. Photos where the subjects are centred and not too close to the edges crop best into heart shapes. Try adding a white border (4–6 px) to make the heart pop on dark backgrounds.',
    faq: [
      { q: 'How do I cut a photo into a heart shape?', a: 'Upload your photo, select the heart shape, drag to centre your subjects, and click download. The whole process takes under a minute.' },
      { q: 'Can I add a background colour to the heart image?', a: 'Yes — go to the Design tab, choose "Solid" background, and pick any colour. Great for Valentine\'s cards.' },
      { q: 'What image format should I use for heart-shaped photos?', a: 'Use PNG for transparent backgrounds or JPEG for solid-colour card backgrounds. WebP is a good middle ground for web publishing.' },
    ],
    cta: 'Crop Photo into Heart',
  },
  {
    slug: 'crop-image-hexagon',
    title: 'Crop Image into Hexagon Shape Free — Hex Avatar Maker | Change Image Shape',
    h1: 'Crop Image into Hexagon Shape Free',
    desc: 'Free online hexagon image cropper. Create geometric hex avatars, portfolio tiles, and honeycomb grids. Export as PNG or WebP. No signup, 100% private.',
    shape: 'hexagon',
    bg: 'transparent',
    eyebrow: 'Geometric Tool · Free',
    intro: 'Give your photos a modern, geometric edge with a hexagon crop. Ideal for portfolio grids, tech company profiles, game avatars, and honeycomb-style Instagram layouts.',
    steps: [
      'Upload your image — landscapes and portraits both work well.',
      'Adjust the Scale slider to fill the hexagon with your subject.',
      'Rotate the image if you want a flat-top vs pointy-top orientation.',
      'Export as PNG for transparent-background hex tiles, or WebP for web use.',
    ],
    useCases: [
      'Portfolio grid tiles and UI mockups',
      'Tech startup and agency profile photos',
      'Gaming and Discord server icons',
      'LinkedIn and GitHub avatars',
      'Honeycomb Instagram feed layouts',
      'Badge and achievement icons',
      'Science and nature editorial graphics',
    ],
    tips: 'Hexagons look especially sharp with landscapes and architecture photos since the wide, angular shape shows environmental context well. For a seamless honeycomb grid, crop multiple images with the same settings and line them up in a design tool. Use a transparent PNG background to make assembly easy.',
    faq: [
      { q: 'How do I crop a photo into a hexagon?', a: 'Upload, select the hexagon shape, adjust the scale and position, then download as PNG. Done in under a minute.' },
      { q: 'Can I make a honeycomb grid from multiple hexagon images?', a: 'Yes — crop multiple images here with the multi-image batch feature, then assemble the honeycomb in Canva, Figma, or any design tool.' },
      { q: 'What\'s the best size for a hexagon avatar?', a: 'Export at 1000×1000 px for versatility. Most platforms render square images, so the hex shape gives you a built-in frame of interest.' },
    ],
    cta: 'Crop Photo into Hexagon',
  },
  {
    slug: 'crop-image-star-shape',
    title: 'Crop Image into Star Shape Free — Star Photo Frame | Change Image Shape',
    h1: 'Crop Image into Star Shape Free',
    desc: 'Free online star-shaped image cropper. Cut photos into 5-point stars for ratings graphics, award badges, stickers, and social media. No signup, instant download.',
    shape: 'star',
    bg: 'transparent',
    eyebrow: 'Creative Tool · Free',
    intro: 'Frame your photos in a classic 5-point star for award graphics, review badges, holiday cards, or eye-catching social media content.',
    steps: [
      'Upload your photo or graphic.',
      'The star mask is applied automatically — drag to reposition.',
      'Add a solid gold or yellow background for an award look.',
      'Export as PNG for transparent stars or JPEG for print-ready designs.',
    ],
    useCases: [
      '5-star review and rating graphics',
      'Award and achievement badges',
      'Holiday and Christmas cards',
      'Instagram Stories stickers',
      'Scrapbooking embellishments',
      'Children\'s reward charts',
      'Event and party décor graphics',
    ],
    tips: 'Portrait photos where the subject fills the centre of the frame crop best into star shapes. For a "hall of fame" look, add a gold solid background, enable the Glow effect with a yellow-gold colour, and keep the border off. Export at 1080×1080 px for Instagram.',
    faq: [
      { q: 'How do I cut a photo into a star shape?', a: 'Upload the photo, pick the star from the shape gallery, position your subject, and click download.' },
      { q: 'Can I choose different star point counts?', a: 'Yes — the editor has 4, 5, 6, 7, 8, 10, and 12-point star shapes in the Stars category.' },
      { q: 'What background colour works best with star-shaped photos?', a: 'Gold (#FFD700) and yellow create a classic award look. Transparent PNG gives you the most flexibility for use in other designs.' },
    ],
    cta: 'Crop Photo into Star',
  },
  {
    slug: 'crop-image-square-instagram',
    title: 'Crop Image to Square for Instagram Free — 1:1 Photo Cropper | Change Image Shape',
    h1: 'Crop Image to Square for Instagram',
    desc: 'Free online tool to crop any photo into a perfect 1:1 square for Instagram posts. Resize to 1080×1080 px. No signup, 100% private. Works on any device.',
    shape: 'square',
    bg: 'transparent',
    eyebrow: 'Instagram Tool · Free',
    intro: 'Resize and crop your photos to the perfect Instagram square format — 1:1 ratio at 1080×1080 px — without cropping out important parts of your image.',
    steps: [
      'Upload your photo.',
      'Select the square shape and set export dimensions to 1080×1080.',
      'Drag and scale to reframe the image inside the square.',
      'Add a coloured background if parts of the original fall outside the square.',
      'Download as JPEG for Instagram or PNG for transparent-edge use.',
    ],
    useCases: [
      'Instagram feed posts (1080×1080 px)',
      'Facebook post images',
      'Twitter/X media attachments',
      'Product photos for e-commerce',
      'Pinterest square pins',
      'App store screenshots',
      'Print photo tiles and photobooks',
    ],
    tips: 'Wide landscape photos benefit from adding a matching blurred or solid background to fill the square without cropping. Use the gradient background (same colour twice at different shades) for a subtle depth effect. Always export at 1080×1080 px for pixel-perfect Instagram quality.',
    faq: [
      { q: 'What size should Instagram photos be?', a: 'Instagram recommends 1080×1080 px for square posts. Set the export width and height to 1080 in the Resize panel.' },
      { q: 'How do I crop a photo to a square without losing quality?', a: 'Upload your full-resolution photo, choose the square shape, position as needed, and export at 1080×1080 px. The editor never upsamples beyond your source resolution.' },
      { q: 'Can I crop a rectangular photo into a square for Instagram?', a: 'Yes — drag the photo to fill the square mask, or add a background colour to fill the empty space without cropping any content.' },
    ],
    cta: 'Crop to Square for Instagram',
  },
  {
    slug: 'remove-background-shape-mask',
    title: 'Crop Image with Transparent Background Free — Shape Mask | Change Image Shape',
    h1: 'Crop Image with Transparent Background',
    desc: 'Free online shape masking tool with transparent background export. Crop photos into circles, stars, hearts, and 50+ shapes with a fully transparent PNG background. No signup, no upload.',
    shape: 'circle',
    bg: 'transparent',
    eyebrow: 'Shape Mask · Transparent PNG',
    intro: 'Apply any of 50+ shape masks to your photo and export with a fully transparent background as a PNG — ready to drop onto any design, presentation, or webpage.',
    steps: [
      'Upload your image.',
      'Choose any shape from the gallery on the left (circle, heart, star, hexagon, and 50+ more).',
      'Make sure Background is set to "Transparent" in the Design tab.',
      'Export as PNG — the area outside the shape will be fully transparent.',
    ],
    useCases: [
      'Transparent profile pictures and avatars',
      'Overlaying shaped images on presentations (PowerPoint, Keynote)',
      'Web design and UI element cutouts',
      'Canva and Figma asset creation',
      'Print-ready stickers and die-cut labels',
      'Email newsletter graphics',
      'Product packaging mockup assets',
    ],
    tips: 'PNG is the only format that supports full transparency — JPEG does not. For sticker printing, add a thin white stroke border (4–6 px in the Design tab) around the shape to give the die-cut a visible bleed line. For web images where file size matters, WebP supports transparency and compresses 30–40% smaller than PNG.',
    faq: [
      { q: 'How do I cut out a shape from an image with a transparent background?', a: 'Upload the image, pick a shape, set Background to Transparent in the Design tab, and export as PNG. The background will be fully transparent.' },
      { q: 'Which formats support transparent backgrounds?', a: 'PNG and WebP both support full alpha transparency. JPEG does not — it replaces transparent areas with white.' },
      { q: 'Can I use this for sticker printing?', a: 'Yes — export as PNG with a transparent background. Add a white border in the Design tab to create a visible outline for die-cutting.' },
    ],
    cta: 'Create Transparent Shape Cutout',
  },
];

export function getUseCasePage(slug: string): UseCasePage | undefined {
  return USE_CASE_PAGES.find((p) => p.slug === slug);
}
