import type {
  Corpus,
  FollowerBucket,
  Post,
  Profile,
  Stats,
  StyleBreakdown,
} from "@/lib/types";
import { COVERAGE_NOTE, FOOTNOTE } from "@/lib/copy/site";
import { pickArchetype, type CopyFeatures } from "@/lib/copy/templates";
import { followerBucket, median, computeScore } from "@/lib/stats/score";
import { defaultCorpus } from "@/lib/corpus";

export type ComputeInput = {
  profile: Profile;
  posts: Post[];
  recentPosts?: Post[];
  /** Likes from a recent public post sample, used only for the activity score. */
  scoreSample?: { likes: number[] };
  corpus?: Corpus;
  now?: Date;
};

const STOPWORDS = new Set(
  `a about above after again against all am an and any are aren't as at be because been before being below between both but by can can't cannot could couldn't did didn't do does doesn't doing don't down during each few for from further had hadn't has hasn't have haven't having he he'd he'll he's her here here's hers herself him himself his how how's i i'd i'll i'm i've if in into is isn't it it's its itself let's me more most mustn't my myself no nor not of off on once only or other ought our ours ourselves out over own same shan't she she'd she'll she's should shouldn't so some such than that that's the their theirs them themselves then there there's these they they'd they'll they're they've this those through to too under until up very was wasn't we we'd we'll we're we've were weren't what what's when when's where where's which while who who's whom why why's with won't would wouldn't you you'd you'll you're you've your yours yourself yourselves just really very much many make made get got going go still also like one two three today now new every even think know want need see thing things time people way day year years amp https http www t co rt via lol im ive dont cant wont thats youre hes shes`
    .split(/\s+/)
    .filter(Boolean),
);

function styleBreakdown(posts: Post[]): StyleBreakdown {
  if (posts.length === 0) return { text: 0, image: 0, video: 0, link: 0 };

  let text = 0;
  let image = 0;
  let video = 0;
  let link = 0;

  for (const post of posts) {
    if (post.media?.type === "video" || post.media?.type === "animated_gif") video++;
    else if (post.media?.type === "photo") image++;
    else if (post.hasLink) link++;
    else text++;
  }

  const counts = [text, image, video, link];
  const total = counts.reduce((sum, value) => sum + value, 0);
  const exact = counts.map((value) => (value / total) * 100);
  const floored = exact.map(Math.floor);
  let remaining = 100 - floored.reduce((sum, value) => sum + value, 0);

  const order = exact
    .map((value, index) => ({ index, fraction: value - Math.floor(value) }))
    .sort((a, b) => b.fraction - a.fraction);

  for (let i = 0; i < order.length && remaining > 0; i++, remaining--) {
    floored[order[i].index] += 1;
  }

  return {
    text: floored[0],
    image: floored[1],
    video: floored[2],
    link: floored[3],
  };
}

