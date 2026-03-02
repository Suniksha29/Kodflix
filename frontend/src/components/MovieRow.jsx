import React, { useState, useRef } from 'react'
import MovieCard from './MovieCard'
import '../styles/MovieRow.css'

export default function MovieRow({ title, movies }) {
  const [isScrolling, setIsScrolling] = useState(false)
  const scrollContainerRef = useRef(null)

  const scroll = (direction) => {
    const container = scrollContainerRef.current
    if (!container) return
    const scrollAmount = 500
    container.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' })
  }

  if (!movies || movies.length === 0) return null

  return (
    <div className="movie-row">
      <h2 className="row-title">{title}</h2>
      <div className="row-container">
        <button
          type="button"
          className="scroll-btn scroll-btn-left"
          onClick={() => scroll('left')}
          aria-label="Scroll left"
        >
          ‹
        </button>
        <div
          className="movies-scroll-container"
          ref={scrollContainerRef}
          onMouseLeave={() => setIsScrolling(false)}
        >
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
        <button
          type="button"
          className="scroll-btn scroll-btn-right"
          onClick={() => scroll('right')}
          aria-label="Scroll right"
        >
          ›
        </button>
      </div>
    </div>
  )
}
