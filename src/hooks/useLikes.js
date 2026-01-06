import { useState, useEffect } from 'react';

const LIKES_KEY = 'codeleap_likes';

export const useLikes = () => {
  const [likes, setLikes] = useState({});

  useEffect(() => {
    const storedLikes = localStorage.getItem(LIKES_KEY);
    if (storedLikes) {
      try {
        setLikes(JSON.parse(storedLikes));
      } catch (e) {
        console.error('Failed to parse likes:', e);
      }
    }
  }, []);

  const toggleLike = (postId, username) => {
    setLikes((prev) => {
      const postLikes = prev[postId] || [];
      const hasLiked = postLikes.includes(username);

      const newPostLikes = hasLiked
        ? postLikes.filter((u) => u !== username)
        : [...postLikes, username];

      const newLikes = {
        ...prev,
        [postId]: newPostLikes,
      };

      localStorage.setItem(LIKES_KEY, JSON.stringify(newLikes));
      return newLikes;
    });
  };

  const getLikesCount = (postId) => {
    return (likes[postId] || []).length;
  };

  const hasUserLiked = (postId, username) => {
    return (likes[postId] || []).includes(username);
  };

  return { toggleLike, getLikesCount, hasUserLiked };
};
