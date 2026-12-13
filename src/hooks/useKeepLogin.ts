"use client";

import { useEffect } from "react";
import { renewLogin } from "@/lib/api-client";

const KEY = "fitfusion:login-renewed";
const EVERY = 10 * 60 * 1000;

/** Renews the login while the app is open, so a long workout does not end on the login page. */
export function useKeepLogin() {
  useEffect(() => {
    async function check() {
      if (document.hidden) return;
      try {
        if (Date.now() - Number(localStorage.getItem(KEY)) < EVERY) return;
        if (await renewLogin()) localStorage.setItem(KEY, String(Date.now()));
      } catch {
        // Storage can be blocked. API calls still renew the login when they need to.
      }
    }
    void check();
    const id = window.setInterval(check, 60_000);
    document.addEventListener("visibilitychange", check);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", check);
    };
  }, []);
}
