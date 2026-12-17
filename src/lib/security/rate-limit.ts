type BucketEntry = {
  timestamps: number[];
};

const globalStore = globalThis as typeof globalThis & {
  __mayonRateLimitMap?: Map<string, BucketEntry>;
};

const store = globalStore.__mayonRateLimitMap ?? new Map<string, BucketEntry>();
if (!globalStore.__mayonRateLimitMap) {
  globalStore.__mayonRateLimitMap = store;
}

export type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
};

/**
 * Sliding-window rate limiter keyed by IP/action for public form endpoints.
 */
export function checkRateLimit(
  key: string,
  maxRequests = 5,
  windowMs = 10 * 60 * 1000
): RateLimitResult {
  const now = Date.now();
  const cutoff = now - windowMs;
  const entry = store.get(key) ?? { timestamps: [] };
  entry.timestamps = entry.timestamps.filter((ts) => ts > cutoff);

  if (entry.timestamps.length >= maxRequests) {
    const oldest = entry.timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    store.set(key, entry);
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  entry.timestamps.push(now);
  store.set(key, entry);

  // Periodically prune stale buckets to bound memory
  if (store.size > 1000) {
    for (const [k, v] of store.entries()) {
      if (v.timestamps.every((ts) => ts <= cutoff)) {
        store.delete(k);
      }
    }
  }

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - entry.timestamps.length),
    retryAfterSeconds: 0,
  };
}
