"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react";

/** Settings live in this browser, filed under the signed-in user so a shared laptop stays private. */
const UserIdContext = createContext("guest");
export const UserIdProvider = UserIdContext.Provider;

const CHANGED = "fitfusion:store";
/** Used when the browser blocks storage (private mode), so the screen still works. */
const memory = new Map<string, string>();

function read(key: string) {
  try {
    return localStorage.getItem(key) ?? memory.get(key) ?? null;
  } catch {
    return memory.get(key) ?? null;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGED, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGED, onChange);
  };
}

/** Like useState, but saved in the browser and shared by every component using the same name. */
export function useLocalStore<T>(name: string, fallback: T) {
  const userId = useContext(UserIdContext);
  const key = `fitfusion:${userId}:${name}`;
  const raw = useSyncExternalStore(subscribe, () => read(key), () => null);

  const value = useMemo<T>(() => {
    if (raw === null) return fallback;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  }, [raw, fallback]);

  const setValue = useCallback(
    (next: T) => {
      const json = JSON.stringify(next);
      memory.set(key, json);
      try {
        localStorage.setItem(key, json);
      } catch {
        // Kept in memory for this visit.
      }
      window.dispatchEvent(new Event(CHANGED));
    },
    [key]
  );

  return [value, setValue] as const;
}
