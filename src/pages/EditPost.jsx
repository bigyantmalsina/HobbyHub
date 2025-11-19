import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchPostById, editPost } from '../lib/supabaseClient';

function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    image_url: ''
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadPost();
  }, [id]);

  const loadPost = async () => {
    try {
      setLoading(true);
      const data = await fetchPostById(id);
      setFormData({
        title: data.title || '',
        content: data.content || '',
        image_url: data.image_url || ''
      });
    } catch (err) {
      console.error('Error loading post:', err);
      alert('Failed to load post');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      alert('Title is required!');
      return;
    }

    try {
      setSubmitting(true);
      await editPost(id, formData);
      navigate(`/post/${id}`);
    } catch (err) {
      console.error('Error updating post:', err);
      alert('Failed to update post');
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

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading post...</p>
      </div>
    );
  }

  return (
    <div className="edit-post-page">
      <div className="edit-post-container">
        <h1>✏️ Edit Post</h1>
        <p className="page-description">Update your post details</p>

        <form className="edit-post-form" onSubmit={handleSubmit}>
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
              {submitting ? 'Saving Changes...' : '💾 Save Changes'}
            </button>
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={() => navigate(`/post/${id}`)}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditPost;