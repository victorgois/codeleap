const BASE_URL = 'https://dev.codeleap.co.uk/careers/';

export const api = {
  // Get all posts with pagination
  getPosts: async ({ offset = 0, limit = 10 } = {}) => {
    const response = await fetch(`${BASE_URL}?offset=${offset}&limit=${limit}`);
    if (!response.ok) throw new Error('Failed to fetch posts');
    return response.json();
  },

  // Create a new post
  createPost: async (data) => {
    const response = await fetch(BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create post');
    return response.json();
  },

  // Update a post
  updatePost: async (id, data) => {
    const response = await fetch(`${BASE_URL}${id}/`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to update post');
    return response.json();
  },

  // Delete a post
  deletePost: async (id) => {
    const response = await fetch(`${BASE_URL}${id}/`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete post');
    return true;
  },
};
