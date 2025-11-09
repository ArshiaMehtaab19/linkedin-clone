import React, { useState, useEffect } from 'react';
import { getAllPosts } from '../services/api';
import CreatePost from '../components/CreatePost';
import PostCard from '../components/PostCard';
import Navbar from '../components/Navbar';

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchPosts = async () => {
    try {
      const response = await getAllPosts();
      setPosts(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load posts');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handlePostCreated = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  const handlePostUpdated = (updatedPost) => {
    setPosts(posts.map((post) => (post._id === updatedPost._id ? updatedPost : post)));
  };

  const handlePostDeleted = (postId) => {
    setPosts(posts.filter((post) => post._id !== postId));
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div style={styles.container}>
          <div style={styles.loadingContainer}>
            <div style={styles.loader}></div>
            <h2 style={styles.loadingText}>Loading amazing posts...</h2>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div style={styles.container}>
        <div style={styles.content}>
          <div style={styles.welcomeCard} className="fade-in">
            <h1 style={styles.welcomeTitle}>
              <span style={styles.welcomeIcon}>👋</span>
              Welcome to Your Feed!
            </h1>
            <p style={styles.welcomeSubtitle}>
              Share your thoughts, connect with others, and discover amazing content
            </p>
          </div>

          <CreatePost onPostCreated={handlePostCreated} />

          {error && (
            <div style={styles.error}>
              <span style={styles.errorIcon}>⚠️</span>
              {error}
            </div>
          )}

          <div style={styles.postsHeader}>
            <h2 style={styles.postsTitle}>
              <span style={styles.postsTitleIcon}>📰</span>
              Latest Posts
            </h2>
            <span style={styles.postCount}>{posts.length} Posts</span>
          </div>

          <div style={styles.postsContainer}>
            {posts.length === 0 ? (
              <div style={styles.noPosts} className="fade-in">
                <span style={styles.noPostsIcon}>📝</span>
                <h3 style={styles.noPostsTitle}>No posts yet!</h3>
                <p style={styles.noPostsText}>
                  Be the first to share something amazing with the community.
                </p>
              </div>
            ) : (
              posts.map((post) => (
                <PostCard
                  key={post._id}
                  post={post}
                  onPostUpdated={handlePostUpdated}
                  onPostDeleted={handlePostDeleted}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
};

const styles = {
  container: {
    minHeight: 'calc(100vh - 70px)',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '2rem 1rem',
  },
  content: {
    maxWidth: '800px',
    margin: '0 auto',
  },
  welcomeCard: {
    background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)',
    borderRadius: '20px',
    padding: '2.5rem',
    marginBottom: '2rem',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
    textAlign: 'center',
    border: '1px solid rgba(255, 255, 255, 0.3)',
  },
  welcomeTitle: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    margin: '0 0 1rem 0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1rem',
  },
  welcomeIcon: {
    fontSize: '3rem',
    animation: 'wave 2s ease infinite',
  },
  welcomeSubtitle: {
    fontSize: '1.1rem',
    color: '#666',
    margin: 0,
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '60vh',
    gap: '1.5rem',
  },
  loader: {
    width: '60px',
    height: '60px',
    border: '6px solid rgba(255, 255, 255, 0.3)',
    borderTop: '6px solid white',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  loadingText: {
    color: 'white',
    fontSize: '1.5rem',
    fontWeight: '600',
  },
  error: {
    backgroundColor: '#fee',
    color: '#c33',
    padding: '1.25rem',
    borderRadius: '15px',
    marginBottom: '1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    fontSize: '1rem',
    fontWeight: '500',
    border: '2px solid #fcc',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
  },
  errorIcon: {
    fontSize: '1.5rem',
  },
  postsHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
    padding: '0 0.5rem',
  },
  postsTitle: {
    fontSize: '1.8rem',
    fontWeight: 'bold',
    color: 'white',
    margin: 0,
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  postsTitleIcon: {
    fontSize: '2rem',
  },
  postCount: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    color: 'white',
    padding: '0.5rem 1rem',
    borderRadius: '50px',
    fontSize: '0.9rem',
    fontWeight: '600',
    backdropFilter: 'blur(10px)',
  },
  postsContainer: {
    display: 'flex',
    flexDirection: 'column',
  },
  noPosts: {
    textAlign: 'center',
    padding: '4rem 2rem',
    background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)',
    borderRadius: '20px',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
  },
  noPostsIcon: {
    fontSize: '5rem',
    marginBottom: '1rem',
    display: 'block',
  },
  noPostsTitle: {
    fontSize: '1.8rem',
    fontWeight: 'bold',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    margin: '0 0 1rem 0',
  },
  noPostsText: {
    fontSize: '1.1rem',
    color: '#666',
    margin: 0,
  },
};

export default Feed;