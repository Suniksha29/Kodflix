import React from 'react'
import '../styles/Hero.css'

const IMAGE_BASE = 'https://image.tmdb.org/t/p'

export default function Hero({ movie }) {
  if (!movie) return null

  const backdropUrl = movie.backdrop_path
    ? `${IMAGE_BASE}/original${movie.backdrop_path}`
    : 'https://via.placeholder.com/1920x1080?text=No+Image'

  return (
    <div className="hero" style={{ backgroundImage: `url(${backdropUrl})` }}>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">{movie.title || movie.name}</h1>
        <p className="hero-description">
          {movie.overview ? `${movie.overview.substring(0, 200)}...` : ''}
        </p>
        <div className="hero-info">
          <span className="rating">
            ⭐ {(movie.vote_average ?? 0).toFixed(1)}/10
          </span>
          <span className="release-date">
            {movie.release_date ? movie.release_date.split('-')[0] : (movie.first_air_date ? movie.first_air_date.split('-')[0] : 'N/A')}
          </span>
        </div>
        <div className="hero-buttons">
          <button type="button" className="btn btn-play">▶ Play</button>
          <button type="button" className="btn btn-info">My List</button>
        </div>
      </div>
    </div>
  )
}
