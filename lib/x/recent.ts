import { HOUR, recentPostsCache } from "@/lib/cache";
import type { Post } from "@/lib/types";
import { fetchText } from "@/lib/x/http";
import { parseSsrRecentPosts } from "@/lib/x/parse";

const RECENT_TTL = 2 * HOUR;

/**
 * ~8 recent posts from logged-out x.com SSR. Optional enrichment and the
 * degraded fallback when the syndication highlights set is unavailable.
 * Never the basis for a claim about a full year.
 */
export async function fetchRecentPosts(
  handle: string,
  options: { bypassCache?: boolean } = {},
): Promise<Post[]> {
  const key = `recent:${handle}`;
  if (!options.bypassCache) {
    const cached = recentPostsCache.get(key);
    if (cached) return cached;
  }

  try {
    const { text, status } = await fetchText(`https://x.com/${encodeURIComponent(handle)}`, {
      timeoutMs: 12_000,
      retries: 1,
      revalidate: 7_200,
    });
    if (status >= 400) return recentPostsCache.getStale(key) ?? [];

    const posts = parseSsrRecentPosts(text, handle);
    if (posts.length > 0) recentPostsCache.set(key, posts, RECENT_TTL);
    return posts;
  } catch {
    return recentPostsCache.getStale(key) ?? [];
  }
}
