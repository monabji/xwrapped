import snapshot from "@/corpus/snapshot.json";
import type { Corpus, CorpusRow, FollowerBucket } from "@/lib/types";

const BUCKETS: FollowerBucket[] = ["<1k", "1k–10k", "10k–100k", "100k–1M", "1M+"];

function isRow(value: unknown): value is CorpusRow {
  if (!value || typeof value !== "object") return false;
  const row = value as Record<string, unknown>;
  return (
    typeof row.handle === "string" &&
    BUCKETS.includes(row.bucket as FollowerBucket) &&
    typeof row.followers === "number" &&
    typeof row.lifetimePosts === "number" &&
    typeof row.accountAgeDays === "number" &&
    typeof row.samplePosts === "number" &&
    typeof row.medianLikes === "number" &&
    typeof row.likesOnSample === "number"
  );
}

/**
 * The frozen reference snapshot. It is real data: generated once by
 * scripts/build-corpus.ts from public profiles and highlights sets.
 * A malformed row is dropped rather than being allowed to skew a percentile.
 */
export const defaultCorpus: Corpus = {
  generatedAt: typeof snapshot.generatedAt === "string" ? snapshot.generatedAt : "",
  source: typeof snapshot.source === "string" ? snapshot.source : "unknown",
  note: typeof snapshot.note === "string" ? snapshot.note : "",
  accounts: Array.isArray(snapshot.accounts) ? (snapshot.accounts as unknown[]).filter(isRow) : [],
};

export function corpusSizeByBucket(corpus: Corpus = defaultCorpus): Record<FollowerBucket, number> {
  const out = Object.fromEntries(BUCKETS.map((bucket) => [bucket, 0])) as Record<
    FollowerBucket,
    number
  >;
  for (const row of corpus.accounts) out[row.bucket] += 1;
  return out;
}
