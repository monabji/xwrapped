import type { Corpus, CorpusRow, FollowerBucket, Score } from "@/lib/types";

export function followerBucket(followers: number): FollowerBucket {
  if (followers < 1_000) return "<1k";
  if (followers < 10_000) return "1k–10k";
  if (followers < 100_000) return "10k–100k";
  if (followers < 1_000_000) return "100k–1M";
  return "1M+";
}

export function median(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}

export function mean(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function stddev(values: number[]): number {
  if (values.length < 2) return 0;
  const avg = mean(values);
  const variance =
    values.reduce((sum, value) => sum + (value - avg) ** 2, 0) / (values.length - 1);
  return Math.sqrt(variance);
}

function zScore(value: number, values: number[]): number {
  const sd = stddev(values);
  if (sd === 0) return 0;
  return (value - mean(values)) / sd;
}

export function rowWeightedZ(row: CorpusRow, bucketRows: CorpusRow[]): number {
  const output = row.lifetimePosts / Math.max(row.accountAgeDays / 365.25, 0.5);
  const reach = Math.log10(Math.max(row.followers, 1) + 1);
  const impact = row.medianLikes;

  return (
    0.4 * zScore(output, bucketRows.map((r) => r.lifetimePosts / Math.max(r.accountAgeDays / 365.25, 0.5))) +
    0.4 * zScore(impact, bucketRows.map((r) => r.medianLikes)) +
    0.2 * zScore(reach, bucketRows.map((r) => Math.log10(Math.max(r.followers, 1) + 1)))
  );
}

export function weightedScore(z: number): number {
  const value = (1 / (1 + Math.exp(-z * 1.15))) * 100;
  return Math.min(99, Math.max(1, Math.round(value)));
}

export type ScoreInput = {
  followers: number;
  following: number;
  lifetimePosts: number;
  accountAgeDays: number | null;
  medianLikes: number;
  samplePosts: number;
  corpus: Corpus;
};

/**
 * Composite activity score, z-scored within the follower bucket:
 *   output 40% · impact 40% · reach 20%.
 * Percentile is the share of real reference accounts the score beats.
 * Honesty guardrails: no score for new or quiet accounts, or an underfilled tier.
 */
export function computeScore(input: ScoreInput): Score {
  const bucket = followerBucket(input.followers);
  const bucketRows = input.corpus.accounts.filter(
    (row) => row.bucket === bucket && row.samplePosts >= 5,
  );

  if (input.accountAgeDays !== null && input.accountAgeDays < 30) {
    return {
      value: null,
      percentile: null,
      bucket,
      label: "new",
      sampleSize: bucketRows.length,
      samplePosts: input.samplePosts,
      note: "Accounts younger than 30 days are not scored.",
    };
  }

  if (input.samplePosts < 5) {
    return {
      value: null,
      percentile: null,
      bucket,
      label: "quiet",
      sampleSize: bucketRows.length,
      samplePosts: input.samplePosts,
      note: "Fewer than 5 recent public posts is not enough to score honestly.",
    };
  }

  if (bucketRows.length < 12) {
    return {
      value: null,
      percentile: null,
      bucket,
      label: "unscored",
      sampleSize: bucketRows.length,
      samplePosts: input.samplePosts,
      note: "The reference snapshot for this follower tier is still filling in.",
    };
  }

  const accountAgeDays = input.accountAgeDays ?? 365;
  const output = input.lifetimePosts / Math.max(accountAgeDays / 365.25, 0.5);
  const reach = Math.log10(Math.max(input.followers, 1) + 1);
  const impact = input.medianLikes;

  const zOutput = zScore(
    output,
    bucketRows.map((r) => r.lifetimePosts / Math.max(r.accountAgeDays / 365.25, 0.5)),
  );
  const zImpact = zScore(impact, bucketRows.map((r) => r.medianLikes));
  const zReach = zScore(reach, bucketRows.map((r) => Math.log10(Math.max(r.followers, 1) + 1)));

  const z = 0.4 * zOutput + 0.4 * zImpact + 0.2 * zReach;
  const below = bucketRows.filter((row) => rowWeightedZ(row, bucketRows) < z).length;
  const percentile = Math.min(99, Math.max(1, Math.round((below / bucketRows.length) * 100)));

  return {
    value: weightedScore(z),
    percentile,
    bucket,
    label: "scored",
    sampleSize: bucketRows.length,
    samplePosts: input.samplePosts,
  };
}

export const EMPTY_CORPUS: Corpus = {
  generatedAt: "",
  source: "none",
  note: "Reference snapshot has not been generated.",
  accounts: [],
};
