import { profileCache, HOUR } from "@/lib/cache";
import type { Profile } from "@/lib/types";
import { fetchJson, fetchText } from "@/lib/x/http";
import { notFound, protectedAccount, upstream } from "@/lib/x/errors";
import { parseFxProfile, parseSsrProfile } from "@/lib/x/parse";

const PROFILE_TTL = 6 * HOUR;

type LoadOptions = { revalidate?: number; bypassCache?: boolean };

/**
 * Profile totals, most exact source first:
 *   1. FxTwitter (followers, following, posts, likes given, media, joined)
 *   2. x.com logged-out SSR (same, minus likes given)
 * A previously cached profile is served stale rather than failing the card.
 */
export async function fetchProfile(handle: string, options: LoadOptions = {}): Promise<Profile> {
  const key = `profile:${handle}`;
  if (!options.bypassCache) {
    const cached = profileCache.get(key);
    if (cached) return cached;
  }

  let fxError: unknown = null;

  try {
    const { data, status } = await fetchJson<unknown>(
      `https://api.fxtwitter.com/${encodeURIComponent(handle)}`,
      { timeoutMs: 10_000, retries: 1, revalidate: options.revalidate ?? 21_600 },
    );

    if (status === 200 && data) {
      const parsed = parseFxProfile(data, handle);
      if (parsed) {
        if (parsed.protected) throw protectedAccount(handle);
        if (parsed.followers === 0 && parsed.lifetimePosts === 0) {
          // An all-zero profile is usually a suspended shell; confirm via SSR.
          fxError = new Error("empty fx profile");
        } else {
          profileCache.set(key, parsed, PROFILE_TTL);
          return parsed;
        }
      }
    } else if (status === 404) {
      fxError = new Error("fxtwitter 404");
    } else if (status === 401 || status === 403) {
      // A block or rate limit is not proof of a protected account. Let the
      // SSR fallback make the call.
      fxError = new Error(`fxtwitter ${status}`);
    } else {
      fxError = new Error(`fxtwitter ${status}`);
    }
  } catch (error) {
    if (error instanceof Error && error.name === "XError") throw error;
    fxError = error;
  }

  try {
    const { text, status } = await fetchText(`https://x.com/${encodeURIComponent(handle)}`, {
      timeoutMs: 12_000,
      retries: 1,
      revalidate: options.revalidate ?? 21_600,
    });

    if (status === 404) throw notFound(handle);

    const parsed = parseSsrProfile(text, handle);
    if (parsed) {
      if (parsed.protected) throw protectedAccount(handle);
      profileCache.set(key, parsed, PROFILE_TTL);
      return parsed;
    }

    const lower = text.toLowerCase();
    if (
      lower.includes("this account doesn’t exist") ||
      lower.includes("this account doesn't exist") ||
      lower.includes("account suspended") ||
      lower.includes("user not found")
    ) {
      throw notFound(handle);
    }

    throw upstream("X's profile page answered in an unexpected shape.");
  } catch (error) {
    if (error instanceof Error && error.name === "XError") throw error;
    if (fxError) {
      const stale = profileCache.getStale(key);
      if (stale) return { ...stale, stale: true };
      throw upstream("We could not reach either profile source. Try again in a moment.");
    }
    throw upstream();
  }
}
