import { useState, useEffect } from 'react';
import { fetchPosts } from '../lib/supabaseClient';
import PostCard from '../components/PostCard';

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [orderBy, setOrderBy] = useState('created_at');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchInput, setSearchInput] = useState('');

  useEffect(() => {
    loadPosts();
  }, [orderBy, searchQuery]);

  const loadPosts = async () => {
    try {
      setLoading(true);
      const data = await fetchPosts(orderBy, searchQuery);
      setPosts(data);
    } catch (err) {
      console.error('Error loading posts:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchQuery(searchInput);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading posts...</p>
      </div>
    );
  }

  return (
    <div className="home-page">
      <div className="home-header">
        <h1>🎮 Welcome to HobbyHub</h1>
        <p className="subtitle">Share your passion with the community!</p>
      </div>

      {/* search bar and sorting options */}
      <div className="controls-bar">
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search posts by title..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-button">
            🔍 Search
          </button>
        </form>

        <div className="sort-controls">
          <span className="sort-label">Order by:</span>
          <button
            className={`sort-button ${orderBy === 'created_at' ? 'active' : ''}`}
            onClick={() => setOrderBy('created_at')}
          >
            📅 Newest
          </button>
          <button
            className={`sort-button ${orderBy === 'upvotes' ? 'active' : ''}`}
            onClick={() => setOrderBy('upvotes')}
          >
            🔥 Most Upvoted
          </button>
        </div>
      </div>

      {searchQuery && (
        <div className="search-info">
          Showing results for: "<strong>{searchQuery}</strong>"
          <button 
            className="clear-search" 
            onClick={() => {
              setSearchQuery('');
              setSearchInput('');
            }}
          >
            Clear
          </button>
        </div>
      )}

      <div className="posts-feed">
        {posts.length === 0 ? (
          <div className="no-posts">
            <h2>No posts found</h2>
            <p>Be the first to create a post!</p>
          </div>
        ) : (
          posts.map((post) => <PostCard key={post.id} post={post} />)
        )}
      </div>
    </div>
  );
}

export default Home;