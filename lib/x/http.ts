const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

export type FetchOptions = {
  timeoutMs?: number;
  retries?: number;
  revalidate?: number;
  headers?: Record<string, string>;
};

/**
 * Server-side fetch with a hard timeout, bounded retries and Next's fetch
 * cache. Never called from the browser.
 */
export async function fetchText(
  url: string,
  { timeoutMs = 12_000, retries = 1, revalidate = 0, headers = {} }: FetchOptions = {},
): Promise<{ text: string; status: number; url: string; headers: Headers }> {
  let lastError: unknown;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url, {
        headers: {
          "user-agent": USER_AGENT,
          accept: "text/html,application/json;q=0.9,*/*;q=0.8",
          "accept-language": "en-US,en;q=0.9",
          ...headers,
        },
        signal: AbortSignal.timeout(timeoutMs),
        redirect: "follow",
        ...(revalidate > 0
          ? { next: { revalidate } }
          : { cache: "no-store" as RequestCache }),
      });

      const text = await response.text();
      if (response.ok) return { text, status: response.status, url: response.url, headers: response.headers };

      lastError = new Error(`HTTP ${response.status} for ${url}`);
      // Rate limits and other 4xx will not improve on an immediate retry.
      // The caller has a fallback (recent posts / stale cache); do not burn
      // more of the upstream window.
      if (response.status < 500) {
        return { text, status: response.status, url: response.url, headers: response.headers };
      }
    } catch (error) {
      lastError = error;
    }

    if (attempt < retries) {
      await new Promise((resolve) => setTimeout(resolve, 350 * (attempt + 1)));
    }
  }

  throw lastError instanceof Error ? lastError : new Error(`Request failed: ${url}`);
}

export async function fetchJson<T>(
  url: string,
  options: FetchOptions = {},
): Promise<{ data: T | null; status: number }> {
  const { text, status } = await fetchText(url, {
    ...options,
    headers: { accept: "application/json", ...options.headers },
  });

  if (!text) return { data: null, status };
  try {
    return { data: JSON.parse(text) as T, status };
  } catch {
    return { data: null, status };
  }
}