/** Most-used meaningful word across the highlights set. Null if nothing repeats. */
export function topWord(posts: Post[]): string | null {
  const counts = new Map<string, { count: number; likes: number }>();

  for (const post of posts) {
    const clean = post.text
      .toLowerCase()
      .replace(/https?:\/\/\S+/g, " ")
      .replace(/@[a-z0-9_]+/g, " ")
      .replace(/#/g, " ")
      .replace(/[^a-z0-9'\s-]/g, " ");

    const seen = new Set<string>();
    for (const word of clean.split(/\s+/)) {
      const token = word.replace(/^'+|'+$/g, "");
      if (token.length < 3 || token.length > 24) continue;
      if (STOPWORDS.has(token)) continue;
      if (/^\d+$/.test(token)) continue;
      if (seen.has(token)) continue;
      seen.add(token);

      const current = counts.get(token) ?? { count: 0, likes: 0 };
      current.count += 1;
      current.likes += post.likes;
      counts.set(token, current);
    }
  }

  const ranked = [...counts.entries()]
    .filter(([, value]) => value.count >= 2)
    .sort(
      ([a, av], [b, bv]) =>
        bv.count - av.count || bv.likes - av.likes || a.localeCompare(b),
    );

  return ranked[0]?.[0] ?? null;
}

function bestYear(posts: Post[]): { year: number; likes: number } | null {
  const years = new Map<number, number>();
  for (const post of posts) {
    const year = new Date(post.createdAt).getUTCFullYear();
    if (!Number.isFinite(year)) continue;
    years.set(year, (years.get(year) ?? 0) + post.likes);
  }
  if (years.size === 0) return null;

  return [...years.entries()]
    .map(([year, likes]) => ({ year, likes }))
    .sort((a, b) => b.likes - a.likes || a.year - b.year)[0];
}

function newestCurrentYear(posts: Post[], currentYear: number) {
  const candidates = posts.filter(
    (post) => new Date(post.createdAt).getUTCFullYear() === currentYear,
  );
  if (candidates.length === 0) return null;
  const best = [...candidates].sort((a, b) => b.likes - a.likes)[0];
  return {
    text: best.text,
    likes: best.likes,
    date: best.createdAt,
    url: best.url,
  };
}

function ageInDays(joined: string | null, now: Date): number | null {
  if (!joined) return null;
  const date = new Date(joined);
  if (Number.isNaN(date.getTime())) return null;
  return Math.max(0, Math.floor((now.getTime() - date.getTime()) / 86_400_000));
}

export function computeStats({
  profile,
  posts,
  recentPosts = [],
  scoreSample,
  corpus = defaultCorpus,
  now = new Date(),
}: ComputeInput): Stats {
  const sorted = [...posts].sort((a, b) => b.likes - a.likes);
  const top = sorted[0] ?? null;
  const likes = sorted.map((post) => post.likes);
  const medianLikes = median(likes);
  const accountAgeDays = ageInDays(profile.joined, now);
  const currentYear = now.getUTCFullYear();
  const bucket: FollowerBucket = followerBucket(profile.followers);
  const style = styleBreakdown(sorted);
  const quoteShare =
    sorted.length > 0 ? (sorted.filter((post) => post.isQuote).length / sorted.length) * 100 : 0;
  const obsession = topWord(sorted);

  const scoreLikes = scoreSample?.likes ?? [];
  const bucketRows = corpus.accounts.filter((row) => row.bucket === bucket).length;
  const score =
    scoreLikes.length > 0
      ? computeScore({
          followers: profile.followers,
          following: profile.following,
          lifetimePosts: profile.lifetimePosts,
          accountAgeDays,
          medianLikes: median(scoreLikes),
          samplePosts: scoreLikes.length,
          corpus,
        })
      : {
          value: null,
          percentile: null,
          bucket,
          label: "unscored" as const,
          sampleSize: bucketRows,
          samplePosts: 0,
          note: "No recent public post sample was available, so this account was not ranked.",
        };

  const features: CopyFeatures = {
    handle: profile.handle,
    followers: profile.followers,
    following: profile.following,
    lifetimePosts: profile.lifetimePosts,
    accountAgeDays,
    topPostsCount: sorted.length,
    likesOnTopPosts: likes.reduce((sum, value) => sum + value, 0),
    topPostLikes: top?.likes ?? 0,
    medianLikes,
    topPostReplies: top?.replies ?? 0,
    style,
    avgPostLength:
      sorted.length > 0
        ? sorted.reduce((sum, post) => sum + post.text.length, 0) / sorted.length
        : 0,
    quoteShare,
    joinedYear: profile.joined ? new Date(profile.joined).getUTCFullYear() : null,
    obsession,
    bucket,
  };

  return {
    handle: profile.handle,
    name: profile.name,
    avatar: profile.avatar,
    banner: profile.banner,
    bio: profile.bio,
    verified: profile.verified,
    protected: profile.protected,
    followers: profile.followers,
    following: profile.following,
    lifetimePosts: profile.lifetimePosts,
    lifetimeLikesGiven: profile.lifetimeLikesGiven,
    mediaCount: profile.mediaCount,
    accountCreated: profile.joined,
    accountAgeDays,
    topPostsCount: sorted.length,
    likesOnTopPosts: features.likesOnTopPosts,
    topPost: top
      ? {
          text: top.text,
          likes: top.likes,
          date: top.createdAt,
          url: top.url,
          media: top.media?.url ?? null,
          mediaType: top.media?.type ?? null,
          replies: top.replies,
          retweets: top.retweets,
          quotes: top.quotes,
        }
      : null,
    bestYear: bestYear(sorted),
    bestCurrentYear: newestCurrentYear(sorted, currentYear),
    currentYear,
    style,
    obsession,
    score,
    archetype: pickArchetype(features),
    coverage: {
      topPosts: sorted.length,
      recentPosts: recentPosts.length,
      note: COVERAGE_NOTE,
    },
    source: {
      profile: profile.source,
      topPosts: "syndication",
      degraded: Boolean(profile.stale) || sorted.length === 0,
    },
    generatedAt: now.toISOString(),
  };
}

export { FOOTNOTE };
