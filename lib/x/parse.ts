import type { Post, PostMedia, Profile } from "@/lib/types";

const HTML_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

function decodeEntities(value: string): string {
  return value.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, entity: string) => {
    if (entity.startsWith("#x")) {
      return String.fromCodePoint(parseInt(entity.slice(2), 16));
    }
    if (entity.startsWith("#")) {
      return String.fromCodePoint(parseInt(entity.slice(1), 10));
    }
    return HTML_ENTITIES[entity.toLowerCase()] ?? match;
  });
}

/** Decode the contents of a JSON string captured from escaped HTML. */
function decodeJsonString(value: string): string {
  try {
    const parsed = JSON.parse(`"${value}"`) as string;
    // The Relay payload is JSON-escaped twice in places, so one pass can
    // leave literal \n sequences behind. Decode those for display.
    return parsed
      .replace(/\\n/g, "\n")
      .replace(/\\t/g, "\t")
      .replace(/\\"/g, '"')
      .replace(/\\\\/g, "\\");
  } catch {
    return decodeEntities(value.replace(/\\n/g, "\n").replace(/\\"/g, '"').replace(/\\\\/g, "\\"));
  }
}

function safeImage(url: string | null | undefined): string | null {
  if (!url) return null;
  return /^https:\/\/pbs\.twimg\.com\//.test(url) ? url : null;
}

function toIso(value: string | number | null | undefined): string | null {
  if (value === null || value === undefined || value === "") return null;
  const date = typeof value === "number" ? new Date(value) : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function cleanText(text: string, tweet: RawSyndicationTweet): string {
  let value = decodeEntities(text);

  const urls = tweet.entities?.urls ?? [];
  for (const entity of urls) {
    if (!entity.url) continue;
    const replacement = entity.display_url || entity.expanded_url || "";
    if (replacement) value = value.split(entity.url).join(replacement);
  }

  for (const media of tweet.extended_entities?.media ?? []) {
    if (media.url) value = value.split(media.url).join("");
    if (media.display_url) value = value.split(media.display_url).join("");
  }

  if (tweet.quoted_status_permalink?.expanded) {
    value = value.replace(tweet.quoted_status_permalink.expanded, "");
    const short = tweet.quoted_status_permalink.url;
    if (short) value = value.split(short).join("");
  }

  return value.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").replace(/[ \t]{2,}/g, " ").trim();
}

export type RawSyndicationTweet = {
  id_str?: string | number;
  created_at?: string;
  full_text?: string;
  text?: string;
  favorite_count?: number;
  retweet_count?: number;
  reply_count?: number;
  quote_count?: number;
  lang?: string;
  permalink?: string;
  is_quote_status?: boolean;
  quoted_status_id_str?: string;
  quoted_status_permalink?: { expanded?: string; url?: string };
  entities?: {
    urls?: Array<{ url?: string; display_url?: string; expanded_url?: string }>;
    media?: unknown[];
  };
  extended_entities?: {
    media?: Array<{
      type?: string;
      media_url_https?: string;
      url?: string;
      display_url?: string;
      ext_alt_text?: string | null;
      original_info?: { width?: number; height?: number };
      video_info?: unknown;
    }>;
  };
  user?: { screen_name?: string };
};

export type RawSyndicationEntry = {
  type?: string;
  content?: { tweet?: RawSyndicationTweet };
};

export function extractNextData(html: string): unknown | null {
  const match = html.match(
    /<script[^>]+id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/i,
  );
  if (!match) return null;
  try {
    return JSON.parse(match[1]) as unknown;
  } catch {
    return null;
  }
}

/** Parse the syndication widget payload into normalized posts. */
export function parseSyndicationPosts(html: string, handle: string): Post[] {
  const data = extractNextData(html) as
    | {
        props?: {
          pageProps?: {
            timeline?: { entries?: RawSyndicationEntry[] };
          };
        };
      }
    | null;

  const entries = data?.props?.pageProps?.timeline?.entries;
  if (!Array.isArray(entries)) return [];

  const posts: Post[] = [];
  const seen = new Set<string>();

  for (const entry of entries) {
    const tweet = entry?.content?.tweet;
    if (!tweet) continue;

    const author = tweet.user?.screen_name?.toLowerCase();
    if (author && author !== handle.toLowerCase()) continue;

    const id = String(tweet.id_str ?? "");
    if (!id || seen.has(id)) continue;
    seen.add(id);

    const createdAt = toIso(tweet.created_at);
    if (!createdAt) continue;

    const text = cleanText(tweet.full_text || tweet.text || "", tweet);
    const media = normalizeMedia(tweet);
    const hasLink =
      Boolean(tweet.quoted_status_id_str) ||
      (tweet.entities?.urls?.length ?? 0) > 0;

    posts.push({
      id,
      text: text || (media ? "" : "(media post)"),
      createdAt,
      likes: Math.max(0, tweet.favorite_count ?? 0),
      retweets: Math.max(0, tweet.retweet_count ?? 0),
      replies: Math.max(0, tweet.reply_count ?? 0),
      quotes: Math.max(0, tweet.quote_count ?? 0),
      lang: tweet.lang ?? "und",
      url: tweet.permalink
        ? `https://x.com${tweet.permalink}`
        : `https://x.com/${handle}/status/${id}`,
      media,
      hasLink,
      isQuote: Boolean(tweet.is_quote_status || tweet.quoted_status_id_str),
    });
  }

  return posts.sort((a, b) => b.likes - a.likes || +new Date(b.createdAt) - +new Date(a.createdAt));
}

function normalizeMedia(tweet: RawSyndicationTweet): PostMedia | null {
  const media = tweet.extended_entities?.media?.[0];
  if (!media?.media_url_https) return null;

  const type =
    media.type === "video" || media.type === "animated_gif" ? media.type : "photo";

  const url = safeImage(media.media_url_https);
  if (!url) return null;

  return {
    type,
    url,
    width: media.original_info?.width,
    height: media.original_info?.height,
    alt: media.ext_alt_text ?? undefined,
  };
}

type FxUser = {
  screen_name?: string;
  name?: string;
  description?: string;
  avatar_url?: string;
  banner_url?: string;
  followers?: number;
  following?: number;
  likes?: number;
  media_count?: number;
  tweets?: number;
  joined?: string;
  protected?: boolean;
  verification?: { verified?: boolean; type?: string };
};

export function parseFxProfile(json: unknown, fallbackHandle: string): Profile | null {
  const user = (json as { user?: FxUser } | null)?.user;
  if (!user) return null;

  const handle = (user.screen_name || fallbackHandle).toLowerCase();
  if (!handle) return null;

  const joined = toIso(user.joined);
  const avatar = safeImage((user.avatar_url || "").replace("_normal.", "_400x400.")) ?? "";

  return {
    handle,
    name: user.name?.trim() || handle,
    bio: user.description || "",
    avatar,
    banner: user.banner_url,
    verified:
      user.verification?.verified === true ||
      ["individual", "business", "government"].includes(user.verification?.type ?? ""),
    protected: Boolean(user.protected),
    followers: Math.max(0, user.followers ?? 0),
    following: Math.max(0, user.following ?? 0),
    lifetimePosts: Math.max(0, user.tweets ?? 0),
    lifetimeLikesGiven:
      typeof user.likes === "number" && user.likes > 0 ? user.likes : null,
    mediaCount: typeof user.media_count === "number" ? user.media_count : null,
    joined,
    source: "fxtwitter",
  };
}

/**
 * The logged-out x.com profile HTML embeds a Relay payload with escaped JSON.
 * These patterns are deliberately narrow: if X reshapes the payload we return
 * null and the caller degrades rather than serving invented numbers.
 */
export function parseSsrProfile(html: string, fallbackHandle: string): Profile | null {
  const core = html.match(
    /\\"core\\":\{\\"created_at_ms\\":(\d+),\\"name\\":\\"((?:[^\\"]|\\.)*?)\\",\\"screen_name\\":\\"([^\\"]+)\\"/,
  );
  if (!core) return null;

  const counts = html.match(
    /\\"relationship_counts\\":\{\\"followers\\":(\d+),\\"following\\":(\d+)\}/,
  );
  if (!counts) return null;

  const tweetCounts = html.match(/\\"tweet_counts\\":\{\\"(?:media_tweets\\":\d+,\\"tweets|tweets)\\":(\d+)/);
  const joined = Number(core[1]);
  const name = decodeJsonString(core[2]);
  const handle = core[3].toLowerCase() || fallbackHandle;

  const bioMatch = html.match(/\\"profile_bio\\":\{\\"description\\":\\"((?:[^\\"]|\\.)*?)\\"/);
  const avatarMatch = html.match(
    /https:\/\/pbs\.twimg\.com\/profile_images\/[^"\\\s]+?_400x400\.jpg/,
  );
  const bannerMatch = html.match(
    /https:\/\/pbs\.twimg\.com\/profile_banners\/[^"\\\s]+/,
  );
  const verifiedMatch = html.match(/\\"verification\\":\{\\"is_blue_verified\\":(true|false)/);
  const protectedMatch = html.match(/\\"privacy\\":\{\\"protected\\":(true|false)/);
  const mediaMatch = html.match(/\\"media_tweets\\":(\d+)/);

  return {
    handle,
    name: name.trim() || handle,
    bio: bioMatch ? decodeJsonString(bioMatch[1]) : "",
    avatar: safeImage(avatarMatch?.[0]) ?? "",
    banner: bannerMatch?.[0],
    verified: verifiedMatch?.[1] === "true",
    protected: protectedMatch?.[1] === "true",
    followers: Number(counts[1]),
    following: Number(counts[2]),
    lifetimePosts: tweetCounts ? Number(tweetCounts[1]) : 0,
    lifetimeLikesGiven: null,
    mediaCount: mediaMatch ? Number(mediaMatch[1]) : null,
    joined: new Date(joined).toISOString(),
    source: "x-ssr",
  };
}

/**
 * Pull recent posts out of the escaped Relay payload on x.com/<handle>.
 * Best effort: this is enrichment, never the only source of a card.
 *
 * The SSR payload contains the profile's originals timeline plus nested
 * quoted tweets. We only keep entries whose nearest author is the requested
 * handle, so a quoted account's text never gets attributed to them.
 */
export function parseSsrRecentPosts(html: string, handle: string): Post[] {
  const posts: Post[] = [];
  const seen = new Set<string>();
  const pattern =
    /\\"counts\\":\{\\"(?:bookmark_count\\":\d+,)?\\"favorite_count\\":(\d+),\\"quote_count\\":(\d+),\\"reply_count\\":(\d+),\\"retweet_count\\":(\d+)\},\\"details\\":\{\\"cashtag_entities\\":\[[^\]]*\],\\"created_at_ms\\":(\d+),\\"display_text_range\\":\[[^\]]*\],\\"full_text\\":\\"((?:[^\\"]|\\.)*?)\\"/g;

  const matches: RegExpExecArray[] = [];
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(html)) !== null) matches.push(match);

  for (let index = 0; index < matches.length; index++) {
    const current = matches[index];
    const [, likes, quotes, replies, retweets, createdAtMs, rawText] = current;
    const start = current.index;

    // The author object immediately before this tweet's details is the
    // account the text belongs to.
    const prefix = html.slice(Math.max(0, start - 12_000), start);
    const authorMatches = [...prefix.matchAll(/\\"core\\":\{\\"name\\":\\"(?:[^\\"]|\\.)*?\\",\\"screen_name\\":\\"([^\\"]+)\\"/g)];
    const author = authorMatches.at(-1)?.[1]?.toLowerCase();
    if (author !== handle) continue;

    const idMatches = [...prefix.matchAll(/\\"rest_id\\":\\"(\d+)\\",\\"result\\":\{\\"__isTweetResult\\":\\"Tweet\\"/g)];
    const id = idMatches.at(-1)?.[1];

    const windowEnd = index + 1 < matches.length ? matches[index + 1].index : start + 6_000;
    const window = html.slice(start, Math.min(windowEnd, start + 8_000));

    let text = decodeJsonString(rawText);
    const note = window.match(
      /\\"note_tweet\\":\{\\"is_expandable\\":(?:true|false),[\s\S]*?\\"text\\":\\"((?:[^\\"]|\\.)*?)\\"/,
    );
    if (note) {
      const noteText = decodeJsonString(note[1]);
      if (noteText.length > text.length) text = noteText;
    }

    const createdAt = toIso(Number(createdAtMs));
    if (!createdAt) continue;

    const key = `${createdAt}:${text.slice(0, 40)}`;
    if (seen.has(key)) continue;
    seen.add(key);

    const mediaMatch = window.match(
      /\\"media_url_https\\":\\"([^\\"]+)\\"[\s\S]{0,500}?\\"type\\":\\"(photo|video|animated_gif)\\"/,
    );
    const media: PostMedia | null = mediaMatch
      ? {
          type: mediaMatch[2] as PostMedia["type"],
          url: mediaMatch[1],
        }
      : null;

    posts.push({
      id: id ?? `${createdAtMs}`,
      text: cleanSsrText(text) || (media ? "" : "(media post)"),
      createdAt,
      likes: Number(likes),
      retweets: Number(retweets),
      replies: Number(replies),
      quotes: Number(quotes),
      lang: "und",
      url: id ? `https://x.com/${handle}/status/${id}` : `https://x.com/${handle}`,
      media,
      hasLink: /https?:\/\//.test(text),
      isQuote: false,
    });
  }

  return posts
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    .slice(0, 10);
}

function cleanSsrText(value: string): string {
  return decodeEntities(value)
    .replace(/https:\/\/t\.co\/\w+/g, "")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
