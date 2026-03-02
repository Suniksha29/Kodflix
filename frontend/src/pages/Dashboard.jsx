import React, { useState, useEffect } from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import MovieRow from '../components/MovieRow'
import SkeletonLoader from '../components/SkeletonLoader'
import { movies as moviesApi } from '../api/api'
import '../App.css'

export default function Dashboard({ activeSection = 'home' }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    
    // Only load movies if we're on the home page or a page that requires movie data
    if (activeSection === 'home') {
      moviesApi
        .getAll()
        .then((res) => {
          if (!cancelled) setData(res.data)
        })
        .catch((err) => {
          if (!cancelled) setError(err.response?.data?.error || 'Failed to load movies')
        })
        .finally(() => {
          if (!cancelled) setLoading(false)
        })
    } else {
      // For other sections, we might want to load different data
      // For now, set loading to false and show a message for non-home sections
      setLoading(false);
    }
    
    return () => { cancelled = true }
  }, [activeSection])

  // Filter movies based on active section
  const getFilteredData = () => {
    if (!data) return {};
    
    switch(activeSection) {
      case 'tv':
        return { 
          title: 'TV Shows', 
          content: data.tvShows 
        };
      case 'movies':
        return { 
          title: 'Movies', 
          content: [...(data.trending || []), ...(data.popular || []), ...(data.topRated || [])] 
        };
      case 'new':
        return { 
          title: 'New & Popular', 
          content: [...(data.trending || []), ...(data.upcoming || [])] 
        };
      case 'mylist':
        return { 
          title: 'My List', 
          content: [] // This would typically come from user's saved list
        };
      case 'home':
      default:
        return { 
          title: 'Home', 
          content: null 
        };
    }
  };

  if (loading) {
    return (
      <div className="app">
        <Header />
        <SkeletonLoader />
      </div>
    )
  }

  // For sections other than home, show filtered content
  if (activeSection !== 'home' && getFilteredData().content !== null) {
    const filtered = getFilteredData();
    return (
      <div className="app">
        <Header />
        <div className="content">
          <h2>{filtered.title}</h2>
          {filtered.content && filtered.content.length > 0 ? (
            <MovieRow title="" movies={filtered.content} />
          ) : (
            <div className="empty-section">No content available in this section yet.</div>
          )}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="app">
        <Header />
        <div className="content">
          <div className="error-message">{error}</div>
          <p style={{ textAlign: 'center', marginTop: '1rem' }}>
            <a href="/dashboard" style={{ color: '#e50914' }}>Try again</a>
          </p>
        </div>
      </div>
    )
  }

  const {
    featured,
    trending = [],
    popular = [],
    topRated = [],
    upcoming = [],
    action = [],
    comedy = [],
    tvShows = []
  } = data || {}

  return (
    <div className="app">
      <Header />
      {activeSection === 'home' && featured && <Hero movie={featured} />}
      <div className="content">
        {activeSection === 'home' && trending.length > 0 && <MovieRow title="Trending Now" movies={trending} />}
        {activeSection === 'home' && popular.length > 0 && <MovieRow title="Popular" movies={popular} />}
        {activeSection === 'home' && topRated.length > 0 && <MovieRow title="Top Rated" movies={topRated} />}
        {activeSection === 'home' && upcoming.length > 0 && <MovieRow title="Upcoming" movies={upcoming} />}
        {activeSection === 'home' && action.length > 0 && <MovieRow title="Action Movies" movies={action} />}
        {activeSection === 'home' && comedy.length > 0 && <MovieRow title="Comedy Movies" movies={comedy} />}
        {activeSection === 'home' && tvShows.length > 0 && <MovieRow title="TV Shows" movies={tvShows} />}
      </div>
    </div>
  )
}