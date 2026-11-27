import { HOUR, scoreSampleCache } from "@/lib/cache";
import type { Post } from "@/lib/types";
import { fetchJson } from "@/lib/x/http";
import { fetchRecentPosts } from "@/lib/x/recent";

type FxStatus = {
  id?: string;
  likes?: number;
  author?: { screen_name?: string };
};

type FxStatuses = {
  code?: number;
  results?: FxStatus[];
  cursor?: { bottom?: string | null };
};

const TTL = 6 * HOUR;

/**
 * Engagement sample for the activity score. This is deliberately a recent
 * public-post sample, not the all-time highlights set: it is available for
 * almost every account and gives every account the same measurement.
 *
 * Fallback order:
 *   1. FxTwitter profile statuses (two pages at most)
 *   2. x.com logged-out SSR recent posts
 * If neither yields at least one post, the account is not scored.
 */
export async function fetchScoreSample(
  handle: string,
): Promise<{ likes: number[]; source: string } | null> {
  const key = `score:${handle}`;
  const cached = scoreSampleCache.get(key);
  if (cached) return cached;

  const likes: number[] = [];
  const seen = new Set<string>();
  let cursor: string | null = null;

  for (let page = 0; page < 2; page++) {
    let data: FxStatuses | null = null;

    // 404s from this endpoint are occasionally transient; one retry is cheap.
    for (let attempt = 0; attempt < 2 && !data; attempt++) {
      const url: string = `https://api.fxtwitter.com/2/profile/${encodeURIComponent(handle)}/statuses?count=100${
        cursor ? `&cursor=${encodeURIComponent(cursor)}` : ""
      }`;
      const response: { data: FxStatuses | null; status: number } = await fetchJson<FxStatuses>(url, {
        timeoutMs: 12_000,
        retries: 0,
        revalidate: 0,
      });
      if (response.status === 200 && response.data?.results) {
        data = response.data;
      } else if (response.status !== 200) {
        break;
      }
    }

    if (!data) break;

    for (const status of data.results ?? []) {
      if ((status.author?.screen_name ?? "").toLowerCase() !== handle) continue;
      const id = String(status.id ?? "");
      if (!id || seen.has(id)) continue;
      seen.add(id);
      if (typeof status.likes === "number" && status.likes >= 0) likes.push(status.likes);
    }

    cursor = data.cursor?.bottom ?? null;
    if (!cursor) break;
  }

  if (likes.length > 0) {
    const sample = { likes, source: "fxtwitter-statuses" };
    scoreSampleCache.set(key, sample, TTL);
    return sample;
  }

  // x.com SSR is the same kind of recent-public-post sample, just a second source.
  const recent: Post[] = await fetchRecentPosts(handle);
  if (recent.length > 0) {
    const sample = { likes: recent.map((post) => post.likes), source: "x-ssr-recent" };
    scoreSampleCache.set(key, sample, TTL);
    return sample;
  }

  return null;
}
