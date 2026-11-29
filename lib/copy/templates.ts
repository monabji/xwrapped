import type { FollowerBucket, Score, StyleBreakdown } from "@/lib/types";
import { formatHeadline, formatMonthYear, formatNumber, formatPercent } from "@/lib/format";

export type CopyFeatures = {
  handle: string;
  followers: number;
  following: number;
  lifetimePosts: number;
  accountAgeDays: number | null;
  topPostsCount: number;
  likesOnTopPosts: number;
  topPostLikes: number;
  medianLikes: number;
  topPostReplies: number;
  style: StyleBreakdown;
  avgPostLength: number;
  quoteShare: number;
  joinedYear: number | null;
  obsession: string | null;
  bucket: FollowerBucket;
};

export type Archetype = {
  id: string;
  name: string;
  blurb: string;
};

type ArchetypeRule = {
  id: string;
  name: string;
  score: (f: CopyFeatures) => number;
  blurb: (f: CopyFeatures) => string;
};

function hash(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

function ratio(n: number, d: number): number {
  return d > 0 ? n / d : 0;
}

export const ARCHETYPES: ArchetypeRule[] = [
  {
    id: "thread-writer",
    name: "The Thread Writer",
    score: (f) =>
      (f.style.text >= 55 ? 3 : 0) +
      (f.avgPostLength >= 180 ? 2.5 : 0) +
      (f.lifetimePosts >= 1_000 ? 1 : 0) +
      ratio(f.avgPostLength, 280),
    blurb: (f) =>
      `You think in paragraphs and hit send anyway. Your highlights have carried ${formatNumber(
        f.likesOnTopPosts,
      )} likes of long-form conviction.`,
  },
  {
    id: "curator",
    name: "The Curator",
    score: (f) =>
      (f.style.image >= 45 ? 3 : 0) + (f.style.image >= 60 ? 1.5 : 0),
    blurb: (f) =>
      `${formatPercent(f.style.image)} of your top posts are images. You do not post the timeline, you illustrate it.`,
  },
  {
    id: "quote-machine",
    name: "The Quote Machine",
    score: (f) =>
      (f.quoteShare >= 25 ? 3 : 0) +
      (f.quoteShare >= 40 ? 1.5 : 0) +
      (f.topPostsCount >= 20 ? 0.5 : 0),
    blurb: (f) =>
      `${formatPercent(f.quoteShare)} of your highlights are quote posts. You add the sentence everyone was waiting for.`,
  },
  {
    id: "reply-artist",
    name: "The Reply Artist",
    score: (f) =>
      (ratio(f.topPostReplies, Math.max(f.topPostLikes, 1)) >= 0.25 ? 3 : 0) +
      (ratio(f.topPostReplies, Math.max(f.topPostLikes, 1)) >= 0.5 ? 1.5 : 0) +
      (f.topPostReplies >= 500 ? 0.5 : 0),
    blurb: (f) =>
      `The replies are the main event. Your top posts have collected ${formatNumber(
        f.topPostReplies,
      )} replies — a group chat with a stage.`,
  },
  {
    id: "main-character",
    name: "The Main Character",
    score: (f) =>
      (f.followers >= 1_000_000 ? 3.5 : 0) +
      (f.followers >= 100_000 ? 1.5 : 0) +
      (f.medianLikes >= 10_000 ? 0.5 : 0),
    blurb: (f) =>
      `The timeline checks for you, not the other way around. ${formatHeadline(
        f.followers,
      )} people already did.`,
  },
  {
    id: "crowd-pleaser",
    name: "The Crowd Pleaser",
    score: (f) =>
      (ratio(f.medianLikes, Math.max(f.followers, 1)) >= 0.5 ? 3 : 0) +
      (f.topPostLikes >= 5_000 ? 1 : 0) +
      (f.topPostsCount >= 10 ? 0.5 : 0),
    blurb: (f) =>
      `Your hit rate is the personality. Your top posts average ${formatNumber(
        f.medianLikes,
      )} likes, a number most accounts keep in drafts.`,
  },
  {
    id: "marathon",
    name: "The Marathon Poster",
    score: (f) =>
      ((f.accountAgeDays ?? 0) >= 3_650 ? 2 : 0) +
      (f.lifetimePosts >= 20_000 ? 2 : 0) +
      (f.lifetimePosts >= 50_000 ? 1 : 0),
    blurb: (f) =>
      `Posting since ${f.joinedYear ?? "the early days"}. ${formatNumber(
        f.lifetimePosts,
      )} posts later, the archive is not a phase — it is a body of work.`,
  },
  {
    id: "link-architect",
    name: "The Link Architect",
    score: (f) =>
      (f.style.link >= 25 ? 3 : 0) + (f.style.link >= 40 ? 1 : 0),
    blurb: (f) =>
      `${formatPercent(f.style.link)} of your top posts point somewhere else. Every post is a doorway, and people keep walking through.`,
  },
  {
    id: "director",
    name: "The Director",
    score: (f) =>
      (f.style.video >= 30 ? 3 : 0) + (f.style.video >= 50 ? 1.5 : 0),
    blurb: (f) =>
      `${formatPercent(f.style.video)} of your highlights move. You post in scenes, not sentences.`,
  },
  {
    id: "quiet-legend",
    name: "The Quiet Legend",
    score: (f) =>
      (f.topPostsCount > 0 && f.topPostsCount < 20 ? 2 : 0) +
      (f.medianLikes >= 2_000 ? 2 : 0) +
      (f.followers >= 10_000 ? 0.5 : 0),
    blurb: (f) =>
      `You do not post often. When you do, ${formatNumber(
        f.medianLikes,
      )} likes show up like they were waiting.`,
  },
  {
    id: "storyteller",
    name: "The Storyteller",
    score: (f) =>
      (f.avgPostLength >= 230 ? 2.5 : 0) +
      (f.style.text >= 70 ? 1 : 0) +
      (f.topPostsCount >= 5 ? 0.5 : 0),
    blurb: (f) =>
      `Long-form in a short-form app. The scroll stops when your name appears, and ${formatHeadline(
        f.likesOnTopPosts,
      )} likes say it was worth it.`,
  },
  {
    id: "connector",
    name: "The Connector",
    score: (f) =>
      (f.following >= 1_000 ? 1.5 : 0) +
      (ratio(f.following, Math.max(f.followers, 1)) >= 0.5 ? 2 : 0) +
      (f.following >= 5_000 ? 0.5 : 0),
    blurb: (f) =>
      `You follow ${formatHeadline(f.following)} people and still show up in the replies. The timeline is a neighborhood; you run the corner store.`,
  },
  {
    id: "consistent",
    name: "The Consistent One",
    score: (f) =>
      ((f.accountAgeDays ?? 0) >= 1_825 ? 1.5 : 0) +
      (f.lifetimePosts >= 5_000 ? 1 : 0) +
      (f.topPostsCount >= 50 ? 1 : 0),
    blurb: (f) =>
      `You have been showing up since ${f.joinedYear ?? "before the timeline got loud"}. Consistency is the whole trick, and you have ${formatNumber(
        f.topPostsCount,
      )} highlights to prove it.`,
  },
];

export function pickArchetype(features: CopyFeatures): Archetype {
  const jitter = hash(features.handle) * 0.01;
  let best = ARCHETYPES[0];
  let bestScore = -Infinity;

  for (const rule of ARCHETYPES) {
    const score = rule.score(features) + (rule.id === "consistent" ? jitter : 0);
    if (score > bestScore) {
      best = rule;
      bestScore = score;
    }
  }

  return {
    id: best.id,
    name: best.name,
    blurb: best.blurb(features),
  };
}

const STORY_LINES: Record<string, string> = {
  "thread-writer": "You wrote the year in paragraphs.",
  curator: "You showed the year instead of telling it.",
  "quote-machine": "You had the last word. Repeatedly.",
  "reply-artist": "The replies were the post.",
  "main-character": "The timeline already knew.",
  "crowd-pleaser": "The likes arrived on schedule.",
  marathon: "A very long run, still going.",
  "link-architect": "Every post opened a door.",
  director: "You posted in scenes.",
  "quiet-legend": "You said less. It landed harder.",
  storyteller: "You made the scroll stop.",
  connector: "You kept the timeline in touch.",
  consistent: "You showed up. That was the strategy.",
};

export function storyLine(archetypeId: string): string {
  return STORY_LINES[archetypeId] ?? "Your year, by the numbers.";
}

export function scoreLine(score: Score): string {
  if (score.label === "new") return "Too new to rank. Give it a month of posts.";
  if (score.label === "quiet") return "Not enough recent public posts to rank honestly yet.";
  if (score.label === "unscored") return "Reference data for this tier is still filling in.";
  const value = score.value ?? 0;
  if (value >= 90) return "Top of your tier. Log off? Never.";
  if (value >= 75) return "Comfortably above the pack.";
  if (value >= 50) return "Perfectly, productively online.";
  return "Quality over volume. Or maybe both.";
}

export function coverageLine(topPosts: number): string {
  if (topPosts === 0) return "No public top posts were available, so only profile totals are shown.";
  if (topPosts < 10) return `Based on ${formatNumber(topPosts)} public top posts.`;
  return `Based on ${formatNumber(topPosts)} of your most-liked public posts.`;
}

export function joinedLine(joined: string | null): string {
  return joined ? `Joined ${formatMonthYear(joined)}` : "Public account";
}
