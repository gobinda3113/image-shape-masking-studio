/**
 * Pending upload bridge using IndexedDB so a File dropped on Home (`/`)
 * survives full-page Astro MPA navigation to `/editor`.
 */
import { openDB, type IDBPDatabase } from 'idb';

const DB_NAME = 'ois_pending_db';
const STORE = 'pending';
const KEY = 'upload';

let dbPromise: Promise<IDBPDatabase> | null = null;

function getDb(): Promise<IDBPDatabase> {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, 1, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE)) {
          db.createObjectStore(STORE);
        }
      },
    });
  }
  return dbPromise;
}

export interface PendingUpload {
  blob: Blob;
  name: string;
}

export async function savePendingFile(file: File): Promise<void> {
  try {
    const db = await getDb();
    await db.put(STORE, { blob: file, name: file.name }, KEY);
  } catch {
    // Silent fallback if IndexedDB is blocked
  }
}

export async function consumePendingFile(): Promise<PendingUpload | null> {
  try {
    const db = await getDb();
    const record = (await db.get(STORE, KEY)) as PendingUpload | undefined;
    if (record) {
      await db.delete(STORE, KEY);
      return record;
    }
  } catch {
    // Silent fallback if IndexedDB is blocked
  }
  return null;
}
