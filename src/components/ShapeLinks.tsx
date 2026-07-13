import { useNavigate } from 'react-router-dom';

const ALL_SHAPES = [
  { path: '/shapes/circle', label: 'Circle' },
  { path: '/shapes/square', label: 'Square' },
  { path: '/shapes/rounded-square', label: 'Rounded Square' },
  { path: '/shapes/squircle', label: 'Squircle' },
  { path: '/shapes/heart', label: 'Heart' },
  { path: '/shapes/star', label: 'Star' },
  { path: '/shapes/hexagon', label: 'Hexagon' },
  { path: '/shapes/triangle', label: 'Triangle' },
  { path: '/shapes/diamond', label: 'Diamond' },
  { path: '/shapes/rectangle', label: 'Rectangle' },
  { path: '/shapes/vertical-ellipse', label: 'Vertical Ellipse' },
  { path: '/shapes/vertical-rectangle', label: 'Vertical Rectangle' },
  { path: '/shapes/ellipse', label: 'Ellipse' },
];

export default function ShapeLinks({ exclude }: { exclude?: string }) {
  const navigate = useNavigate();
  const nav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    navigate(path);
  };
  const filtered = exclude ? ALL_SHAPES.filter(s => s.path !== exclude) : ALL_SHAPES;
  return (
    <div style={{ marginTop: 48, padding: 24, borderTop: '1px solid var(--color-border)' }}>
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
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        {filtered.map(s => (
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
    </div>
  );
}
