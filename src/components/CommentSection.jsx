import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useComments } from '../hooks/useComments';
import { formatDate } from '../utils/dateUtils';
import { parseMentions } from '../utils/mentions';
import './CommentSection.css';

const CommentSection = ({ postId }) => {
  const { user } = useAuth();
  const { addComment, deleteComment, getComments } = useComments();
  const [commentText, setCommentText] = useState('');
  const comments = getComments(postId);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (commentText.trim()) {
      addComment(postId, {
        username: user,
        content: commentText.trim(),
      });
      setCommentText('');
    }
  };

  const handleDelete = (commentId) => {
    deleteComment(postId, commentId);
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
    <div className="comment-section slide-in">
      <form onSubmit={handleSubmit} className="comment-form">
        <input
          type="text"
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          placeholder="Write a comment... Use @username to mention"
          className="comment-input"
        />
        <button type="submit" className="primary" disabled={!commentText.trim()}>
          Post
        </button>
      </form>

      {comments.length > 0 && (
        <div className="comments-list">
          {comments.map((comment) => (
            <div key={comment.id} className="comment fade-in">
              <div className="comment-header">
                <div className="comment-meta">
                  <span className="comment-author">@{comment.username}</span>
                  <span className="comment-time">{formatDate(comment.created_datetime)}</span>
                </div>
                {user === comment.username && (
                  <button
                    onClick={() => handleDelete(comment.id)}
                    className="ghost delete-comment"
                    title="Delete comment"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <polyline points="3 6 5 6 21 6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                )}
              </div>
              <p className="comment-content">{renderTextWithMentions(comment.content)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CommentSection;
