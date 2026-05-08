/**
 * HomePage.jsx — Home Page Component
 * 
 * Displays a hero section with the app title, followed by a responsive
 * grid of PostCard components. Handles loading, error, and empty states.
 * 
 * Props:
 *   posts       — array of filtered post objects
 *   loading     — boolean, true while fetching data
 *   error       — error message string (or null)
 *   searchQuery — current search term for contextual messaging
 */
import PostCard from '../components/PostCard'
import './HomePage.css'

function HomePage({ posts, loading, error, searchQuery }) {

  // ---------- Loading State ----------
  if (loading) {
    return (
      <div className="home-status" id="loading-state">
        <div className="loader" aria-label="Loading posts">
          <div className="loader-ring" />
          <div className="loader-ring" />
          <div className="loader-ring" />
        </div>
        <p className="status-text">Loading posts...</p>
      </div>
    )
  }

  // ---------- Error State ----------
  if (error) {
    return (
      <div className="home-status" id="error-state">
        <div className="status-icon error-icon">!</div>
        <p className="status-text">Oops! {error}</p>
        <p className="status-subtext">Please try refreshing the page.</p>
      </div>
    )
  }

  return (
    <div className="home-page" id="home-page">

      {/* ---------- Hero Section ---------- */}
      <section className="hero-section" id="hero-section">
        <div className="container">
          <div className="hero-content">
            <span className="hero-badge">✦ Explore & Discover</span>
            <h1 className="hero-title">
              The <span className="gradient-text">Developer</span> Blog
            </h1>
            <p className="hero-subtitle">
              Curated articles on React, JavaScript, CSS, and modern web development best practices.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Posts Section ---------- */}
      <section className="posts-section" id="posts-section">
        <div className="container">

          {/* Section header with post count */}
          <div className="posts-header">
            <h2 className="posts-heading">
              {searchQuery ? 'Search Results' : 'Latest Articles'}
            </h2>
            <span className="posts-count">
              {posts.length} {posts.length === 1 ? 'post' : 'posts'} found
            </span>
          </div>

          {/* ---------- Empty State (no results) ---------- */}
          {posts.length === 0 ? (
            <div className="empty-state" id="empty-state">
              <div className="empty-icon">🔍</div>
              <h3 className="empty-title">No posts found</h3>
              <p className="empty-desc">
                No results match "<strong>{searchQuery}</strong>". Try a different search term.
              </p>
            </div>
          ) : (
            /* ---------- Posts Grid ---------- */
            <div className="posts-grid" id="posts-grid">
              {posts.map((post, index) => (
                <PostCard key={post.id} post={post} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default HomePage
