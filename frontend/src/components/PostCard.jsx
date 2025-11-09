import React, { useState } from 'react';
import { deletePost, likePost, addComment, updatePost } from '../services/api';
import { useAuth } from '../context/AuthContext';

const PostCard = ({ post, onPostUpdated, onPostDeleted }) => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(post.content);
  const [commentText, setCommentText] = useState('');
  const [showComments, setShowComments] = useState(false);
  const [localPost, setLocalPost] = useState(post);

  const isOwner = user?._id === localPost.user?._id;
  const isLiked = localPost.likes?.includes(user?._id);

  const handleLike = async () => {
    try {
      const response = await likePost(localPost._id);
      setLocalPost(response.data);
      if (onPostUpdated) onPostUpdated(response.data);
    } catch (error) {
      console.error('Failed to like post:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await deletePost(localPost._id);
        if (onPostDeleted) onPostDeleted(localPost._id);
      } catch (error) {
        console.error('Failed to delete post:', error);
      }
    }
  };

  const handleUpdate = async () => {
    try {
      const response = await updatePost(localPost._id, { content: editContent });
      setLocalPost(response.data);
      setIsEditing(false);
      if (onPostUpdated) onPostUpdated(response.data);
    } catch (error) {
      console.error('Failed to update post:', error);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    try {
      const response = await addComment(localPost._id, { text: commentText });
      setLocalPost(response.data);
      setCommentText('');
      if (onPostUpdated) onPostUpdated(response.data);
    } catch (error) {
      console.error('Failed to add comment:', error);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div style={styles.card} className="card-hover fade-in">
      <div style={styles.header}>
        <div style={styles.userInfo}>
          <div style={styles.avatar}>
            {localPost.user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 style={styles.userName}>{localPost.user?.name}</h3>
            <p style={styles.date}>
              <span style={styles.dateIcon}>🕐</span>
              {formatDate(localPost.createdAt)}
            </p>
          </div>
        </div>
        {isOwner && (
          <div style={styles.actions}>
            <button onClick={() => setIsEditing(!isEditing)} style={styles.editBtn}>
              {isEditing ? '❌ Cancel' : '✏️ Edit'}
            </button>
            <button onClick={handleDelete} style={styles.deleteBtn}>
              🗑️ Delete
            </button>
          </div>
        )}
      </div>

      {isEditing ? (
        <div style={styles.editSection}>
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            style={styles.textarea}
            rows="4"
          />
          <button onClick={handleUpdate} style={styles.saveBtn}>
            💾 Save Changes
          </button>
        </div>
      ) : (
        <p style={styles.content}>{localPost.content}</p>
      )}

      <div style={styles.stats}>
        <span style={styles.stat}>
          ❤️ {localPost.likes?.length || 0} {localPost.likes?.length === 1 ? 'Like' : 'Likes'}
        </span>
        <span style={styles.stat}>
          💬 {localPost.comments?.length || 0} {localPost.comments?.length === 1 ? 'Comment' : 'Comments'}
        </span>
      </div>

      <div style={styles.interactions}>
        <button 
          onClick={handleLike} 
          style={{
            ...styles.interactionBtn,
            ...(isLiked ? styles.likedBtn : {}),
          }}
        >
          {isLiked ? '❤️ Liked' : '🤍 Like'}
        </button>
        <button onClick={() => setShowComments(!showComments)} style={styles.interactionBtn}>
          💬 Comment
        </button>
      </div>

      {showComments && (
        <div style={styles.commentsSection}>
          <form onSubmit={handleComment} style={styles.commentForm}>
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a comment..."
              style={styles.commentInput}
            />
            <button type="submit" style={styles.commentSubmitBtn}>
              📤
            </button>
          </form>

          <div style={styles.commentsList}>
            {localPost.comments?.length === 0 ? (
              <p style={styles.noComments}>No comments yet. Be the first to comment!</p>
            ) : (
              localPost.comments?.map((comment, index) => (
                <div key={index} style={styles.comment}>
                  <div style={styles.commentAvatar}>
                    {comment.user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <div style={styles.commentContent}>
                    <strong style={styles.commentAuthor}>{comment.user?.name}</strong>
                    <p style={styles.commentText}>{comment.text}</p>
                    <span style={styles.commentDate}>
                      {formatDate(comment.createdAt)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  card: {
    background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)',
    borderRadius: '20px',
    padding: '2rem',
    marginBottom: '1.5rem',
    boxShadow: '0 10px 40px rgba(102, 126, 234, 0.12)',
    border: '1px solid rgba(102, 126, 234, 0.1)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '1.5rem',
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  avatar: {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.3rem',
    fontWeight: 'bold',
    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
  },
  userName: {
    margin: 0,
    fontSize: '1.15rem',
    fontWeight: 'bold',
    color: '#333',
  },
  date: {
    margin: '0.25rem 0 0 0',
    fontSize: '0.85rem',
    color: '#999',
    display: 'flex',
    alignItems: 'center',
    gap: '0.3rem',
  },
  dateIcon: {
    fontSize: '0.9rem',
  },
  actions: {
    display: 'flex',
    gap: '0.5rem',
  },
  editBtn: {
    padding: '0.5rem 1rem',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    fontSize: '0.85rem',
    fontWeight: '600',
    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
  },
  deleteBtn: {
    padding: '0.5rem 1rem',
    background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    fontSize: '0.85rem',
    fontWeight: '600',
    boxShadow: '0 4px 12px rgba(238, 90, 111, 0.3)',
  },
  content: {
    fontSize: '1.05rem',
    lineHeight: '1.7',
    color: '#333',
    marginBottom: '1.5rem',
    whiteSpace: 'pre-wrap',
  },
  editSection: {
    marginBottom: '1.5rem',
  },
  textarea: {
    width: '100%',
    padding: '1rem',
    border: '2px solid #e8e8ff',
    borderRadius: '12px',
    fontSize: '1rem',
    fontFamily: 'inherit',
    marginBottom: '0.75rem',
    backgroundColor: 'white',
  },
  saveBtn: {
    padding: '0.65rem 1.5rem',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    fontWeight: '600',
    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
  },
  stats: {
    display: 'flex',
    gap: '1.5rem',
    paddingBottom: '1rem',
    borderBottom: '2px solid #f0f0ff',
    marginBottom: '1rem',
  },
  stat: {
    fontSize: '0.95rem',
    color: '#666',
    fontWeight: '500',
  },
  interactions: {
    display: 'flex',
    gap: '1rem',
  },
  interactionBtn: {
    flex: 1,
    padding: '0.75rem',
    backgroundColor: 'white',
    border: '2px solid #e8e8ff',
    borderRadius: '12px',
    cursor: 'pointer',
    fontSize: '0.95rem',
    fontWeight: '600',
    color: '#667eea',
    transition: 'all 0.3s ease',
  },
  likedBtn: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
  },
  commentsSection: {
    marginTop: '1.5rem',
    paddingTop: '1.5rem',
    borderTop: '2px solid #f0f0ff',
  },
  commentForm: {
    display: 'flex',
    gap: '0.75rem',
    marginBottom: '1.5rem',
  },
  commentInput: {
    flex: 1,
    padding: '0.85rem',
    border: '2px solid #e8e8ff',
    borderRadius: '50px',
    fontSize: '0.95rem',
    backgroundColor: 'white',
  },
  commentSubmitBtn: {
    padding: '0.85rem 1.5rem',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    fontSize: '1.2rem',
    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
  },
  commentsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  noComments: {
    textAlign: 'center',
    color: '#999',
    fontSize: '0.95rem',
    padding: '1.5rem',
    backgroundColor: '#f8f9ff',
    borderRadius: '12px',
  },
  comment: {
    display: 'flex',
    gap: '0.75rem',
    padding: '1rem',
    backgroundColor: '#f8f9ff',
    borderRadius: '12px',
  },
  commentAvatar: {
    width: '35px',
    height: '35px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.95rem',
    fontWeight: 'bold',
    flexShrink: 0,
  },
  commentContent: {
    flex: 1,
  },
  commentAuthor: {
    fontSize: '0.95rem',
    color: '#333',
    fontWeight: 'bold',
  },
  commentText: {
    margin: '0.25rem 0',
    fontSize: '0.9rem',
    color: '#555',
    lineHeight: '1.5',
  },
  commentDate: {
    fontSize: '0.75rem',
    color: '#999',
  },
};

export default PostCard;