import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import './PostForm.css';

const PostForm = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const createPostMutation = useMutation({
    mutationFn: api.createPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      setTitle('');
      setContent('');
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() && content.trim()) {
      createPostMutation.mutate({
        username: user,
        title: title.trim(),
        content: content.trim(),
      });
    }
  };

  const isFormValid = title.trim() && content.trim();

  return (
    <div className="post-form-container fade-in">
      <h3>What's on your mind?</h3>
      <form onSubmit={handleSubmit} className="post-form">
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Hello world"
            maxLength={100}
            disabled={createPostMutation.isPending}
          />
        </div>
        <div className="form-group">
          <label htmlFor="content">Content</label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share your thoughts... You can mention others using @username"
            rows={4}
            disabled={createPostMutation.isPending}
          />
        </div>
        <div className="form-footer">
          <button
            type="submit"
            className="primary"
            disabled={!isFormValid || createPostMutation.isPending}
          >
            {createPostMutation.isPending ? 'Creating...' : 'Create'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostForm;
