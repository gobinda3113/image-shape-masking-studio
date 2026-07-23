interface IconProps {
  size?: number;
  className?: string;
  strokeWidth?: number;
  style?: React.CSSProperties;
}

const iconBase = (size: number, className?: string, style?: React.CSSProperties) => ({
  width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
  stroke: 'currentColor', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const,
  className, style,
});

export const SunIcon = ({ size = 20, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={2} aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
  </svg>
);

export const MoonIcon = ({ size = 20, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={2} aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

export const MenuIcon = ({ size = 22, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={2} aria-hidden="true">
    <path d="M3 6h18M3 12h18M3 18h18" />
  </svg>
);

export const CloseIcon = ({ size = 20, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={2} aria-hidden="true">
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
);

export const UploadIcon = ({ size = 20, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={2} aria-hidden="true">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
  </svg>
);

export const DownloadIcon = ({ size = 20, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={2} aria-hidden="true">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
  </svg>
);

export const PlusIcon = ({ size = 18, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={2} aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const ZoomInIcon = ({ size = 18, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={2} aria-hidden="true">
    <circle cx="11" cy="11" r="8" />
    <path d="M21 21l-4.35-4.35M11 8v6M8 11h6" />
  </svg>
);

export const ZoomOutIcon = ({ size = 18, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={2} aria-hidden="true">
    <circle cx="11" cy="11" r="8" />
    <path d="M21 21l-4.35-4.35M8 11h6" />
  </svg>
);

export const FitIcon = ({ size = 18, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={2} aria-hidden="true">
    <path d="M3 7V3h4M21 7V3h-4M3 17v4h4M21 17v4h-4" />
  </svg>
);

export const ShapesIcon = ({ size = 22, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={2} aria-hidden="true">
    <circle cx="7" cy="7" r="4" />
    <rect x="14" y="3" width="7" height="7" />
    <path d="M12 22l5-9H7l5 9z" />
  </svg>
);

export const SlidersIcon = ({ size = 22, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={2} aria-hidden="true">
    <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" />
  </svg>
);

export const SparklesIcon = ({ size = 22, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={2} aria-hidden="true">
    <path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5z" />
    <path d="M19 14l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z" opacity="0.5" />
  </svg>
);

export const LayersIcon = ({ size = 22, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={2} aria-hidden="true">
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
  </svg>
);

export const ImageIcon = ({ size = 18, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={2} aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <path d="M21 15l-5-5L5 21" />
  </svg>
);

export const ArrowRightIcon = ({ size = 18, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={2} aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

export const CheckIcon = ({ size = 16, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={2.5} aria-hidden="true">
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

export const SearchIcon = ({ size = 18, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={2} aria-hidden="true">
    <circle cx="11" cy="11" r="8" />
    <path d="M21 21l-4.35-4.35" />
  </svg>
);

export const LockIcon = ({ size = 18, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={2} aria-hidden="true">
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

export const BoltIcon = ({ size = 18, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={2} aria-hidden="true">
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
  </svg>
);

export const FilterIcon = ({ size = 18, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={2} aria-hidden="true">
    <line x1="4" y1="6" x2="20" y2="6" />
    <line x1="6" y1="12" x2="18" y2="12" />
    <line x1="8" y1="18" x2="16" y2="18" />
  </svg>
);

export const CompressIcon = ({ size = 22, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={2} aria-hidden="true">
    <path d="M4 9V5a1 1 0 0 1 1-1h4M20 9V5a1 1 0 0 0-1-1h-4M4 15v4a1 1 0 0 0 1 1h4M20 15v4a1 1 0 0 1-1 1h-4" />
    <path d="M8 12h8" />
  </svg>
);

export const ResizeIcon = ({ size = 22, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={2} aria-hidden="true">
    <rect x="3" y="3" width="13" height="13" rx="1" />
    <path d="M16 16h5v5h-5zM21 8V3h-5M8 21H3v-5" />
  </svg>
);

export const ConvertIcon = ({ size = 22, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={2} aria-hidden="true">
    <path d="M4 8h13l-3-3M20 16H7l3 3" />
  </svg>
);

export const ToolsIcon = ({ size = 22, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={2} aria-hidden="true">
    <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-6 6a2 2 0 1 0 2.8 2.8l6-6a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.3-.5-.5-2.3 2.5-2.5z" />
  </svg>
);

export const StarOutlineIcon = ({ size = 24, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={1.8} aria-hidden="true">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

export const DocumentOutlineIcon = ({ size = 24, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={1.8} aria-hidden="true">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
  </svg>
);

export const LightningOutlineIcon = ({ size = 24, className }: IconProps) => (
  <svg {...iconBase(size, className)} strokeWidth={1.8} aria-hidden="true">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

