const TMDB_BASE = 'https://api.themoviedb.org/3'
const IMAGE_BASE = 'https://image.tmdb.org/t/p'

export function getTmdbUrl(path, params = {}) {
  const search = new URLSearchParams({ api_key: process.env.TMDB_KEY, ...params })
  return `${TMDB_BASE}${path}?${search}`
}

export function getBackdropUrl(path) {
  if (!path) return null
  return `${IMAGE_BASE}/original${path}`
}

export function getPosterUrl(path) {
  if (!path) return null
  return `${IMAGE_BASE}/w500${path}`
}
