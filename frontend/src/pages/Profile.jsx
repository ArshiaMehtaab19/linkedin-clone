import React, { useState, useEffect } from 'react';
import { getAllPosts } from '../services/api';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';
import Navbar from '../components/Navbar';

const Profile = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserPosts = async () => {
      try {
        const response = await getAllPosts();
        const userPosts = response.data.filter((post) => post.user._id === user._id);
        setPosts(userPosts);
        setLoading(false);
      } catch (err) {
        console.error('Failed to load posts:', err);
        setLoading(false);
      }
    };

    fetchUserPosts();
  }, [user]);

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
            <h2 style={styles.loadingText}>Loading your profile...</h2>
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
          <div style={styles.profileCard} className="fade-in">
            <div style={styles.coverPhoto}></div>
            <div style={styles.profileContent}>
              <div style={styles.avatarContainer}>
                <div style={styles.avatar}>
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <div style={styles.statusBadge}>✓</div>
              </div>
              <div style={styles.userInfo}>
                <h1 style={styles.name}>{user?.name}</h1>
                <p style={styles.email}>
                  <span style={styles.emailIcon}>📧</span>
                  {user?.email}
                </p>
                <p style={styles.memberSince}>
                  <span style={styles.calendarIcon}>📅</span>
                  Member since {new Date(user?.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </p>
              </div>
            </div>
          </div>

          <div style={styles.statsContainer}>
            <div style={styles.statCard} className="fade-in">
              <div style={styles.statIcon}>📝</div>
              <h3 style={styles.statNumber}>{posts.length}</h3>
              <p style={styles.statLabel}>Total Posts</p>
            </div>
            <div style={styles.statCard} className="fade-in">
              <div style={styles.statIcon}>❤️</div>
              <h3 style={styles.statNumber}>
                {posts.reduce((total, post) => total + (post.likes?.length || 0), 0)}
              </h3>
              <p style={styles.statLabel}>Total Likes</p>
            </div>
            <div style={styles.statCard} className="fade-in">
              <div style={styles.statIcon}>💬</div>
              <h3 style={styles.statNumber}>
                {posts.reduce((total, post) => total + (post.comments?.length || 0), 0)}
              </h3>
              <p style={styles.statLabel}>Total Comments</p>
            </div>
          </div>

          <div style={styles.postsHeader}>
            <h2 style={styles.sectionTitle}>
              <span style={styles.sectionIcon}>📰</span>
              My Posts
            </h2>
          </div>

          <div style={styles.postsContainer}>
            {posts.length === 0 ? (
              <div style={styles.noPosts} className="fade-in">
                <span style={styles.noPostsIcon}>✍️</span>
                <h3 style={styles.noPostsTitle}>No posts yet!</h3>
                <p style={styles.noPostsText}>
                  Start sharing your thoughts and ideas with the community.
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
    maxWidth: '900px',
    margin: '0 auto',
  },
  profileCard: {
    background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)',
    borderRadius: '20px',
    marginBottom: '2rem',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
    overflow: 'hidden',
  },
  coverPhoto: {
    height: '180px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    position: 'relative',
  },
  profileContent: {
    padding: '0 2rem 2rem 2rem',
    position: 'relative',
  },
  avatarContainer: {
    position: 'relative',
    width: 'fit-content',
    marginTop: '-60px',
    marginBottom: '1rem',
  },
  avatar: {
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '3rem',
    fontWeight: 'bold',
    border: '5px solid white',
    boxShadow: '0 8px 30px rgba(102, 126, 234, 0.4)',
  },
  statusBadge: {
    position: 'absolute',
    bottom: '5px',
    right: '5px',
    width: '35px',
    height: '35px',
    borderRadius: '50%',
    backgroundColor: '#4caf50',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.2rem',
    border: '3px solid white',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
  },
  userInfo: {
    marginTop: '0.5rem',
  },
  name: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    margin: '0 0 0.5rem 0',
  },
  email: {
    fontSize: '1.1rem',
    color: '#666',
    margin: '0 0 0.5rem 0',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  emailIcon: {
    fontSize: '1.2rem',
  },
  memberSince: {
    fontSize: '0.95rem',
    color: '#999',
    margin: 0,
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  calendarIcon: {
    fontSize: '1rem',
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
  statsContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem',
  },
  statCard: {
    background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)',
    padding: '2rem',
    borderRadius: '20px',
    textAlign: 'center',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
    transition: 'transform 0.3s ease',
  },
  statIcon: {
    fontSize: '3rem',
    marginBottom: '1rem',
  },
  statNumber: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    margin: '0 0 0.5rem 0',
  },
  statLabel: {
    fontSize: '1rem',
    color: '#666',
    margin: 0,
    fontWeight: '500',
  },
  postsHeader: {
    marginBottom: '1.5rem',
    padding: '0 0.5rem',
  },
  sectionTitle: {
    fontSize: '1.8rem',
    fontWeight: 'bold',
    color: 'white',
    margin: 0,
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  sectionIcon: {
    fontSize: '2rem',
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

export default Profile;