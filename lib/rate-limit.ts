/**
 * Small in-memory sliding-window limiter. Good enough for a single Node process
 * (Hostinger Node.js hosting). Swap for Redis/Upstash if the app is scaled out.
 */
type Bucket = number[];
const store = new Map<string, Bucket>();

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const hits = (store.get(key) ?? []).filter(t => now - t < windowMs);
  if (hits.length >= limit) {
    store.set(key, hits);
    return { ok: false, retryAfter: Math.ceil((windowMs - (now - hits[0])) / 1000) };
  }
  hits.push(now);
  store.set(key, hits);
  if (store.size > 5000) for (const [k, v] of store) if (!v.some(t => now - t < windowMs)) store.delete(k);
  return { ok: true, retryAfter: 0 };
}

export function clientIp(h: Headers) {
  return (h.get("x-forwarded-for")?.split(",")[0] ?? h.get("x-real-ip") ?? "local").trim();
}
