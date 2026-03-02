import { getTmdbUrl } from '../utils/tmdb.js'

async function fetchTmdb(path, params = {}) {
  // Check if TMDB_KEY is configured
  if (!process.env.TMDB_KEY) {
    console.warn(`TMDB_KEY not configured. Cannot fetch data from TMDB.`);
    throw new Error('TMDB_KEY not configured');
  }
  
  try {
    const url = getTmdbUrl(path, params)
    const res = await fetch(url)
    if (!res.ok) throw new Error(`TMDB error: ${res.status}`)
    return res.json()
  } catch (error) {
    console.error(`TMDB fetch error for ${path}:`, error.message);
    // Return mock/fallback data when TMDB API fails
    return { results: [] }; // Return an object with an empty results array
  }
}

export async function getFeatured(req, res) {
  try {
    const data = await fetchTmdb('/trending/movie/week')
    const featured = data.results?.find((m) => m.backdrop_path) || data.results?.[0]
    if (!featured) return res.status(404).json({ error: 'No featured movie' })
    return res.json(featured)
  } catch (err) {
    console.error('getFeatured error:', err)
    return res.status(502).json({ error: 'Failed to fetch featured movie' })
  }
}

export async function getTrending(req, res) {
  try {
    const data = await fetchTmdb('/trending/movie/week')
    return res.json(data.results || [])
  } catch (err) {
    console.error('getTrending error:', err)
    return res.status(502).json({ error: 'Failed to fetch trending' })
  }
}

export async function getPopular(req, res) {
  try {
    const data = await fetchTmdb('/movie/popular')
    return res.json(data.results || [])
  } catch (err) {
    console.error('getPopular error:', err)
    return res.status(502).json({ error: 'Failed to fetch popular' })
  }
}

export async function getTopRated(req, res) {
  try {
    const data = await fetchTmdb('/movie/top_rated')
    return res.json(data.results || [])
  } catch (err) {
    console.error('getTopRated error:', err)
    return res.status(502).json({ error: 'Failed to fetch top rated' })
  }
}

export async function getUpcoming(req, res) {
  try {
    const data = await fetchTmdb('/movie/upcoming')
    return res.json(data.results || [])
  } catch (err) {
    console.error('getUpcoming error:', err)
    return res.status(502).json({ error: 'Failed to fetch upcoming' })
  }
}

export async function getAction(req, res) {
  try {
    const data = await fetchTmdb('/discover/movie', { with_genres: '28' })
    return res.json(data.results || [])
  } catch (err) {
    console.error('getAction error:', err)
    return res.status(502).json({ error: 'Failed to fetch action movies' })
  }
}

export async function getComedy(req, res) {
  try {
    const data = await fetchTmdb('/discover/movie', { with_genres: '35' })
    return res.json(data.results || [])
  } catch (err) {
    console.error('getComedy error:', err)
    return res.status(502).json({ error: 'Failed to fetch comedy movies' })
  }
}

export async function getTvTrending(req, res) {
  try {
    const data = await fetchTmdb('/trending/tv/week')
    return res.json(data.results || [])
  } catch (err) {
    console.error('getTvTrending error:', err)
    return res.status(502).json({ error: 'Failed to fetch TV shows' })
  }
}

export async function getAll(req, res) {
  try {
    // Check if TMDB_KEY is configured
    if (!process.env.TMDB_KEY) {
      console.warn(`TMDB_KEY not configured. Returning empty movie data.`);
      return res.json({
        featured: null,
        trending: [],
        popular: [],
        topRated: [],
        upcoming: [],
        action: [],
        comedy: [],
        tvShows: []
      });
    }
    
    const [
      featuredRes,
      trendingRes,
      popularRes,
      topRatedRes,
      upcomingRes,
      actionRes,
      comedyRes,
      tvRes
    ] = await Promise.all([
      fetchTmdb('/trending/movie/week'),
      fetchTmdb('/trending/movie/week'),
      fetchTmdb('/movie/popular'),
      fetchTmdb('/movie/top_rated'),
      fetchTmdb('/movie/upcoming'),
      fetchTmdb('/discover/movie', { with_genres: '28' }),
      fetchTmdb('/discover/movie', { with_genres: '35' }),
      fetchTmdb('/trending/tv/week')
    ])
    const featured =
      featuredRes.results?.find((m) => m.backdrop_path) || featuredRes.results?.[0]
    return res.json({
      featured: featured || null,
      trending: trendingRes.results || [],
      popular: popularRes.results || [],
      topRated: topRatedRes.results || [],
      upcoming: upcomingRes.results || [],
      action: actionRes.results || [],
      comedy: comedyRes.results || [],
      tvShows: tvRes.results || []
    })
  } catch (err) {
    console.error('getAll movies error:', err)
    // Return empty arrays as fallback when TMDB API fails
    return res.json({
      featured: null,
      trending: [],
      popular: [],
      topRated: [],
      upcoming: [],
      action: [],
      comedy: [],
      tvShows: []
    });
  }
}
