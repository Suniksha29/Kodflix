import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import '../styles/Header.css'

export default function Header() {
  const { user, logout } = useAuth()
  const [scrolled, setScrolled] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const initial = user?.username ? user.username.charAt(0).toUpperCase() : 'K'

  // Handle search submission
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // In a real implementation, you would redirect to a search results page
      // For now, we'll just log the search query
      console.log('Searching for:', searchQuery);
      alert(`Searching for: ${searchQuery}`);
    }
  }

  // Function to determine if a nav link is active
  const isActive = (path) => {
    if (path === '/dashboard' && location.pathname === '/dashboard') return true;
    if (path === '/dashboard/tv-shows' && location.pathname.includes('tv')) return true;
    if (path === '/dashboard/movies' && location.pathname.includes('movie')) return true;
    if (path === '/dashboard/new-popular' && location.pathname.includes('new')) return true;
    if (path === '/dashboard/my-list' && location.pathname.includes('my-list')) return true;
    return false;
  }

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <Link to="/dashboard" className="logo">
          <h1>KodFlix</h1>
        </Link>

        <nav className="nav-menu">
          <Link 
            to="/dashboard" 
            className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
          >
            Home
          </Link>
          <Link 
            to="/dashboard/tv-shows" 
            className={`nav-link ${isActive('/dashboard/tv-shows') ? 'active' : ''}`}
          >
            TV Shows
          </Link>
          <Link 
            to="/dashboard/movies" 
            className={`nav-link ${isActive('/dashboard/movies') ? 'active' : ''}`}
          >
            Movies
          </Link>
          <Link 
            to="/dashboard/new-popular" 
            className={`nav-link ${isActive('/dashboard/new-popular') ? 'active' : ''}`}
          >
            New & Popular
          </Link>
          <Link 
            to="/dashboard/my-list" 
            className={`nav-link ${isActive('/dashboard/my-list') ? 'active' : ''}`}
          >
            My List
          </Link>
        </nav>

        <div className="header-actions">
          <form onSubmit={handleSearch} className="search-box">
            <input
              type="text"
              placeholder="Search titles, people, genres..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" aria-label="Search">🔍</button>
          </form>
          <div className="user-profile">
            <div
              className="profile-circle"
              onClick={() => setDropdownOpen((o) => !o)}
              role="button"
              tabIndex={0}
              onBlur={() => setTimeout(() => setDropdownOpen(false), 150)}
              aria-haspopup="true"
              aria-expanded={dropdownOpen}
            >
              {initial}
            </div>
            {dropdownOpen && (
              <div className="profile-dropdown">
                <span className="profile-dropdown-name">{user?.username}</span>
                <button type="button" className="profile-dropdown-logout" onClick={() => { logout(); setDropdownOpen(false); }}>
                  Log out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}