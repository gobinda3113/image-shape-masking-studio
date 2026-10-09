// Shape library: returns SVG path 'd' attribute for a 100x100 viewbox
// Each shape function returns the 'd' attribute or special config

export type ShapeId = string;

export interface ShapeDef {
  id: string;
  name: string;
  category: string;
  popular?: boolean;
  // Path data for 100x100 viewbox (centered, fills box)
  path: string;
}

// Helper: generate regular polygon path
export function polygonPath(sides: number, cx = 50, cy = 50, r = 48, rotation = -Math.PI / 2): string {
  const points: string[] = [];
  for (let i = 0; i < sides; i++) {
    const a = rotation + (i / sides) * Math.PI * 2;
    points.push(`${(cx + Math.cos(a) * r).toFixed(2)},${(cy + Math.sin(a) * r).toFixed(2)}`);
  }
  return `M${points[0]}L${points.slice(1).join('L')}Z`;
}

// Helper: star path
export function starPath(points: number, cx = 50, cy = 50, outerR = 48, innerR = 22): string {
  const coords: string[] = [];
  const step = Math.PI / points;
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = -Math.PI / 2 + i * step;
    coords.push(`${(cx + Math.cos(a) * r).toFixed(2)},${(cy + Math.sin(a) * r).toFixed(2)}`);
  }
  return `M${coords[0]}L${coords.slice(1).join('L')}Z`;
}

// Heart path
const HEART = 'M50,85 C50,85 10,55 10,30 C10,15 22,8 32,8 C40,8 47,12 50,20 C53,12 60,8 68,8 C78,8 90,15 90,30 C90,55 50,85 50,85 Z';
// Cloud
const CLOUD = 'M25,72 C12,72 5,62 5,52 C5,42 13,34 23,34 C25,22 35,14 48,14 C60,14 70,22 73,34 C85,35 95,44 95,55 C95,65 87,72 75,72 Z';
// Droplet/teardrop
const DROPLET = 'M50,5 C50,5 20,40 20,62 C20,80 33,92 50,92 C67,92 80,80 80,62 C80,40 50,5 50,5 Z';
// Bean
const BEAN = 'M20,30 Q20,10 40,10 Q60,10 65,30 Q90,40 90,60 Q90,90 65,90 Q40,90 35,70 Q10,60 10,40 Q10,30 20,30 Z';
// Speech bubble
const SPEECH = 'M10,15 Q10,5 20,5 L80,5 Q90,5 90,15 L90,60 Q90,70 80,70 L45,70 L30,85 L32,70 L20,70 Q10,70 10,60 Z';
// Shield
const SHIELD = 'M50,5 L88,18 L88,52 Q88,80 50,95 Q12,80 12,52 L12,18 Z';
// Arrow right
const ARROW = 'M5,35 L60,35 L60,15 L95,50 L60,85 L60,65 L5,65 Z';
// Plus
const PLUS = 'M35,5 L65,5 L65,35 L95,35 L95,65 L65,65 L65,95 L35,95 L35,65 L5,65 L5,35 L35,35 Z';
// Squircle (superellipse)
const SQUIRCLE = 'M50,5 C77,5 95,23 95,50 C95,77 77,95 50,95 C23,95 5,77 5,50 C5,23 23,5 50,5 Z';
// Pill
const PILL = 'M25,15 L75,15 Q95,15 95,50 Q95,85 75,85 L25,85 Q5,85 5,50 Q5,15 25,15 Z';
// Ring (donut) - even-odd fill
const RING = 'M50,5 C75,5 95,25 95,50 C95,75 75,95 50,95 C25,95 5,75 5,50 C5,25 25,5 50,5 Z M50,25 C36,25 25,36 25,50 C25,64 36,75 50,75 C64,75 75,64 75,50 C75,36 64,25 50,25 Z';
// Cross
const CROSS = 'M15,15 L25,5 L50,30 L75,5 L85,15 L60,40 L85,65 L75,75 L50,50 L25,75 L15,65 L40,40 Z';

