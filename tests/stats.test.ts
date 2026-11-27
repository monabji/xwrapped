import { describe, expect, it } from "vitest";
import type { Corpus, CorpusRow, Post, Profile } from "../lib/types";
import { computeStats, topWord } from "../lib/stats/compute";
import { computeScore, followerBucket, median, weightedScore } from "../lib/stats/score";
import { pickArchetype } from "../lib/copy/templates";

const profile: Profile = {
  handle: "demo",
  name: "Demo Account",
  bio: "Building things.",
  avatar: "https://pbs.twimg.com/profile_images/1/x_normal.jpg",
  verified: true,
  protected: false,
  followers: 25_000,
  following: 500,
  lifetimePosts: 12_000,
  lifetimeLikesGiven: 3_000,
  mediaCount: 900,
  joined: "2015-01-01T00:00:00.000Z",
  source: "fxtwitter",
};

function post(overrides: Partial<Post> & { id: string; likes: number; createdAt: string }): Post {
  return {
    text: "",
    retweets: 0,
    replies: 0,
    quotes: 0,
    lang: "en",
    url: `https://x.com/demo/status/${overrides.id}`,
    media: null,
    hasLink: false,
    isQuote: false,
    ...overrides,
  };
}

const posts: Post[] = [
  post({
    id: "1",
    likes: 1_000,
    createdAt: "2024-03-01T00:00:00.000Z",
    text: "shipping a small thing today, shipping again tomorrow",
    replies: 100,
    quotes: 10,
    media: { type: "photo", url: "https://pbs.twimg.com/media/x.jpg" },
  }),
  post({
    id: "2",
    likes: 5_000,
    createdAt: "2025-06-01T00:00:00.000Z",
    text: "a long thread about shipping products people want",
    hasLink: true,
  }),
  post({
    id: "3",
    likes: 2_000,
    createdAt: "2026-02-01T00:00:00.000Z",
    text: "moving pictures",
    media: { type: "video", url: "https://pbs.twimg.com/amplify_video_thumb/x.jpg" },
    isQuote: true,
  }),
  post({
    id: "4",
    likes: 300,
    createdAt: "2026-04-01T00:00:00.000Z",
    text: "photo dump",
    media: { type: "photo", url: "https://pbs.twimg.com/media/y.jpg" },
  }),
  post({
    id: "5",
    likes: 100,
    createdAt: "2023-01-01T00:00:00.000Z",
    text: "old post",
  }),
  post({
    id: "6",
    likes: 50,
    createdAt: "2021-01-01T00:00:00.000Z",
    text: "older post",
  }),
];

function corpusRow(handle: string, index: number): CorpusRow {
  return {
    handle,
    bucket: "10k–100k",
    followers: 10_000 + index * 1_000,
    following: 400,
    lifetimePosts: 2_000 + index * 1_000,
    accountAgeDays: 1_500 + index * 100,
    samplePosts: 40,
    medianLikes: 100 + index * 150,
    likesOnSample: 50_000,
    verified: index % 2 === 0,
  };
}

const corpus: Corpus = {
  generatedAt: "2026-12-03T00:00:00.000Z",
  source: "test",
  note: "test corpus",
  accounts: Array.from({ length: 15 }, (_, index) => corpusRow(`ref${index}`, index)),
};

describe("followerBucket", () => {
  it("maps the five documented tiers", () => {
    expect(followerBucket(999)).toBe("<1k");
    expect(followerBucket(1_000)).toBe("1k–10k");
    expect(followerBucket(9_999)).toBe("1k–10k");
    expect(followerBucket(10_000)).toBe("10k–100k");
    expect(followerBucket(99_999)).toBe("10k–100k");
    expect(followerBucket(100_000)).toBe("100k–1M");
    expect(followerBucket(999_999)).toBe("100k–1M");
    expect(followerBucket(1_000_000)).toBe("1M+");
  });
});

