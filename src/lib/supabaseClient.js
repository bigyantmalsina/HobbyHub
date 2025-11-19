import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// get all posts
export const fetchPosts = async (orderBy = 'created_at', searchQuery = '') => {
  let query = supabase.from('posts').select('*').order(orderBy, { ascending: false });
  
  // if there's a search query, filter by title
  if (searchQuery) {
    query = query.ilike('title', `%${searchQuery}%`);
  }
  
  const { data, error } = await query;
  if (error) throw error;
  return data;
};

// get single post
export const fetchPostById = async (id) => {
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('id', id)
    .single();
  
  if (error) throw error;
  return data;
};

// create new post
export const addPost = async (post) => {
  const { data, error } = await supabase
    .from('posts')
    .insert([{
      ...post,
      upvotes: 0,
      created_at: new Date().toISOString()
    }])
    .select();
  
  if (error) throw error;
  return data;
};

// update post
export const editPost = async (id, updates) => {
  const { data, error } = await supabase
    .from('posts')
    .update(updates)
    .eq('id', id)
    .select();
  
  if (error) throw error;
  return data;
};

// delete post
export const deletePost = async (id) => {
  const { error } = await supabase.from('posts').delete().eq('id', id);
  if (error) throw error;
};

// increment upvotes
export const upvotePost = async (id, currentUpvotes) => {
  const { data, error } = await supabase
    .from('posts')
    .update({ upvotes: currentUpvotes + 1 })
    .eq('id', id)
    .select();
  
  if (error) throw error;
  return data;
};

// get comments for a post
export const fetchComments = async (postId) => {
  const { data, error } = await supabase
    .from('comments')
    .select('*')
    .eq('post_id', postId)
    .order('created_at', { ascending: true });
  
  if (error) throw error;
  return data;
};

// add comment
export const addComment = async (comment) => {
  const { data, error } = await supabase
    .from('comments')
    .insert([{
      ...comment,
      created_at: new Date().toISOString()
    }])
    .select();
  
  if (error) throw error;
  return data;
};