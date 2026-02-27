import React, { useState, useEffect } from 'react'
import axios from 'axios'
import Header from './components/Header'
import Hero from './components/Hero'
import MovieRow from './components/MovieRow'
import './App.css'

const API_KEY = '77089c730b4d583f5fd2dbc8970a0638'
const BASE_URL = 'https://api.themoviedb.org/3'

function App() {
  const [movies, setMovies] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [featuredMovie, setFeaturedMovie] = useState(null)

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true)
        
        // Fetch different categories of movies
        const requests = [
          axios.get(`${BASE_URL}/trending/movie/week`, { params: { api_key: API_KEY } }),
          axios.get(`${BASE_URL}/movie/top_rated`, { params: { api_key: API_KEY } }),
          axios.get(`${BASE_URL}/movie/popular`, { params: { api_key: API_KEY } }),
          axios.get(`${BASE_URL}/movie/upcoming`, { params: { api_key: API_KEY } }),
          axios.get(`${BASE_URL}/discover/movie`, { 
            params: { 
              api_key: API_KEY,
              with_genres: '28' // Action
            } 
          }),
          axios.get(`${BASE_URL}/discover/movie`, { 
            params: { 
              api_key: API_KEY,
              with_genres: '10749' // Romance
            } 
          }),
        ]

        const [
          trendingResponse,
          topRatedResponse,
          popularResponse,
          upcomingResponse,
          actionResponse,
          romanceResponse
        ] = await Promise.all(requests)

        const moviesData = {
          trending: trendingResponse.data.results,
          topRated: topRatedResponse.data.results,
          popular: popularResponse.data.results,
          upcoming: upcomingResponse.data.results,
          action: actionResponse.data.results,
          romance: romanceResponse.data.results,
        }

        setMovies(moviesData)
        
        // Set featured movie (first trending movie with backdrop)
        const featured = moviesData.trending.find(m => m.backdrop_path)
        setFeaturedMovie(featured || moviesData.trending[0])
        
        setError(null)
      } catch (err) {
        console.error('Error fetching movies:', err)
        setError('Failed to fetch movies from TMDB API. Please check your connection.')
      } finally {
        setLoading(false)
      }
    }

    fetchMovies()
  }, [])

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
        <h2>Loading KodFlix...</h2>
      </div>
    )
  }

  return (
    <div className="app">
      <Header />
      {error && <div className="error-message">{error}</div>}
      {featuredMovie && <Hero movie={featuredMovie} />}
      
      <div className="content">
        {movies.trending && movies.trending.length > 0 && (
          <MovieRow title="Trending Now" movies={movies.trending} />
        )}
        {movies.popular && movies.popular.length > 0 && (
          <MovieRow title="Popular" movies={movies.popular} />
        )}
        {movies.topRated && movies.topRated.length > 0 && (
          <MovieRow title="Top Rated" movies={movies.topRated} />
        )}
        {movies.action && movies.action.length > 0 && (
          <MovieRow title="Action Movies" movies={movies.action} />
        )}
        {movies.upcoming && movies.upcoming.length > 0 && (
          <MovieRow title="Coming Soon" movies={movies.upcoming} />
        )}
        {movies.romance && movies.romance.length > 0 && (
          <MovieRow title="Romance" movies={movies.romance} />
        )}
      </div>
    </div>
  )
}

export default App
