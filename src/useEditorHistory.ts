/**
 * useEditorHistory.ts
 * Persists editor image sessions in IndexedDB so work survives page refresh.
 *
 * Each ImageItem is stored with its blob bytes (not just an object URL).
 * The object URL is reconstructed when sessions are restored.
 *
 * DB: "ois_editor_db"  Store: "sessions"
 * Key: item.id  Value: PersistedItem
 */
import { openDB, type IDBPDatabase } from 'idb';
import { useEffect, useRef, useCallback } from 'react';
import { loadImage } from './image-utils';

const DB_NAME = 'ois_editor_db';
const STORE = 'sessions';
const DB_VERSION = 1;

// Keep at most this many sessions in IDB
const MAX_SESSIONS = 10;

interface PersistedItem {
  id: string;
  name: string;
  blob: Blob;           // raw image bytes
  shapeId: string;
  customSvgPath?: string;
  adjust: object;
  effects: object;
  bg: object;
  savedAt: number;
}

let dbPromise: Promise<IDBPDatabase> | null = null;

function getDb(): Promise<IDBPDatabase> {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE)) {
          const store = db.createObjectStore(STORE, { keyPath: 'id' });
          store.createIndex('savedAt', 'savedAt');
        }
      },
    });
  }
  return dbPromise;
}

// ---- Public helpers (usable outside React) ----

export interface HistoryEntry {
  id: string;
  name: string;
  src: string;
  img: HTMLImageElement | null;
  shapeId: string;
  customSvgPath?: string;
  adjust: object;
  effects: object;
  bg: object;
  savedAt: number;
}

export async function loadHistoryItems(): Promise<HistoryEntry[]> {
  try {
    const db = await getDb();
    const all = (await db.getAll(STORE)) as PersistedItem[];
    // Sort newest first
    all.sort((a, b) => b.savedAt - a.savedAt);

    const results = await Promise.allSettled(
      all.map(async (p): Promise<HistoryEntry> => {
        const src = URL.createObjectURL(p.blob);
        let img: HTMLImageElement | null = null;
        try { img = await loadImage(src); } catch { /* skip broken */ }
        return {
          id: p.id, name: p.name, src, img,
          shapeId: p.shapeId, customSvgPath: p.customSvgPath,
          adjust: p.adjust, effects: p.effects, bg: p.bg,
          savedAt: p.savedAt,
        };
      }),
    );

    return results
      .filter((r): r is PromiseFulfilledResult<HistoryEntry> => r.status === 'fulfilled')
      .map((r) => r.value);
  } catch {
    return [];
  }
}

export async function saveHistoryItem(
  id: string,
  name: string,
  blob: Blob,
  rest: Omit<PersistedItem, 'id' | 'name' | 'blob' | 'savedAt'>,
): Promise<void> {
  try {
    const db = await getDb();
    await db.put(STORE, { id, name, blob, ...rest, savedAt: Date.now() } as PersistedItem);

    // Evict oldest if over limit
    const all = (await db.getAllKeys(STORE)) as string[];
    if (all.length > MAX_SESSIONS) {
      const items = (await db.getAll(STORE)) as PersistedItem[];
      items.sort((a, b) => a.savedAt - b.savedAt);
      const toDelete = items.slice(0, items.length - MAX_SESSIONS);
      for (const item of toDelete) await db.delete(STORE, item.id);
    }
  } catch {
    // IDB unavailable (private browsing, storage quota) — silent
  }
}

export async function deleteHistoryItem(id: string): Promise<void> {
  try {
    const db = await getDb();
    await db.delete(STORE, id);
  } catch { /* silent */ }
}

export async function clearHistory(): Promise<void> {
  try {
    const db = await getDb();
    await db.clear(STORE);
  } catch { /* silent */ }
}

// ---- React hook ----

export interface UseEditorHistoryOptions {
  /** Called when items are loaded from IDB on mount */
  onRestore?: (items: HistoryEntry[]) => void;
}

export function useEditorHistory({ onRestore }: UseEditorHistoryOptions = {}) {
  const restoredRef = useRef(false);
  const onRestoreRef = useRef(onRestore);
  onRestoreRef.current = onRestore;

  // Restore on mount (once)
  useEffect(() => {
    if (restoredRef.current) return;
    restoredRef.current = true;
    loadHistoryItems().then((items) => {
      if (items.length > 0) onRestoreRef.current?.(items);
    });
  }, []);

  /** Persist a snapshot of one ImageItem to IDB */
  const persist = useCallback(async (
    id: string,
    name: string,
    src: string,        // current object URL
    rest: Omit<PersistedItem, 'id' | 'name' | 'blob' | 'savedAt'>,
  ) => {
    try {
      const res = await fetch(src);
      const blob = await res.blob();
      await saveHistoryItem(id, name, blob, rest);
    } catch { /* silent */ }
  }, []);

  return { persist, deleteHistoryItem, clearHistory };
}
