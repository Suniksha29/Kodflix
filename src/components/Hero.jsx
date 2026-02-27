import React from 'react'
import '../styles/Hero.css'

function Hero({ movie }) {
  if (!movie) return null

  const backdropUrl = movie.backdrop_path 
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : 'https://via.placeholder.com/1920x1080?text=No+Image'

  return (
    <div className="hero" style={{ backgroundImage: `url(${backdropUrl})` }}>
      <div className="hero-overlay"></div>
      
      <div className="hero-content">
        <h1 className="hero-title">{movie.title}</h1>
        
        <p className="hero-description">
          {movie.overview && movie.overview.substring(0, 200)}...
        </p>

        <div className="hero-info">
          <span className="rating">
            ⭐ {movie.vote_average.toFixed(1)}/10
          </span>
          <span className="release-date">
            {movie.release_date ? movie.release_date.split('-')[0] : 'N/A'}
          </span>
        </div>

        <div className="hero-buttons">
          <button className="btn btn-play">▶ Play</button>
          <button className="btn btn-info">ℹ More Info</button>
        </div>
      </div>
    </div>
  )
}

export default Hero
