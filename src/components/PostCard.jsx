import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { useLikes } from '../hooks/useLikes';
import { useComments } from '../hooks/useComments';
import { formatDate } from '../utils/dateUtils';
import { parseMentions } from '../utils/mentions';
import CommentSection from './CommentSection';
import EditModal from './EditModal';
import DeleteModal from './DeleteModal';
import './PostCard.css';

const PostCard = ({ post }) => {
  const { user } = useAuth();
  const { toggleLike, getLikesCount, hasUserLiked } = useLikes();
  const { getComments } = useComments();
  const [showComments, setShowComments] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const isOwner = user === post.username;
  const likesCount = getLikesCount(post.id);
  const hasLiked = hasUserLiked(post.id, user);
  const comments = getComments(post.id);

  const handleLike = () => {
    toggleLike(post.id, user);
  };

  const renderTextWithMentions = (text) => {
    const parts = parseMentions(text);
    return parts.map((part, index) => {
      if (part.type === 'mention') {
        return (
          <span key={index} className="mention">
            {part.content}
          </span>
        );
      }
      return <span key={index}>{part.content}</span>;
    });
  };

  return (
    <>
      <div className="post-card fade-in">
        <div className="post-header">
          <div className="post-header-left">
            <h3>{post.title}</h3>
            <div className="post-meta">
              <span className="post-author">@{post.username}</span>
              <span className="post-divider">•</span>
              <span className="post-time">{formatDate(post.created_datetime)}</span>
            </div>
          </div>
          {isOwner && (
            <div className="post-actions">
              <button
                onClick={() => setShowEditModal(true)}
                className="ghost"
                title="Edit post"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button
                onClick={() => setShowDeleteModal(true)}
                className="ghost danger-text"
                title="Delete post"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <polyline points="3 6 5 6 21 6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          )}
        </div>

        <div className="post-content">
          <p>{renderTextWithMentions(post.content)}</p>
        </div>

        <div className="post-footer">
          <button
            onClick={handleLike}
            className={`action-button ${hasLiked ? 'liked' : ''}`}
            title={hasLiked ? 'Unlike' : 'Like'}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill={hasLiked ? 'currentColor' : 'none'} stroke="currentColor">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>{likesCount}</span>
          </button>

          <button
            onClick={() => setShowComments(!showComments)}
            className="action-button"
            title={showComments ? 'Hide comments' : 'Show comments'}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>{comments.length}</span>
          </button>
        </div>

        {showComments && <CommentSection postId={post.id} />}
      </div>

      {showEditModal && (
        <EditModal
          post={post}
          onClose={() => setShowEditModal(false)}
        />
      )}

      {showDeleteModal && (
        <DeleteModal
          post={post}
          onClose={() => setShowDeleteModal(false)}
        />
      )}
    </>
  );
};

export default PostCard;
