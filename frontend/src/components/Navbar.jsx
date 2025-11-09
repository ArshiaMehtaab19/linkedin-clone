import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logoutUser, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        <Link to="/feed" style={styles.logoContainer}>
          <div style={styles.logoCircle}>
            <span style={styles.logoIcon}>💼</span>
          </div>
          <div style={styles.logoTextContainer}>
            <span style={styles.logoText}>LinkedIn Clone</span>
            <span style={styles.logoTagline}>Professional Networking</span>
          </div>
        </Link>

        <div style={styles.navLinks}>
          {isAuthenticated ? (
            <>
              <Link to="/feed" style={styles.link}>
                <span style={styles.linkIcon}>🏠</span>
                <span style={styles.linkText}>Feed</span>
              </Link>
              <Link to="/profile" style={styles.link}>
                <span style={styles.linkIcon}>👤</span>
                <span style={styles.linkText}>Profile</span>
              </Link>
              <div style={styles.userBadge}>
                <span style={styles.userAvatar}>
                  {user?.name?.charAt(0).toUpperCase()}
                </span>
                <span style={styles.userName}>{user?.name}</span>
              </div>
              <button onClick={handleLogout} style={styles.logoutBtn}>
                <span style={styles.logoutIcon}>🚪</span>
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.link}>
                <span style={styles.linkText}>Login</span>
              </Link>
              <Link to="/signup" style={styles.signupBtn}>
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '1rem 0',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    backdropFilter: 'blur(10px)',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 2rem',
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    textDecoration: 'none',
    transition: 'transform 0.3s ease',
  },
  logoCircle: {
    width: '50px',
    height: '50px',
    borderRadius: '12px',
    background: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
  },
  logoIcon: {
    fontSize: '2rem',
  },
  logoTextContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.1rem',
  },
  logoText: {
    color: 'white',
    fontSize: '1.4rem',
    fontWeight: '800',
    letterSpacing: '-0.5px',
    lineHeight: '1',
  },
  logoTagline: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: '0.7rem',
    fontWeight: '500',
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
  },
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '1rem',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.6rem 1.2rem',
    borderRadius: '10px',
    transition: 'all 0.3s ease',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  linkIcon: {
    fontSize: '1.3rem',
  },
  linkText: {
    fontWeight: '600',
  },
  userBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.6rem 1.2rem',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: '50px',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
  },
  userAvatar: {
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    backgroundColor: 'white',
    color: '#667eea',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '1.1rem',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
  },
  userName: {
    color: 'white',
    fontWeight: '600',
    fontSize: '0.95rem',
  },
  logoutBtn: {
    backgroundColor: 'white',
    color: '#667eea',
    border: 'none',
    padding: '0.7rem 1.8rem',
    borderRadius: '50px',
    cursor: 'pointer',
    fontWeight: '700',
    fontSize: '0.95rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
    transition: 'all 0.3s ease',
  },
  logoutIcon: {
    fontSize: '1.1rem',
  },
  signupBtn: {
    backgroundColor: 'white',
    color: '#667eea',
    textDecoration: 'none',
    padding: '0.7rem 1.8rem',
    borderRadius: '50px',
    fontWeight: '700',
    fontSize: '0.95rem',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
    transition: 'all 0.3s ease',
  },
};

export default Navbar;