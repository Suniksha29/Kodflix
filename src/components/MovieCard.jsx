import React, { useState } from 'react'
import '../styles/MovieCard.css'

function MovieCard({ movie }) {
  const [showInfo, setShowInfo] = useState(false)

  const posterUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/300x450?text=No+Poster'

  return (
    <div 
      className="movie-card"
      onMouseEnter={() => setShowInfo(true)}
      onMouseLeave={() => setShowInfo(false)}
    >
      <div className="card-image-container">
        <img 
          src={posterUrl} 
          alt={movie.title || movie.name}
          className="card-image"
          loading="lazy"
        />
        
        <div className={`card-overlay ${showInfo ? 'show' : ''}`}>
          <div className="card-info">
            <h3 className="card-title">{movie.title || movie.name}</h3>
            
            <p className="card-description">
              {movie.overview && movie.overview.substring(0, 100)}...
            </p>

            <div className="card-meta">
              <span className="rating">⭐ {movie.vote_average?.toFixed(1) || 'N/A'}</span>
              <span className="year">{movie.release_date ? movie.release_date.split('-')[0] : 'N/A'}</span>
            </div>

            <div className="card-actions">
              <button className="action-btn play-btn" title="Play">▶</button>
              <button className="action-btn add-btn" title="Add to list">➕</button>
              <button className="action-btn info-btn" title="More Info">ℹ</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieCard
