import React, { useState, useRef } from 'react'
import MovieCard from './MovieCard'
import '../styles/MovieRow.css'

function MovieRow({ title, movies }) {
  const [isScrolling, setIsScrolling] = useState(false)
  const scrollContainerRef = useRef(null)

  const scroll = (direction) => {
    const container = scrollContainerRef.current
    const scrollAmount = 500

    if (direction === 'left') {
      container.scrollBy({ left: -scrollAmount, behavior: 'smooth' })
    } else {
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    }
  }

  const handleMouseDown = () => {
    setIsScrolling(true)
  }

  const handleMouseUp = () => {
    setIsScrolling(false)
  }

  return (
    <div className="movie-row">
      <h2 className="row-title">{title}</h2>
      
      <div className="row-container">
        <button 
          className="scroll-btn scroll-btn-left"
          onClick={() => scroll('left')}
          aria-label="Scroll left"
        >
          ‹
        </button>

        <div 
          className="movies-scroll-container"
          ref={scrollContainerRef}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>

        <button 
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

export default MovieRow
