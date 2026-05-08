/**
 * App.jsx — Root Application Component
 * 
 * Manages the top-level application state (posts data & search query),
 * defines route structure, and renders the Header on every page.
 * 
 * Routes:
 *   /              → HomePage (lists all posts, filtered by search)
 *   /author/:slug  → AuthorPage (shows author info & their posts)
 */
import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import AuthorPage from './pages/AuthorPage'
import './App.css'

function App() {
  // ---------- State ----------
  const [posts, setPosts] = useState([])        // All posts from JSON
  const [searchQuery, setSearchQuery] = useState('')  // Current search input
  const [loading, setLoading] = useState(true)   // Loading indicator
  const [error, setError] = useState(null)       // Error message if fetch fails

  // ---------- Fetch posts data on mount ----------
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch('/posts.json')
        if (!response.ok) throw new Error('Failed to load posts')
        const data = await response.json()
        setPosts(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  // ---------- Filter posts based on search query ----------
  // Matches against title, description, and author name (case-insensitive)
  const filteredPosts = posts.filter((post) => {
    const query = searchQuery.toLowerCase().trim()
    if (!query) return true // Show all posts when search is empty

    return (
      post.title.toLowerCase().includes(query) ||
      post.description.toLowerCase().includes(query) ||
      post.author.name.toLowerCase().includes(query)
    )
  })

  return (
    <div className="app">
      {/* Header with search — visible on all pages */}
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      {/* Main content area */}
      <main className="main-content">
        <Routes>
          {/* Homepage — displays filtered post cards */}
          <Route
            path="/"
            element={
              <HomePage
                posts={filteredPosts}
                loading={loading}
                error={error}
                searchQuery={searchQuery}
              />
            }
          />
          {/* Author page — dynamic route using author name slug */}
          <Route
            path="/author/:slug"
            element={<AuthorPage posts={posts} />}
          />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <div className="container">
          <p>
            Built with <span className="heart">♥</span> using React.js — BlogSphere © {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
