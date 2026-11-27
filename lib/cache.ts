type Entry<T> = { value: T; expiresAt: number };

/** Small process-local TTL cache. Free-tier friendly; never a source of truth. */
export class TtlCache<T> {
  private readonly store = new Map<string, Entry<T>>();
  private readonly max: number;

  constructor(max = 500) {
    this.max = max;
  }

  get(key: string): T | undefined {
    const entry = this.store.get(key);
    if (!entry) return undefined;
    if (entry.expiresAt < Date.now()) return undefined;
    // Refresh LRU order.
    this.store.delete(key);
    this.store.set(key, entry);
    return entry.value;
  }

  /** Last known value, even after its TTL. Used only for degradation. */
  getStale(key: string): T | undefined {
    return this.store.get(key)?.value;
  }

  set(key: string, value: T, ttlMs: number): void {
    if (this.store.size >= this.max) {
      const oldest = this.store.keys().next().value;
      if (oldest !== undefined) this.store.delete(oldest);
    }
    this.store.set(key, { value, expiresAt: Date.now() + ttlMs });
  }

  delete(key: string): void {
    this.store.delete(key);
  }

  get size(): number {
    return this.store.size;
  }
}

export const HOUR = 60 * 60 * 1000;

export const profileCache = new TtlCache<import("@/lib/types").Profile>(800);
export const topPostsCache = new TtlCache<import("@/lib/types").Post[]>(500);
export const recentPostsCache = new TtlCache<import("@/lib/types").Post[]>(500);
export const statsCache = new TtlCache<import("@/lib/types").Stats>(500);
export const imageCache = new TtlCache<string>(120);
export const scoreSampleCache = new TtlCache<{ likes: number[]; source: string }>(500);
export const cardCache = new TtlCache<ArrayBuffer>(80);
export const ogCache = new TtlCache<ArrayBuffer>(80);
