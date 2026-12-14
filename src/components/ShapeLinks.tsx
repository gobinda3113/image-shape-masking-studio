import { useNavigate } from 'react-router-dom';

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
    { path: '/tools/crop-image-circle-profile-picture', label: 'Circle Profile Picture' },
  ],
};

const DEFAULT_LINKS = [
  { path: '/shapes/circle', label: 'Circle Shape' },
  { path: '/shapes/heart', label: 'Heart Shape' },
  { path: '/tools/make-logo-circle', label: 'Make Logo Circle' },
];

export default function ShapeLinks({ exclude }: { exclude?: string }) {
  const navigate = useNavigate();
  const nav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    navigate(path);
  };
  const links = exclude && SHAPE_RELATIONS[exclude] ? SHAPE_RELATIONS[exclude] : DEFAULT_LINKS;
  return (
    <div style={{ marginTop: 48, padding: 24, borderTop: '1px solid var(--color-border)' }}>
      <p className="text-muted" style={{ marginBottom: 12 }}>Related shapes & tools:</p>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 24 }}>
        {links.map(s => (
          <a
            key={s.path}
            href={s.path}
            className="btn btn-ghost btn-sm"
            onClick={(e) => nav(e, s.path)}
          >
            {s.label}
          </a>
        ))}
      </div>
      
      <p className="text-muted" style={{ marginBottom: 12 }}>Related guides:</p>
      <ul style={{ marginBottom: 24, lineHeight: 1.8, paddingLeft: 20 }}>
        <li><a href="/blog/free-image-shape-editor">Best Free Image Shape Editors</a></li>
        <li><a href="/blog/geometric-shapes">Explore Geometric Shape Designs</a></li>
      </ul>
      <p className="text-muted" style={{ marginBottom: 12 }}>
        More shapes:{' '}
        <a href="/shapes" onClick={(e) => nav(e, '/shapes')} style={{ fontSize: 13, color: 'var(--color-accent)', fontWeight: 600 }}>
          View all shapes →
        </a>
      </p>
    </div>
  );
}
