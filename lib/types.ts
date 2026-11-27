export type Profile = {
  handle: string;
  name: string;
  bio: string;
  avatar: string;
  banner?: string;
  verified: boolean;
  protected: boolean;
  followers: number;
  following: number;
  lifetimePosts: number;
  /** FxTwitter exposes likes given; X's logged-out SSR does not. */
  lifetimeLikesGiven: number | null;
  mediaCount: number | null;
  joined: string | null;
  source: "fxtwitter" | "x-ssr";
  /** True when served from a previous cache after an upstream failure. */
  stale?: boolean;
};

export type MediaKind = "photo" | "video" | "animated_gif";

export type PostMedia = {
  type: MediaKind;
  /** Highest resolution thumbnail available. */
  url: string;
  width?: number;
  height?: number;
  alt?: string;
};

export type Post = {
  id: string;
  text: string;
  createdAt: string;
  likes: number;
  retweets: number;
  replies: number;
  quotes: number;
  lang: string;
  url: string;
  media: PostMedia | null;
  hasLink: boolean;
  isQuote: boolean;
};

export type StyleBreakdown = {
  text: number;
  image: number;
  video: number;
  link: number;
};

export type Score = {
  /** 0–100, null when the account cannot be scored honestly. */
  value: number | null;
  /** Percentile within the follower bucket, null when unscored. */
  percentile: number | null;
  bucket: FollowerBucket;
  label: "scored" | "new" | "quiet" | "unscored";
  /** Reference accounts in this bucket. */
  sampleSize: number;
  /** Recent public posts in the account's own engagement sample. */
  samplePosts: number;
  note?: string;
};

export type FollowerBucket = "<1k" | "1k–10k" | "10k–100k" | "100k–1M" | "1M+";

export type Stats = {
  handle: string;
  name: string;
  avatar: string;
  banner?: string;
  bio: string;
  verified: boolean;
  protected: boolean;
  followers: number;
  following: number;
  lifetimePosts: number;
  lifetimeLikesGiven: number | null;
  mediaCount: number | null;
  accountCreated: string | null;
  accountAgeDays: number | null;
  topPostsCount: number;
  likesOnTopPosts: number;
  topPost: {
    text: string;
    likes: number;
    date: string;
    url: string;
    media: string | null;
    mediaType: MediaKind | null;
    replies: number;
    retweets: number;
    quotes: number;
  } | null;
  bestYear: { year: number; likes: number } | null;
  bestCurrentYear: {
    text: string;
    likes: number;
    date: string;
    url: string;
  } | null;
  currentYear: number;
  style: StyleBreakdown;
  obsession: string | null;
  score: Score;
  archetype: {
    id: string;
    name: string;
    blurb: string;
  };
  /** Honest coverage metadata rendered on every card. */
  coverage: {
    topPosts: number;
    recentPosts: number;
    note: string;
  };
  source: {
    profile: "fxtwitter" | "x-ssr";
    topPosts: "syndication" | "recent" | "none";
    degraded: boolean;
  };
  generatedAt: string;
};

export type CardFormat = "4x5" | "9x16";

export type CorpusRow = {
  handle: string;
  bucket: FollowerBucket;
  followers: number;
  following: number;
  lifetimePosts: number;
  accountAgeDays: number;
  /** Number of recent public posts in the engagement sample. */
  samplePosts: number;
  /** Median likes across that sample. */
  medianLikes: number;
  likesOnSample: number;
  verified: boolean;
};

export type Corpus = {
  generatedAt: string;
  source: string;
  note: string;
  accounts: CorpusRow[];
};
