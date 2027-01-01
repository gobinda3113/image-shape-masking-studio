const SHAPE_RELATIONS: Record<string, {label: string, path: string}[]> = {
  '/shapes/circle': [
    { path: '/shapes/heart', label: 'Heart Shape' },
    { path: '/shapes/square', label: 'Square Shape' },
    { path: '/shapes/squircle', label: 'Squircle Shape' },
    { path: '/tools/make-logo-circle', label: 'Make Logo Circle' },
  ],
  '/shapes/square': [
    { path: '/shapes/rectangle', label: 'Rectangle' },
    { path: '/shapes/rounded-square', label: 'Rounded Square' },
    { path: '/tools/crop-image-square-instagram', label: 'Instagram Square Crop' },
  ],
  '/shapes/heart': [
    { path: '/shapes/star', label: 'Star Shape' },
    { path: '/shapes/circle', label: 'Circle Shape' },
    { path: '/tools/crop-image-heart-shape', label: 'Crop Image Heart Shape' },
  ],
  '/shapes/star': [
    { path: '/shapes/heart', label: 'Heart Shape' },
    { path: '/shapes/diamond', label: 'Diamond Shape' },
    { path: '/tools/svg-cut-file-cricut', label: 'SVG Cut File Cricut' },
  ],
  '/shapes/hexagon': [
    { path: '/shapes/triangle', label: 'Triangle Shape' },
    { path: '/shapes/circle', label: 'Circle Shape' },
    { path: '/tools/cut-out-shape-from-image', label: 'Cut Out Shape Tool' },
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
    { path: '/tools/avatar-dimensions-all-platforms', label: 'All Avatar Dimensions' },
  ],
  '/shapes/vertical-rectangle': [
    { path: '/shapes/rectangle', label: 'Rectangle Shape' },
    { path: '/shapes/vertical-ellipse', label: 'Vertical Ellipse' },
    { path: '/tools/etsy-listing-image-size', label: 'Etsy Listing Image Size' },
  ],
  '/shapes/ellipse': [
    { path: '/shapes/circle', label: 'Circle Shape' },
    { path: '/shapes/vertical-ellipse', label: 'Vertical Ellipse' },
    { path: '/tools/remove-background-shape-mask', label: 'Transparent PNG Mask' },
  ],
  '/shapes/vertical-ellipse': [
    { path: '/shapes/ellipse', label: 'Ellipse Shape' },
    { path: '/shapes/circle', label: 'Circle Shape' },
    { path: '/tools/instagram-profile-picture-size', label: 'Instagram Profile Picture' },
  ],
};

const DEFAULT_LINKS = [
  { path: '/shapes/circle', label: 'Circle Shape' },
  { path: '/shapes/heart', label: 'Heart Shape' },
  { path: '/tools/make-logo-circle', label: 'Make Logo Circle' },
];

export default function ShapeLinks({ exclude }: { exclude?: string }) {
  const normExclude = exclude ? exclude.replace(/\/+$/, '') : undefined;
  const links = normExclude && SHAPE_RELATIONS[normExclude] ? SHAPE_RELATIONS[normExclude] : DEFAULT_LINKS;
  return (
    <div style={{ marginTop: 48, padding: 24, borderTop: '1px solid var(--color-border)' }}>
      <p className="text-muted" style={{ marginBottom: 12 }}>Related shapes & tools:</p>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 24 }}>
        {links.map(s => (
          <a
            key={s.path}
            href={s.path.endsWith('/') ? s.path : `${s.path}/`}
            className="btn btn-ghost btn-sm"
          >
            {s.label}
          </a>
        ))}
      </div>
      
      <p className="text-muted" style={{ marginBottom: 12 }}>Related guides:</p>
      <ul style={{ marginBottom: 24, lineHeight: 1.8, paddingLeft: 20 }}>
        <li><a href="/blog/free-image-shape-editor/">Best Free Image Shape Editors</a></li>
        <li><a href="/blog/geometric-shapes/">Explore Geometric Shape Designs</a></li>
      </ul>
      <p className="text-muted" style={{ marginBottom: 12 }}>
        More shapes:{' '}
        <a href="/shapes/" style={{ fontSize: 13, color: 'var(--color-accent)', fontWeight: 600 }}>
          View all shapes →
        </a>
      </p>
    </div>
  );
}
