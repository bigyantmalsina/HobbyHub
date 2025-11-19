import { Link } from 'react-router-dom';

function PostCard({ post }) {
  // helper function to show how long ago post was created
  const getTimeAgo = (dateString) => {
    const now = new Date();
    const postDate = new Date(dateString);
    const secondsAgo = Math.floor((now - postDate) / 1000);
    
    // calculate time intervals
    if (secondsAgo < 60) return 'just now';
    if (secondsAgo < 3600) {
      const mins = Math.floor(secondsAgo / 60);
      return `${mins} ${mins === 1 ? 'minute' : 'minutes'} ago`;
    }
    if (secondsAgo < 86400) {
      const hrs = Math.floor(secondsAgo / 3600);
      return `${hrs} ${hrs === 1 ? 'hour' : 'hours'} ago`;
    }
    if (secondsAgo < 604800) {
      const days = Math.floor(secondsAgo / 86400);
      return `${days} ${days === 1 ? 'day' : 'days'} ago`;
    }
    
    const weeks = Math.floor(secondsAgo / 604800);
    return `${weeks} ${weeks === 1 ? 'week' : 'weeks'} ago`;
  };

  return (
    <Link to={`/post/${post.id}`} className="post-card-link">
      <div className="post-card">
        <div className="post-card-header">
          <h2 className="post-card-title">{post.title}</h2>
          <span className="post-card-time">{getTimeAgo(post.created_at)}</span>
        </div>
        <div className="post-card-footer">
          <div className="upvote-display">
            <span className="upvote-icon">⬆️</span>
            <span className="upvote-count">{post.upvotes || 0} upvotes</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default PostCard;