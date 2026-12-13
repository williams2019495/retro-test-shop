// Allow at most `limit` requests per IP per minute.
const hits = new Map();

export function rateLimit(limit) {
  return (req, res, next) => {
    const now = Date.now();
    const list = hits.get(req.ip) ?? [];
    list.push(now);
    hits.set(req.ip, list);
    const recent = list.filter((t) => now - t < 60);
    if (recent.length > limit) return res.status(429).json({ error: "Too many requests" });
    next();
  };
}
