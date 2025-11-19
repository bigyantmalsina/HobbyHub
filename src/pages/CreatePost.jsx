import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addPost } from '../lib/supabaseClient';

function CreatePost() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    image_url: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      alert('Title is required!');
      return;
    }

    try {
      setSubmitting(true);
      const newPost = await addPost(formData);
      navigate(`/post/${newPost[0].id}`);
    } catch (err) {
      console.error('Error creating post:', err);
      alert('Failed to create post. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="create-post-page">
      <div className="create-post-container">
        <h1>✨ Create a New Post</h1>
        <p className="page-description">Share your thoughts with the community</p>

        <form className="create-post-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>
              Title <span className="required">*</span>
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Give your post a catchy title..."
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label>Content (Optional)</label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Share your thoughts, experiences, or questions..."
              className="form-textarea"
              rows="8"
            />
          </div>

          <div className="form-group">
            <label>Image URL (Optional)</label>
            <input
              type="url"
              name="image_url"
              value={formData.image_url}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="form-input"
            />
            <small className="form-hint">
              Add an external image URL to make your post stand out
            </small>
          </div>

          {formData.image_url && (
            <div className="image-preview">
              <p className="preview-label">Image Preview:</p>
              <img 
                src={formData.image_url} 
                alt="Preview" 
                onError={(e) => e.target.style.display = 'none'}
              />
            </div>
          )}

          <div className="form-actions">
            <button 
              type="submit" 
              className="btn btn-primary btn-large"
              disabled={submitting}
            >
              {submitting ? 'Creating Post...' : '🚀 Create Post'}
            </button>
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={() => navigate('/')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreatePost;