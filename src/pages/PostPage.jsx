import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { fetchPostById, deletePost, upvotePost } from '../lib/supabaseClient';
import CommentList from '../components/CommentList';

function PostPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [upvoting, setUpvoting] = useState(false);

  useEffect(() => {
    loadPost();
  }, [id]);

  const loadPost = async () => {
    try {
      setLoading(true);
      const data = await fetchPostById(id);
      setPost(data);
    } catch (err) {
      console.error('Error loading post:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpvote = async () => {
    if (upvoting) return;
    
    try {
      setUpvoting(true);
      await upvotePost(id, post.upvotes || 0);
      // update local state so we don't have to reload
      setPost({
        ...post,
        upvotes: (post.upvotes || 0) + 1
      });
    } catch (err) {
      console.error('Error upvoting:', err);
      alert('Failed to upvote post');
    } finally {
      setUpvoting(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post? This cannot be undone.')) {
      try {
        await deletePost(id);
        navigate('/');
      } catch (err) {
        console.error('Error deleting post:', err);
        alert('Failed to delete post');
      }
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading post...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="error-container">
        <h2>Post not found</h2>
        <Link to="/" className="btn btn-primary">Go back to home</Link>
      </div>
    );
  }

  return (
    <div className="post-page">
      <div className="post-detail-container">
        <article className="post-detail">
          <header className="post-header-detail">
            <div className="post-title-section">
              <h1>{post.title}</h1>
              <p className="post-timestamp">Posted {formatDate(post.created_at)}</p>
            </div>

            <div className="post-actions-top">
              <Link to={`/edit/${post.id}`} className="btn btn-secondary">
                ✏️ Edit
              </Link>
              <button onClick={handleDelete} className="btn btn-danger">
                🗑️ Delete
              </button>
            </div>
          </header>

          {/* upvote button */}
          <div className="upvote-section">
            <button 
              className="upvote-button-large"
              onClick={handleUpvote}
              disabled={upvoting}
            >
              <span className="upvote-arrow">⬆️</span>
              <span className="upvote-text">Upvote</span>
            </button>
            <span className="upvote-count-large">
              {post.upvotes || 0} {post.upvotes === 1 ? 'upvote' : 'upvotes'}
            </span>
          </div>

          {/* show content if it exists */}
          {post.content && (
            <div className="post-content-detail">
              {post.content.split('\n').map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          )}

          {/* show image if it exists */}
          {post.image_url && (
            <div className="post-image-container">
              <img 
                src={post.image_url} 
                alt={post.title}
                className="post-image"
                onError={(e) => e.target.style.display = 'none'}
              />
            </div>
          )}
        </article>

        <CommentList postId={id} />
      </div>
    </div>
  );
}

export default PostPage;