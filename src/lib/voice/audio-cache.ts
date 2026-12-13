/** Spoken lines saved in IndexedDB, so each one is only ever made once per device. */
const DB_NAME = "fitfusion-voice";
const STORE = "lines";
/** Roughly 20 MB of short clips. */
const MAX_LINES = 300;

let opening: Promise<IDBDatabase> | null = null;

function open() {
  opening ??= new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return opening;
}

function run<T>(mode: IDBTransactionMode, work: (store: IDBObjectStore) => IDBRequest<T>) {
  return open().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const request = work(db.transaction(STORE, mode).objectStore(STORE));
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      })
  );
}

export const lineKey = (voice: string, text: string) => `${voice}|${text}`;

export const readLine = (key: string): Promise<Blob | undefined> =>
  run<Blob | undefined>("readonly", (store) => store.get(key)).catch(() => undefined);

export async function saveLine(key: string, audio: Blob) {
  try {
    if ((await run("readonly", (s) => s.count())) >= MAX_LINES) {
      await run("readwrite", (s) => s.clear());
    }
    await run("readwrite", (s) => s.put(audio, key));
  } catch {
    // No storage: the line still plays, it just gets made again next time.
  }
}
