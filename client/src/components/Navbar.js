import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          📚 Badawai book hub
        </Link>
        <div className="navbar-links">
          <Link to="/books" className="nav-link">Books</Link>
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="nav-link">My Books</Link>
              {isAdmin && (
                <Link to="/admin" className="nav-link admin-link">Admin Panel</Link>
              )}
              <span className="nav-user">Hello, {user?.name}</span>
              <button onClick={handleLogout} className="nav-button">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="nav-button">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

