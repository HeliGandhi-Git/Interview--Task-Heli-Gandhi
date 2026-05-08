/**
 * PostCard.jsx — Blog Post Card Component
 * 
 * Displays a single blog post as a styled card. Each card shows:
 *   - Post title
 *   - Short description
 *   - Tags as colored chips
 *   - Author avatar & name (clickable link to author page)
 * 
 * Props:
 *   post  — a single post object from posts.json
 *   index — card index for staggered animation delay
 */
import { Link } from 'react-router-dom'
import './PostCard.css'

function PostCard({ post, index }) {
  /**
   * Generate a URL-friendly slug from the author's name.
   * e.g., "John Doe" → "john-doe"
   */
  const authorSlug = post.author.name
    .toLowerCase()
    .replace(/\s+/g, '-')

  /**
   * Assign a consistent color to each tag based on its content.
   * This ensures the same tag always gets the same color across cards.
   */
  const getTagColor = (tag) => {
    const colors = [
      { bg: 'rgba(99, 102, 241, 0.15)', text: '#818cf8' },   // Indigo
      { bg: 'rgba(236, 72, 153, 0.15)', text: '#f472b6' },   // Pink
      { bg: 'rgba(34, 197, 94, 0.15)', text: '#4ade80' },     // Green
      { bg: 'rgba(245, 158, 11, 0.15)', text: '#fbbf24' },    // Amber
      { bg: 'rgba(14, 165, 233, 0.15)', text: '#38bdf8' },    // Sky
      { bg: 'rgba(168, 85, 247, 0.15)', text: '#c084fc' },    // Purple
    ]
    // Simple hash from tag string to pick a deterministic color
    const hash = tag.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
    return colors[hash % colors.length]
  }

  return (
    <article
      className="post-card"
      id={`post-card-${post.id}`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Decorative gradient border on top */}
      <div className="post-card-accent" aria-hidden="true" />

      {/* Card body */}
      <div className="post-card-body">
        {/* Post Title */}
        <h2 className="post-card-title">{post.title}</h2>

        {/* Post Description */}
        <p className="post-card-desc">{post.description}</p>

        {/* Tags */}
        <div className="post-card-tags">
          {post.tags.map((tag) => {
            const color = getTagColor(tag)
            return (
              <span
                key={tag}
                className="tag-chip"
                style={{
                  backgroundColor: color.bg,
                  color: color.text,
                }}
              >
                {tag}
              </span>
            )
          })}
        </div>
      </div>

      {/* Card Footer — Author Info */}
      <div className="post-card-footer">
        {/* Author avatar circle with initials */}
        <div className="author-avatar" aria-hidden="true">
          {post.author.avatar}
        </div>

        {/* Author name as a clickable link */}
        <Link
          to={`/author/${authorSlug}`}
          className="author-link"
          id={`author-link-${post.id}`}
        >
          {post.author.name}
        </Link>
      </div>
    </article>
  )
}

export default PostCard
