import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../services/api';
import './Modal.css';

const DeleteModal = ({ post, onClose }) => {
  const queryClient = useQueryClient();

  const deletePostMutation = useMutation({
    mutationFn: () => api.deletePost(post.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      onClose();
    },
  });

  const handleDelete = () => {
    deletePostMutation.mutate();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content modal-small fade-in" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Delete Post</h3>
          <button onClick={onClose} className="ghost close-button">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <line x1="18" y1="6" x2="6" y2="18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="6" y1="6" x2="18" y2="18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <div className="modal-body">
          <p>Are you sure you want to delete this post? This action cannot be undone.</p>
        </div>

        <div className="modal-actions">
          <button onClick={onClose} className="secondary" disabled={deletePostMutation.isPending}>
            Cancel
          </button>
          <button
            onClick={handleDelete}
            className="danger"
            disabled={deletePostMutation.isPending}
          >
            {deletePostMutation.isPending ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
