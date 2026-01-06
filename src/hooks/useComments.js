import { useState, useEffect } from 'react';

const COMMENTS_KEY = 'codeleap_comments';

export const useComments = () => {
  const [comments, setComments] = useState({});

  useEffect(() => {
    const storedComments = localStorage.getItem(COMMENTS_KEY);
    if (storedComments) {
      try {
        setComments(JSON.parse(storedComments));
      } catch (e) {
        console.error('Failed to parse comments:', e);
      }
    }
  }, []);

  const addComment = (postId, comment) => {
    setComments((prev) => {
      const postComments = prev[postId] || [];
      const newComment = {
        id: Date.now() + Math.random(),
        username: comment.username,
        content: comment.content,
        created_datetime: new Date().toISOString(),
      };

      const newComments = {
        ...prev,
        [postId]: [...postComments, newComment],
      };

      localStorage.setItem(COMMENTS_KEY, JSON.stringify(newComments));
      return newComments;
    });
  };

  const deleteComment = (postId, commentId) => {
    setComments((prev) => {
      const postComments = prev[postId] || [];
      const newComments = {
        ...prev,
        [postId]: postComments.filter((c) => c.id !== commentId),
      };

      localStorage.setItem(COMMENTS_KEY, JSON.stringify(newComments));
      return newComments;
    });
  };

  const getComments = (postId) => {
    return comments[postId] || [];
  };

  return { addComment, deleteComment, getComments };
};
