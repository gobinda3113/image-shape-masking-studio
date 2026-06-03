import { useEffect, useState, useCallback, useRef } from 'react';


// Theme hook
export type Theme = 'light' | 'dark';
const THEME_KEY = 'oisc_theme';

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = localStorage.getItem(THEME_KEY) as Theme | null;
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    try { localStorage.setItem(THEME_KEY, t); } catch {}
    document.documentElement.setAttribute('data-theme', t);
    // Announce
    const live = document.getElementById('theme-announcement');
    if (live) {
      live.textContent = t === 'dark' ? 'Dark mode enabled' : 'Light mode enabled';
      setTimeout(() => { if (live) live.textContent = ''; }, 2000);
    }
  }, []);

  const toggle = useCallback(() => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  }, [theme, setTheme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    // Remove preload class to enable transitions
    const t = setTimeout(() => document.documentElement.classList.remove('preload'), 60);
    return () => clearTimeout(t);
  }, [theme]);

  // Watch system preference
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem(THEME_KEY)) {
        setTheme(e.matches ? 'dark' : 'light');
      }
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [setTheme]);

  return { theme, toggle, setTheme };
}

// Debounce
export function useDebouncedCallback<T extends (...args: any[]) => void>(fn: T, delay: number): T {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fnRef = useRef(fn);
  const delayRef = useRef(delay);
  useEffect(() => { fnRef.current = fn; }, [fn]);
  useEffect(() => { delayRef.current = delay; }, [delay]);
  useEffect(() => {
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, []);
  return useCallback(((...args: any[]) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => fnRef.current(...args), delayRef.current);
  }) as T, []);
}

// Media query
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  });
  useEffect(() => {
    const mq = window.matchMedia(query);
    const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [query]);
  return matches;
}

// Toast system (simple)
type ToastKind = 'info' | 'success' | 'danger';
interface ToastMsg { id: number; text: string; kind: ToastKind; }

let toastListeners: ((toasts: ToastMsg[]) => void)[] = [];
let toasts: ToastMsg[] = [];
let toastId = 0;

export function showToast(text: string, kind: ToastKind = 'info', duration = 2800) {
  const id = ++toastId;
  toasts = [...toasts, { id, text, kind }];
  toastListeners.forEach(l => l(toasts));
  setTimeout(() => {
    toasts = toasts.filter(t => t.id !== id);
    toastListeners.forEach(l => l(toasts));
  }, duration);
}

export function useToasts() {
  const [list, setList] = useState<ToastMsg[]>(toasts);
  useEffect(() => {
    const handler = (t: ToastMsg[]) => setList([...t]);
    toastListeners.push(handler);
    return () => { toastListeners = toastListeners.filter(l => l !== handler); };
  }, []);
  return list;
}
