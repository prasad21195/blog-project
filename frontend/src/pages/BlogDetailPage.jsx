/**
 * BlogDetailPage.jsx - Shows a single blog post with full content.
 * 
 * Features:
 * - Full post content
 * - Edit/Delete buttons (only for the author)
 * - Comments section
 * - Add new comment (if logged in)
 */
import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getPost, deletePost, getComments, addComment, deleteComment } from '../services/api';

function BlogDetailPage({ user }) {
  const { id } = useParams();           // Get post ID from URL
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch post and comments when page loads
  useEffect(() => {
    fetchPost();
    fetchComments();
  }, [id]);

  const fetchPost = async () => {
    try {
      const response = await getPost(id);
      setPost(response.data);
    } catch (error) {
      setError('Post not found');
    }
    setLoading(false);
  };

  const fetchComments = async () => {
    try {
      const response = await getComments(id);
      setComments(response.data);
    } catch (error) {
      console.error('Error fetching comments:', error);
    }
  };

  // Delete the post
  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await deletePost(id);
        navigate('/');  // Go back to home after deleting
      } catch (error) {
        setError('Failed to delete post');
      }
    }
  };

  // Add a comment
  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      await addComment(id, newComment);
      setNewComment('');  // Clear input
      fetchComments();    // Refresh comments
    } catch (error) {
      setError('Failed to add comment');
    }
  };

  // Delete a comment
  const handleDeleteComment = async (commentId) => {
    try {
      await deleteComment(commentId);
      fetchComments();  // Refresh comments
    } catch (error) {
      setError('Failed to delete comment');
    }
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric', month: 'long', day: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  };

  if (loading) return <div className="loading"><div className="spinner"></div></div>;
  if (error && !post) return <div className="error-page"><h2>{error}</h2><Link to="/">Go Home</Link></div>;

  return (
    <div className="detail-page">
      <article className="post-detail">
        {/* Post Header */}
        <div className="post-detail-header">
          <Link to="/" className="back-link">← Back to all posts</Link>
          <h1 className="post-detail-title">{post.title}</h1>
          <div className="post-meta">
            <span className="post-author-avatar large">
              {post.author_name.charAt(0).toUpperCase()}
            </span>
            <div>
              <span className="post-author">{post.author_name}</span>
              <span className="post-date">{formatDate(post.created_at)}</span>
              {post.updated_at !== post.created_at && (
                <span className="post-edited">(edited)</span>
              )}
            </div>
          </div>
        </div>

        {/* Edit/Delete buttons - only shown to the author */}
        {user && user.id === post.author && (
          <div className="post-actions">
            <Link to={`/edit/${post.id}`} className="btn btn-edit">✏️ Edit</Link>
            <button onClick={handleDelete} className="btn btn-delete">🗑️ Delete</button>
          </div>
        )}

        {/* Post Content */}
        <div className="post-content">
          {post.content.split('\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </article>

      {/* Comments Section */}
      <section className="comments-section">
        <h2>💬 Comments ({comments.length})</h2>

        {/* Add Comment Form - only for logged-in users */}
        {user ? (
          <form onSubmit={handleAddComment} className="comment-form">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write a comment..."
              className="comment-input"
              rows="3"
            />
            <button type="submit" className="btn btn-primary">Post Comment</button>
          </form>
        ) : (
          <p className="login-prompt">
            <Link to="/login">Login</Link> to leave a comment.
          </p>
        )}

        {/* Comments List */}
        {comments.length === 0 ? (
          <p className="no-comments">No comments yet. Be the first!</p>
        ) : (
          <div className="comments-list">
            {comments.map((comment) => (
              <div key={comment.id} className="comment-card">
                <div className="comment-header">
                  <span className="comment-avatar">
                    {comment.author_name.charAt(0).toUpperCase()}
                  </span>
                  <div>
                    <span className="comment-author">{comment.author_name}</span>
                    <span className="comment-date">{formatDate(comment.created_at)}</span>
                  </div>
                  {/* Delete button - only for comment author */}
                  {user && user.id === comment.author && (
                    <button
                      onClick={() => handleDeleteComment(comment.id)}
                      className="btn-comment-delete"
                      title="Delete comment"
                    >
                      ✕
                    </button>
                  )}
                </div>
                <p className="comment-content">{comment.content}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default BlogDetailPage;