export const SHAPES: ShapeDef[] = [
  // POPULAR (first 8)
  { id: 'circle', name: 'Circle', category: 'Popular', popular: true, path: 'M50,2 A48,48 0 1,1 49.99,2 Z' },
  { id: 'square', name: 'Square', category: 'Popular', popular: true, path: 'M5,5 H95 V95 H5 Z' },
  { id: 'roundedSquare', name: 'Rounded Square', category: 'Popular', popular: true, path: 'M20,5 H80 Q95,5 95,20 V80 Q95,95 80,95 H20 Q5,95 5,80 V20 Q5,5 20,5 Z' },
  { id: 'heart', name: 'Heart', category: 'Popular', popular: true, path: HEART },
  { id: 'star', name: 'Star', category: 'Popular', popular: true, path: starPath(5) },
  { id: 'hexagon', name: 'Hexagon', category: 'Popular', popular: true, path: polygonPath(6) },
  { id: 'triangle', name: 'Triangle', category: 'Popular', popular: true, path: polygonPath(3) },
  { id: 'squircle', name: 'Squircle', category: 'Popular', popular: true, path: SQUIRCLE },

  // BASIC
  { id: 'rectangle', name: 'Rectangle', category: 'Basic', path: 'M5,20 H95 V80 H5 Z' },
  { id: 'vertical-rectangle', name: 'Vertical Rect', category: 'Basic', path: 'M20,5 H80 V95 H20 Z' },
  { id: 'ellipse', name: 'Ellipse', category: 'Basic', path: 'M50,20 A45,30 0 1,1 49.99,20 Z' },
  { id: 'vertical-ellipse', name: 'Vertical Ellipse', category: 'Basic', path: 'M50,5 A30,45 0 1,1 49.99,5 Z' },
  { id: 'pill', name: 'Pill', category: 'Basic', path: PILL },
  { id: 'rounded-rect', name: 'Rounded Rect', category: 'Basic', path: 'M15,20 H85 Q95,20 95,30 V70 Q95,80 85,80 H15 Q5,80 5,70 V30 Q5,20 15,20 Z' },

  // GEOMETRIC
  { id: 'pentagon', name: 'Pentagon', category: 'Geometric', path: polygonPath(5) },
  { id: 'heptagon', name: 'Heptagon', category: 'Geometric', path: polygonPath(7) },
  { id: 'octagon', name: 'Octagon', category: 'Geometric', path: polygonPath(8) },
  { id: 'nonagon', name: 'Nonagon', category: 'Geometric', path: polygonPath(9) },
  { id: 'decagon', name: 'Decagon', category: 'Geometric', path: polygonPath(10) },
  { id: 'dodecagon', name: '12-gon', category: 'Geometric', path: polygonPath(12) },
  { id: 'diamond', name: 'Diamond', category: 'Geometric', path: 'M50,5 L95,50 L50,95 L5,50 Z' },
  { id: 'parallelogram', name: 'Parallelogram', category: 'Geometric', path: 'M25,15 H95 L75,85 H5 Z' },
  { id: 'trapezoid', name: 'Trapezoid', category: 'Geometric', path: 'M20,15 H80 L95,85 H5 Z' },
  { id: 'kite', name: 'Kite', category: 'Geometric', path: 'M50,5 L90,40 L50,95 L10,40 Z' },
  { id: 'chevron', name: 'Chevron', category: 'Geometric', path: 'M10,15 L60,15 L90,50 L60,85 L10,85 L40,50 Z' },
  { id: 'rhombus', name: 'Rhombus', category: 'Geometric', path: 'M50,10 L85,50 L50,90 L15,50 Z' },

  // STARS
  { id: 'star4', name: '4-Star', category: 'Stars', path: starPath(4, 50, 50, 48, 15) },
  { id: 'star5', name: '5-Star', category: 'Stars', path: starPath(5) },
  { id: 'star6', name: '6-Star', category: 'Stars', path: starPath(6, 50, 50, 48, 24) },
  { id: 'star7', name: '7-Star', category: 'Stars', path: starPath(7, 50, 50, 48, 22) },
  { id: 'star8', name: '8-Star', category: 'Stars', path: starPath(8, 50, 50, 48, 24) },
  { id: 'star10', name: '10-Star', category: 'Stars', path: starPath(10, 50, 50, 48, 26) },
  { id: 'star12', name: '12-Star', category: 'Stars', path: starPath(12, 50, 50, 48, 28) },
  { id: 'starburst', name: 'Starburst', category: 'Stars', path: starPath(16, 50, 50, 48, 30) },

  // SYMBOLS
  { id: 'plus', name: 'Plus', category: 'Symbols', path: PLUS },
  { id: 'cross', name: 'Cross', category: 'Symbols', path: CROSS },
  { id: 'arrow', name: 'Arrow', category: 'Symbols', path: ARROW },
  { id: 'shield', name: 'Shield', category: 'Symbols', path: SHIELD },
  { id: 'ring', name: 'Ring', category: 'Symbols', path: RING },

  // ORGANIC
  { id: 'cloud', name: 'Cloud', category: 'Organic', path: CLOUD },
  { id: 'droplet', name: 'Droplet', category: 'Organic', path: DROPLET },
  { id: 'bean', name: 'Bean', category: 'Organic', path: BEAN },
  { id: 'blob1', name: 'Blob 1', category: 'Organic', path: 'M50,8 C72,8 92,22 92,45 C92,68 75,90 50,90 C25,90 8,72 8,48 C8,25 28,8 50,8 Z' },
  { id: 'blob2', name: 'Blob 2', category: 'Organic', path: 'M70,10 Q90,20 92,45 Q95,70 75,85 Q50,95 30,82 Q8,70 10,45 Q12,20 35,10 Q50,5 70,10 Z' },
  { id: 'blob3', name: 'Blob 3', category: 'Organic', path: 'M58,5 Q88,12 92,42 Q95,75 65,90 Q35,98 18,75 Q5,52 15,28 Q28,5 58,5 Z' },
  { id: 'leaf', name: 'Leaf', category: 'Organic', path: 'M10,90 Q10,30 50,10 Q90,30 90,50 Q90,90 50,90 Q30,75 10,90 Z' },
  { id: 'speech', name: 'Speech Bubble', category: 'Organic', path: SPEECH },
];

