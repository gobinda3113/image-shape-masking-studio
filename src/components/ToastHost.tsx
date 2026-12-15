import { useToasts } from '../hooks';

interface ToastHostProps {
  variant?: 'default' | 'corner';
}

/** Toast notification container for interactive tool and editor views. */
export function ToastHost({ variant = 'default' }: ToastHostProps) {
  const toasts = useToasts();
  return (
    <div
      className={variant === 'corner' ? 'toast-host toast-corner' : 'toast-host'}
      aria-live="polite"
      aria-atomic="false"
    >
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.kind}`} role="status">
          {t.text}
        </div>
      ))}
    </div>
  );
}
