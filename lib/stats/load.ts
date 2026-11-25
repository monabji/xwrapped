import { HOUR, statsCache } from "@/lib/cache";
import type { Post, Stats } from "@/lib/types";
import { computeStats } from "@/lib/stats/compute";
import { normalizeHandle } from "@/lib/x/handle";
import { XError } from "@/lib/x/errors";
import { fetchProfile } from "@/lib/x/profile";
import { fetchTopPosts } from "@/lib/x/top-posts";
import { fetchRecentPosts } from "@/lib/x/recent";

const STATS_TTL = 6 * HOUR;

function dedupePosts(posts: Post[]): Post[] {
  const seen = new Set<string>();
  return posts.filter((post) => {
    if (seen.has(post.id)) return false;
    seen.add(post.id);
    return true;
  });
}

/**
 * The single read path for a handle. Server-side only; every upstream has a
 * timeout and every failure degrades instead of inventing numbers.
 */
export async function loadStats(rawHandle: string, options: { bypassCache?: boolean } = {}): Promise<Stats> {
  const handle = normalizeHandle(rawHandle);
  if (!handle) {
    throw new XError(
      "invalid_handle",
      "That is not a valid X handle. Handles are 1–15 letters, numbers, or underscores.",
      422,
    );
  }

  const key = `stats:${handle}`;
  if (!options.bypassCache) {
    const cached = statsCache.get(key);
    if (cached) return cached;
  }

  const profile = await fetchProfile(handle);
  const highlights = await fetchTopPosts(handle);

  let recent: Post[] = [];
  let degraded = profile.stale === true || highlights.length === 0;

  // The highlights set is the primary source. Only pay for the SSR request
  // when the account is quiet or the widget came back empty.
  let posts = highlights;
  if (highlights.length < 5) {
    recent = await fetchRecentPosts(handle);
    posts = dedupePosts([...highlights, ...recent]);
    if (highlights.length < 5) degraded = true;
  }

  const stats = computeStats({ profile, posts, recentPosts: recent });
  stats.source.degraded = degraded;
  stats.source.topPosts =
    highlights.length >= 5 ? "syndication" : recent.length > 0 ? "recent" : "none";
  if (highlights.length < 5 && stats.score.label !== "new" && stats.score.label !== "quiet") {
    // Recent posts are not a like-for-like stand-in for the all-time
    // highlights set, so do not rank against a top-post corpus.
    stats.score = {
      ...stats.score,
      value: null,
      percentile: null,
      label: "unscored",
      note: "The highlights set was unavailable, so this account was not ranked. Try again later.",
    };
  }
  if (degraded) {
    stats.coverage.note =
      highlights.length === 0
        ? "The public highlights set was unavailable, so this card uses recent public posts and exact profile totals."
        : "Only a partial public highlights set was available, so this card uses what could be read.";
  }

  // Degraded cards are cheaper to refresh; keep the strong ones for 6 hours.
  statsCache.set(key, stats, degraded ? HOUR : STATS_TTL);
  return stats;
}
