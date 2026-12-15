import { useToasts } from '../hooks';

/** Toast notification container for interactive tool and editor views. */
export function ToastHost() {
  const toasts = useToasts();
  return (
    <div className="toast-host" aria-live="polite" aria-atomic="false">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.kind}`} role="status">
          {t.text}
        </div>
      ))}
    </div>
  );
}
