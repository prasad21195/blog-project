/**
 * HomePage.jsx - Shows all blog posts in a card layout.
 * 
 * Features:
 * - Search bar to filter posts
 * - Pagination (Next/Previous buttons)
 * - Click on a card to read full post
 */
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPosts } from '../services/api';

function HomePage() {
  // State variables
  const [posts, setPosts] = useState([]);        // List of blog posts
  const [search, setSearch] = useState('');       // Search query
  const [page, setPage] = useState(1);           // Current page number
  const [totalPages, setTotalPages] = useState(1); // Total pages
  const [loading, setLoading] = useState(true);  // Loading spinner

  // Fetch posts whenever search or page changes
  useEffect(() => {
    fetchPosts();
  }, [search, page]);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const response = await getPosts(search, page);
      setPosts(response.data.results);
      // Calculate total pages from count (6 posts per page)
      setTotalPages(Math.ceil(response.data.count / 6));
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
    setLoading(false);
  };

  // Handle search with a small delay (so it doesn't search on every keystroke)
  const handleSearch = (e) => {
    setSearch(e.target.value);
    setPage(1); // Reset to page 1 when searching
  };

  // Format date to readable string
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <div className="hero">
        <h1>Welcome to <span className="brand-text">BlogVerse</span></h1>
        <p>Discover stories, ideas, and knowledge from writers around the world.</p>

        {/* Search Bar */}
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search blog posts..."
            value={search}
            onChange={handleSearch}
            className="search-input"
          />
        </div>
      </div>

      {/* Posts Grid */}
      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading posts...</p>
        </div>
      ) : posts.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📝</span>
          <h2>No posts found</h2>
          <p>Be the first to share your story!</p>
          <Link to="/create" className="btn btn-primary">Create Post</Link>
        </div>
      ) : (
        <>
          <div className="posts-grid">
            {posts.map((post) => (
              <Link to={`/post/${post.id}`} key={post.id} className="post-card">
                <div className="post-card-header">
                  <span className="post-author-avatar">
                    {post.author_name.charAt(0).toUpperCase()}
                  </span>
                  <div>
                    <span className="post-author">{post.author_name}</span>
                    <span className="post-date">{formatDate(post.created_at)}</span>
                  </div>
                </div>
                <h2 className="post-card-title">{post.title}</h2>
                <p className="post-card-preview">
                  {post.content.length > 150
                    ? post.content.substring(0, 150) + '...'
                    : post.content}
                </p>
                <div className="post-card-footer">
                  <span className="comment-count">💬 {post.comment_count} comments</span>
                  <span className="read-more">Read more →</span>
                </div>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
                className="btn btn-page"
              >
                ← Previous
              </button>
              <span className="page-info">Page {page} of {totalPages}</span>
              <button
                onClick={() => setPage(page + 1)}
                disabled={page === totalPages}
                className="btn btn-page"
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default HomePage;
