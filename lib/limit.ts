type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

export type LimitResult = {
  allowed: boolean;
  remaining: number;
  resetAt: number;
  limit: number;
};

/** Fixed-window in-memory limiter. Per instance; intentionally no database. */
export function hit(key: string, limit: number, windowMs: number, now = Date.now()): LimitResult {
  const existing = buckets.get(key);

  if (!existing || existing.resetAt <= now) {
    const bucket = { count: 1, resetAt: now + windowMs };
    buckets.set(key, bucket);
    return { allowed: true, remaining: limit - 1, resetAt: bucket.resetAt, limit };
  }

  if (existing.count >= limit) {
    return { allowed: false, remaining: 0, resetAt: existing.resetAt, limit };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, limit - existing.count),
    resetAt: existing.resetAt,
    limit,
  };
}

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "local";
}

export function checkImageLimit(request: Request): LimitResult {
  const ip = clientIp(request);
  const perIp = hit(`image:${ip}`, 20, 60 * 60 * 1000);
  if (!perIp.allowed) return perIp;

  // A coarse process-wide brake protects the public endpoints from a viral
  // stampede. Vercel scales instances; this is a per-instance ceiling.
  const global = hit("image:global", 1_500, 60 * 60 * 1000);
  return global.allowed ? perIp : global;
}

export function rateLimitHeaders(result: LimitResult): Record<string, string> {
  return {
    "x-ratelimit-limit": String(result.limit),
    "x-ratelimit-remaining": String(result.remaining),
    "x-ratelimit-reset": String(Math.ceil(result.resetAt / 1000)),
  };
}

/** Test-only reset; keeps unit tests independent of execution order. */
export function resetLimits(): void {
  buckets.clear();
}
