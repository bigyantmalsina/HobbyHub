import { useState, useEffect } from 'react';
import { fetchComments, addComment } from '../lib/supabaseClient';

function CommentList({ postId }) {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState({ author: '', content: '' });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadComments();
  }, [postId]);

  const loadComments = async () => {
    try {
      setLoading(true);
      const data = await fetchComments(postId);
      setComments(data);
    } catch (err) {
      console.error('Error loading comments:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!newComment.author.trim() || !newComment.content.trim()) {
      alert('Please fill in all fields');
      return;
    }

    try {
      setSubmitting(true);
      await addComment({
        post_id: postId,
        author: newComment.author,
        content: newComment.content
      });
      
      // reset form and reload comments
      setNewComment({ author: '', content: '' });
      await loadComments();
    } catch (err) {
      console.error('Error adding comment:', err);
      alert('Failed to add comment');
    } finally {
      setSubmitting(false);
    }
  };

  // helper to show time ago
  const formatDate = (dateString) => {
    const now = new Date();
    const commentDate = new Date(dateString);
    const seconds = Math.floor((now - commentDate) / 1000);
    
    if (seconds < 60) return 'just now';
    if (seconds < 3600) {
      const mins = Math.floor(seconds / 60);
      return `${mins} ${mins === 1 ? 'minute' : 'minutes'} ago`;
    }
    if (seconds < 86400) {
      const hrs = Math.floor(seconds / 3600);
      return `${hrs} ${hrs === 1 ? 'hour' : 'hours'} ago`;
    }
    const days = Math.floor(seconds / 86400);
    if (days < 7) {
      return `${days} ${days === 1 ? 'day' : 'days'} ago`;
    }
    
    return commentDate.toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="comments-section">
        <div className="loading">Loading comments...</div>
      </div>
    );
  }

  return (
    <div className="comments-section">
      <h2 className="comments-header">
        💬 Comments ({comments.length})
      </h2>
      
      {/* form to add new comment */}
      <form className="comment-form" onSubmit={handleSubmit}>
        <h3>Leave a Comment</h3>
        <div className="form-group">
          <input
            type="text"
            placeholder="Your name"
            value={newComment.author}
            onChange={(e) => setNewComment({ ...newComment, author: e.target.value })}
            className="form-input"
          />
        </div>
        <div className="form-group">
          <textarea
            placeholder="Share your thoughts..."
            value={newComment.content}
            onChange={(e) => setNewComment({ ...newComment, content: e.target.value })}
            className="form-textarea"
            rows="4"
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Posting...' : '📝 Post Comment'}
        </button>
      </form>

      {/* list of comments */}
      <div className="comments-list">
        {comments.length === 0 ? (
          <div className="no-comments">
            <p>No comments yet. Be the first to comment!</p>
          </div>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="comment">
              <div className="comment-header">
                <span className="comment-author">👤 {comment.author}</span>
                <span className="comment-date">{formatDate(comment.created_at)}</span>
              </div>
              <p className="comment-content">{comment.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default CommentList;