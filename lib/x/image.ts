import { HOUR, imageCache } from "@/lib/cache";

const ALLOWED_HOSTS = new Set(["pbs.twimg.com", "abs.twimg.com"]);

/**
 * Fetch a public image and inline it as a data URI so the card renderer stays
 * network-free. Returns null on any failure; the card falls back to initials.
 */
export async function fetchImageDataUri(
  url: string | null | undefined,
  options: { maxBytes?: number; timeoutMs?: number } = {},
): Promise<string | null> {
  if (!url) return null;
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }
  if (parsed.protocol !== "https:" || !ALLOWED_HOSTS.has(parsed.hostname)) return null;

  const key = `img:${url}`;
  const cached = imageCache.get(key);
  if (cached) return cached;

  const maxBytes = options.maxBytes ?? 700_000;

  try {
    const response = await fetch(url, {
      headers: {
        "user-agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        accept: "image/avif,image/webp,image/png,image/jpeg,*/*;q=0.8",
      },
      signal: AbortSignal.timeout(options.timeoutMs ?? 8_000),
      next: { revalidate: 86_400 },
    });

    if (!response.ok) return null;

    const type = response.headers.get("content-type")?.split(";")[0]?.trim() ?? "";
    if (!/^image\/(jpeg|png|webp)$/.test(type)) return null;

    const length = Number(response.headers.get("content-length") ?? 0);
    if (length > maxBytes) return null;

    const buffer = Buffer.from(await response.arrayBuffer());
    if (buffer.byteLength > maxBytes) return null;

    const uri = `data:${type};base64,${buffer.toString("base64")}`;
    imageCache.set(key, uri, 24 * HOUR);
    return uri;
  } catch {
    return null;
  }
}

/** The 400×400 variant of a pbs.twimg.com avatar, when it is one. */
export function avatarVariant(url: string | null | undefined): string | null {
  if (!url) return null;
  return url.replace(/_(normal|bigger|mini|x96)\.(jpg|jpeg|png|webp)$/i, "_400x400.$2");
}

/** Ask pbs.twimg.com for a reasonably sized thumbnail instead of the original. */
export function mediaVariant(url: string | null | undefined): string | null {
  if (!url) return null;
  if (url.includes("pbs.twimg.com/media/")) {
    return `${url.split("?")[0]}?format=jpg&name=small`;
  }
  if (url.includes("pbs.twimg.com/amplify_video_thumb/")) {
    return url;
  }
  return url;
}
