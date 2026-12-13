"use client";

import { useEffect } from "react";

/** Production only: in development it would keep serving old files. */
export function ServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }).catch(() => {
      // The site works without it.
    });
  }, []);
  return null;
}
