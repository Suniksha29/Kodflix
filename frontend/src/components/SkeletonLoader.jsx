import React from 'react'
import '../styles/SkeletonLoader.css'

export default function SkeletonLoader() {
  return (
    <div className="skeleton-wrapper">
      <div className="skeleton-hero" />
      <div className="skeleton-rows">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="skeleton-row">
            <div className="skeleton-row-title" />
            <div className="skeleton-row-cards">
              {[1, 2, 3, 4, 5, 6].map((j) => (
                <div key={j} className="skeleton-card" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
