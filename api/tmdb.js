const ALLOWED_CATEGORIES = new Set([
  "now_playing",
  "popular",
  "top_rated",
  "upcoming",
]);

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const token = process.env.TMDB_ACCESS_TOKEN?.trim();
  if (!token) {
    return res.status(503).json({ error: "TMDB proxy not configured" });
  }

  const { type, category, id } = req.query ?? {};
  let upstreamUrl = "";

  if (type === "list") {
    const safeCategory =
      typeof category === "string" && ALLOWED_CATEGORIES.has(category)
        ? category
        : null;
    if (!safeCategory) {
      return res.status(400).json({ error: "Invalid category parameter" });
    }
    upstreamUrl = `https://api.themoviedb.org/3/movie/${safeCategory}?language=en-US&page=1`;
  } else if (type === "videos") {
    const safeId = typeof id === "string" && /^\d+$/.test(id) ? id : null;
    if (!safeId) {
      return res.status(400).json({ error: "Invalid movie id parameter" });
    }
    upstreamUrl = `https://api.themoviedb.org/3/movie/${safeId}/videos?language=en-US`;
  } else {
    return res.status(400).json({ error: "Invalid type parameter" });
  }

  try {
    const upstreamRes = await fetch(upstreamUrl, {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const payload = await upstreamRes.json().catch(() => ({}));
    if (upstreamRes.ok) {
      res.setHeader(
        "Cache-Control",
        "s-maxage=300, stale-while-revalidate=600"
      );
    }
    return res.status(upstreamRes.status).json(payload);
  } catch {
    return res.status(502).json({ error: "Failed to reach TMDB upstream" });
  }
}
