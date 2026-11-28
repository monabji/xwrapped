import { HOUR, topPostsCache } from "@/lib/cache";
import type { Post } from "@/lib/types";
import { fetchText } from "@/lib/x/http";
import { parseSyndicationPosts } from "@/lib/x/parse";

const TOP_POSTS_TTL = 24 * HOUR;

/**
 * X's public syndication widget. It returns the account's ~100 most-liked
 * public posts of all time, not a timeline. No pagination exists in the
 * payload, so callers must treat this as a highlights set.
 */
export async function fetchTopPosts(handle: string, options: { bypassCache?: boolean } = {}): Promise<Post[]> {
  const key = `top:${handle}`;
  if (!options.bypassCache) {
    const cached = topPostsCache.get(key);
    if (cached) return cached;
  }

  try {
    const { text, status } = await fetchText(
      `https://syndication.twitter.com/srv/timeline-profile/screen-name/${encodeURIComponent(handle)}`,
      { timeoutMs: 15_000, retries: 2, revalidate: 86_400 },
    );

    if (status >= 400) {
      const stale = topPostsCache.getStale(key);
      return stale ?? [];
    }

    const posts = parseSyndicationPosts(text, handle).slice(0, 100);
    if (posts.length > 0) topPostsCache.set(key, posts, TOP_POSTS_TTL);
    return posts;
  } catch {
    return topPostsCache.getStale(key) ?? [];
  }
}
