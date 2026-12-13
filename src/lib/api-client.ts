let renewing: Promise<boolean> | null = null;

/** Swaps the short-lived login for a new one. Calls made at the same time share one request. */
export function renewLogin() {
  renewing ??= fetch("/api/v1/auth/refresh", { method: "POST" })
    .then((res) => res.ok)
    .catch(() => false)
    .finally(() => {
      renewing = null;
    });
  return renewing;
}

/** Like fetch, but if the login ran out it renews it and tries once more. */
export async function fetchSignedIn(url: string, init?: RequestInit) {
  const res = await fetch(url, init);
  // On these two, 401 means a wrong password.
  const isSignIn = url.endsWith("/auth/login") || url.endsWith("/auth/signup");
  if (res.status !== 401 || isSignIn || !(await renewLogin())) return res;
  return fetch(url, init);
}

/** Calls our own API and returns `data`, or throws with the server's message. */
export async function api<T = unknown>(
  path: string,
  options: { method?: "GET" | "POST" | "PUT" | "DELETE"; body?: unknown } = {}
): Promise<T> {
  const res = await fetchSignedIn(`/api/v1${path}`, {
    method: options.method ?? "GET",
    ...(options.body !== undefined && {
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(options.body),
    }),
  }).catch(() => {
    throw new Error("You seem to be offline. Please try again.");
  });
  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.success) {
    throw new Error(json?.message || "Something went wrong. Please try again.");
  }
  return json.data as T;
}

export const errorText = (error: unknown) =>
  error instanceof Error ? error.message : "Something went wrong. Please try again.";
