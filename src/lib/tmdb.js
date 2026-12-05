const TMDB_PROXY_URL = import.meta.env.VITE_TMDB_PROXY_URL?.trim() || "";
const TMDB_ACCESS_TOKEN = import.meta.env.VITE_TMDB_ACCESS_TOKEN?.trim() || "";

const ALLOWED_CATEGORIES = new Set([
  "now_playing",
  "popular",
  "top_rated",
  "upcoming",
]);

export function hasTmdbConfig() {
  return Boolean(TMDB_PROXY_URL || TMDB_ACCESS_TOKEN);
}

function getHeaders() {
  const headers = { accept: "application/json" };
  if (!TMDB_PROXY_URL && TMDB_ACCESS_TOKEN) {
    headers.Authorization = `Bearer ${TMDB_ACCESS_TOKEN}`;
  }
  return headers;
}

export async function fetchMoviesByCategory(category = "now_playing", signal) {
  if (!hasTmdbConfig()) {
    return null;
  }

  const safeCategory = ALLOWED_CATEGORIES.has(category)
    ? category
    : "now_playing";

  const url = TMDB_PROXY_URL
    ? `${TMDB_PROXY_URL}?type=list&category=${encodeURIComponent(safeCategory)}`
    : `https://api.themoviedb.org/3/movie/${safeCategory}?language=en-US&page=1`;

  const res = await fetch(url, {
    method: "GET",
    headers: getHeaders(),
    signal,
  });

  if (!res.ok) {
    return null;
  }

  const data = await res.json();
  if (!Array.isArray(data?.results)) {
    return null;
  }

  const valid = data.results.filter((item) =>
    Boolean(item?.id && item?.backdrop_path)
  );
  return valid.length > 0 ? valid : null;
}

export async function fetchMovieTrailer(movieId, signal) {
  const idStr = String(movieId ?? "").trim();
  if (!/^\d+$/.test(idStr) || !hasTmdbConfig()) {
    return null;
  }

  const url = TMDB_PROXY_URL
    ? `${TMDB_PROXY_URL}?type=videos&id=${encodeURIComponent(idStr)}`
    : `https://api.themoviedb.org/3/movie/${idStr}/videos?language=en-US`;

  const res = await fetch(url, {
    method: "GET",
    headers: getHeaders(),
    signal,
  });

  if (!res.ok) {
    return null;
  }

  const data = await res.json();
  if (!Array.isArray(data?.results) || data.results.length === 0) {
    return null;
  }

  const youtubeTrailer = data.results.find(
    (item) => item?.site === "YouTube" && item?.type === "Trailer" && item?.key
  );
  if (youtubeTrailer) return youtubeTrailer;

  const anyYoutube = data.results.find(
    (item) => item?.site === "YouTube" && item?.key
  );
  if (anyYoutube) return anyYoutube;

  return data.results.find((item) => Boolean(item?.key)) || null;
}
