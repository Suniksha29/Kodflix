import React, { useState, useEffect } from 'react'
import '../styles/Header.css'

function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <div className="logo">
          <h1>KodFlix</h1>
        </div>
        
        <nav className="nav-menu">
          <a href="#" className="nav-link">Home</a>
          <a href="#" className="nav-link">TV Shows</a>
          <a href="#" className="nav-link">Movies</a>
          <a href="#" className="nav-link">New & Popular</a>
          <a href="#" className="nav-link">My List</a>
        </nav>

        <div className="header-actions">
          <div className="search-box">
            <input type="text" placeholder="Search titles, people, genres..." />
            <button>🔍</button>
          </div>
          <div className="user-profile">
            <div className="profile-circle">K</div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
