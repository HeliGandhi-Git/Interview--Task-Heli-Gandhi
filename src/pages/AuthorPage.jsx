/**
 * AuthorPage.jsx — Dynamic Author Profile Page
 * 
 * Displays an author's profile card and all their related posts.
 * The author is identified via the URL slug parameter (e.g., /author/john-doe).
 * 
 * Props:
 *   posts — array of all posts (unfiltered) to find the author's posts
 */
import { useParams, Link } from 'react-router-dom'
import PostCard from '../components/PostCard'
import './AuthorPage.css'

function AuthorPage({ posts }) {
  // Extract the author slug from the URL parameters
  const { slug } = useParams()

  /**
   * Filter posts that belong to this author.
   * Compare by converting the author's name to a slug and matching
   * it against the URL slug parameter.
   */
  const authorPosts = posts.filter((post) => {
    const postSlug = post.author.name.toLowerCase().replace(/\s+/g, '-')
    return postSlug === slug
  })

  // Get author details from the first matching post
  const author = authorPosts.length > 0 ? authorPosts[0].author : null

  // ---------- Author Not Found State ----------
  if (!author) {
    return (
      <div className="author-not-found" id="author-not-found">
        <div className="not-found-icon">👤</div>
        <h2 className="not-found-title">Author Not Found</h2>
        <p className="not-found-desc">
          We couldn't find an author matching this URL.
        </p>
        <Link to="/" className="back-home-btn" id="back-home-btn">
          ← Back to Home
        </Link>
      </div>
    )
  }

  return (
    <div className="author-page" id="author-page">

      {/* ---------- Author Profile Card ---------- */}
      <section className="author-profile" id="author-profile">
        <div className="container">
          {/* Back navigation link */}
          <Link to="/" className="back-link" id="back-link">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back to All Posts
          </Link>

          {/* Profile card with glassmorphism */}
          <div className="profile-card" id="profile-card">
            {/* Large avatar */}
            <div className="profile-avatar" aria-hidden="true">
              {author.avatar}
            </div>

            {/* Author info */}
            <div className="profile-info">
              <h1 className="profile-name">{author.name}</h1>
              <p className="profile-bio">{author.bio}</p>
              <div className="profile-stats">
                <div className="stat-item">
                  <span className="stat-value">{authorPosts.length}</span>
                  <span className="stat-label">
                    {authorPosts.length === 1 ? 'Article' : 'Articles'}
                  </span>
                </div>
                <div className="stat-divider" />
                <div className="stat-item">
                  <span className="stat-value">
                    {/* Count unique tags across all author posts */}
                    {[...new Set(authorPosts.flatMap((p) => p.tags))].length}
                  </span>
                  <span className="stat-label">Topics</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Author's Posts ---------- */}
      <section className="author-posts-section" id="author-posts-section">
        <div className="container">
          <h2 className="author-posts-heading">
            Articles by {author.name}
          </h2>

          <div className="posts-grid" id="author-posts-grid">
            {authorPosts.map((post, index) => (
              <PostCard key={post.id} post={post} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default AuthorPage