export const SHAPE_CATEGORIES = ['Popular', 'Basic', 'Geometric', 'Stars', 'Symbols', 'Organic'] as const;

export type CategoryName = typeof SHAPE_CATEGORIES[number];

export function getShapeById(id: string): ShapeDef | undefined {
  if (id === 'rounded-square') id = 'roundedSquare'; return SHAPES.find(s => s.id === id);
}

export function generateBlobPath(seed: number, complexity = 6): string {
  // Random blob with deterministic seed
  const rand = (() => {
    let s = seed;
    return () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
  })();

  const cx = 50, cy = 50, baseR = 35;
  const points: [number, number][] = [];
  for (let i = 0; i < complexity; i++) {
    const a = (i / complexity) * Math.PI * 2;
    const r = baseR + (rand() - 0.5) * 30;
    points.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  // Smooth via Catmull-Rom
  let d = `M${points[0][0].toFixed(2)},${points[0][1].toFixed(2)}`;
  for (let i = 0; i < points.length; i++) {
    const p0 = points[(i - 1 + points.length) % points.length];
    const p1 = points[i];
    const p2 = points[(i + 1) % points.length];
    const p3 = points[(i + 2) % points.length];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(2)},${c1y.toFixed(2)} ${c2x.toFixed(2)},${c2y.toFixed(2)} ${p2[0].toFixed(2)},${p2[1].toFixed(2)}`;
  }
  return d + ' Z';
}