describe("computeStats", () => {
  const scoreSample = { likes: [120, 240, 360, 480, 600, 900] };
  const stats = computeStats({
    profile,
    posts,
    scoreSample,
    corpus,
    now: new Date("2026-12-03T12:00:00.000Z"),
  });

  it("uses exact profile totals", () => {
    expect(stats.followers).toBe(25_000);
    expect(stats.following).toBe(500);
    expect(stats.lifetimePosts).toBe(12_000);
    expect(stats.accountAgeDays).toBeGreaterThan(4_000);
  });

  it("sums likes and picks the #1 post", () => {
    expect(stats.likesOnTopPosts).toBe(8_450);
    expect(stats.topPost?.likes).toBe(5_000);
    expect(stats.topPostsCount).toBe(6);
  });

  it("computes best year and current-year best separately", () => {
    expect(stats.bestYear).toEqual({ year: 2025, likes: 5_000 });
    expect(stats.bestCurrentYear?.likes).toBe(2_000);
    expect(stats.currentYear).toBe(2026);
  });

  it("produces style percentages that sum to 100", () => {
    const total =
      stats.style.text + stats.style.image + stats.style.video + stats.style.link;
    expect(total).toBe(100);
    expect(stats.style.image).toBeGreaterThan(0);
    expect(stats.style.video).toBeGreaterThan(0);
    expect(stats.style.link).toBeGreaterThan(0);
  });

  it("finds a real obsession and ignores stopwords", () => {
    expect(stats.obsession).toBe("shipping");
    expect(topWord(posts)).toBe("shipping");
  });

  it("returns a deterministic archetype and scored activity", () => {
    expect(stats.archetype.name).toBe(
      computeStats({ profile, posts, scoreSample, corpus }).archetype.name,
    );
    expect(stats.score.label).toBe("scored");
    expect(stats.score.value).toBeGreaterThanOrEqual(1);
    expect(stats.score.value).toBeLessThanOrEqual(99);
    expect(stats.score.percentile).toBeGreaterThanOrEqual(1);
    expect(stats.score.percentile).toBeLessThanOrEqual(99);
    expect(stats.score.sampleSize).toBe(15);
    expect(stats.score.samplePosts).toBe(6);
  });

  it("does not pretend to score without a recent-post sample", () => {
    const noSample = computeStats({ profile, posts, corpus });
    expect(noSample.score.label).toBe("unscored");
    expect(noSample.score.value).toBeNull();
    expect(noSample.score.samplePosts).toBe(0);
  });

  it("keeps the honesty footnote metadata", () => {
    expect(stats.coverage.note).toContain("Top posts");
    expect(stats.source.topPosts).toBe("syndication");
  });
});

describe("score guardrails", () => {
  const base = {
    followers: 25_000,
    following: 500,
    lifetimePosts: 12_000,
    accountAgeDays: 1_000,
    medianLikes: 500,
    samplePosts: 20,
    corpus,
  };

  it("labels accounts younger than 30 days as new", () => {
    const score = computeScore({ ...base, accountAgeDays: 29 });
    expect(score.label).toBe("new");
    expect(score.value).toBeNull();
    expect(score.percentile).toBeNull();
  });

  it("labels accounts with fewer than 5 top posts as quiet", () => {
    const score = computeScore({ ...base, samplePosts: 4 });
    expect(score.label).toBe("quiet");
    expect(score.value).toBeNull();
  });

  it("refuses to rank an underfilled bucket", () => {
    const thin: Corpus = { ...corpus, accounts: corpus.accounts.slice(0, 5) };
    const score = computeScore({ ...base, corpus: thin });
    expect(score.label).toBe("unscored");
    expect(score.value).toBeNull();
  });

  it("is monotonic for increasing impact, all else equal", () => {
    const low = computeScore({ ...base, medianLikes: 50 }).value ?? 0;
    const mid = computeScore({ ...base, medianLikes: 1_000 }).value ?? 0;
    const high = computeScore({ ...base, medianLikes: 50_000 }).value ?? 0;
    expect(low).toBeLessThan(mid);
    expect(mid).toBeLessThan(high);
  });

  it("maps the logistic to the open 0–100 range", () => {
    expect(weightedScore(0)).toBe(50);
    expect(weightedScore(-10)).toBeGreaterThanOrEqual(1);
    expect(weightedScore(10)).toBeLessThanOrEqual(99);
  });
});

describe("median", () => {
  it("handles even and odd counts", () => {
    expect(median([3, 1, 2])).toBe(2);
    expect(median([4, 1, 3, 2])).toBe(2.5);
    expect(median([])).toBe(0);
  });
});

describe("archetype determinism", () => {
  const features = {
    handle: "demo",
    followers: 25_000,
    following: 500,
    lifetimePosts: 12_000,
    accountAgeDays: 4_000,
    topPostsCount: 6,
    likesOnTopPosts: 8_450,
    topPostLikes: 5_000,
    medianLikes: 1_500,
    topPostReplies: 100,
    style: { text: 34, image: 33, video: 16, link: 17 },
    avgPostLength: 40,
    quoteShare: 16.7,
    joinedYear: 2015,
    obsession: "shipping",
    bucket: "10k–100k" as const,
  };

  it("returns the same label and blurb for the same handle", () => {
    const a = pickArchetype(features);
    const b = pickArchetype(features);
    expect(a).toEqual(b);
    expect(a.name.startsWith("The ")).toBe(true);
  });
});
