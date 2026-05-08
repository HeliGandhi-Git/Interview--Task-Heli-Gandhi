/**
 * Header.jsx — Navigation Header Component
 * 
 * Displays the application logo/brand name and a search input field.
 * The header uses a glassmorphism effect and stays fixed at the top.
 * 
 * Props:
 *   searchQuery    — current search input value (string)
 *   onSearchChange — callback to update search query (function)
 */
import { Link, useLocation } from 'react-router-dom'
import './Header.css'

function Header({ searchQuery, onSearchChange }) {
  const location = useLocation()

  // Only show search bar on the homepage
  const isHomePage = location.pathname === '/'

  return (
    <header className="header" id="main-header">
      <div className="header-inner container">

        {/* Brand / Logo — always links back to homepage */}
        <Link to="/" className="header-brand" id="brand-logo">
          <span className="brand-icon">✦</span>
          <span className="brand-text">BlogSphere</span>
        </Link>

        {/* Search Input — only visible on homepage */}
        {isHomePage && (
          <div className="header-search" id="search-container">
            {/* Search icon (SVG) */}
            <svg
              className="search-icon"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>

            <input
              type="text"
              id="search-input"
              className="search-input"
              placeholder="Search by title, description, or author..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search blog posts"
            />

            {/* Clear button — shown only when there's a query */}
            {searchQuery && (
              <button
                className="search-clear"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                id="search-clear-btn"
              >
                ✕
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
