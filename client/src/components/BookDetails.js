import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { booksAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { SUBSCRIPTION_PRICE } from '../config/subscription';
import './BookDetails.css';

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBook();
  }, [id]);

  const fetchBook = async () => {
    try {
      setLoading(true);
      const response = await booksAPI.getById(id);
      setBook(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load book details.');
      console.error('Error fetching book:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (user?.isActive) {
      alert('You already have access to all books!');
      navigate('/dashboard');
      return;
    }

    navigate('/subscribe');
  };

  const handleDownload = async () => {
    if (!user?.isActive) {
      alert('Your account is not activated yet. Please complete payment and wait for admin activation.');
      return;
    }

    try {
      const response = await booksAPI.download(id);
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${book.title}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert('Failed to download book. Please try again.');
      console.error('Error downloading book:', err);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading book details...</p>
      </div>
    );
  }

  if (error && !book) {
    return (
      <div className="error-container">
        <p>{error}</p>
        <button onClick={() => navigate('/books')}>Back to Books</button>
      </div>
    );
  }

  if (!book) {
    return null;
  }

  // Get backend base URL (remove /api suffix if present)
  const getImageUrl = (filename) => {
    if (!filename) return null;
    const baseURL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
    const backendBase = baseURL.replace('/api', '');
    // If filename already includes full URL or starts with /, use as is
    if (filename.startsWith('http') || filename.startsWith('/uploads')) {
      return filename.startsWith('/') ? `${backendBase}${filename}` : filename;
    }
    return `${backendBase}/uploads/${filename}`;
  };

  return (
    <div className="book-details-container">
      <button onClick={() => navigate('/books')} className="back-button">
        ← Back to Books
      </button>
      <div className="book-details">
        <div className="book-details-cover">
          {book.coverImage ? (
            <img 
              src={getImageUrl(book.coverImage)}
              alt={book.title}
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
          ) : null}
          <div className="book-placeholder-large" style={{ display: book.coverImage ? 'none' : 'flex' }}>
            📖
          </div>
        </div>
        <div className="book-details-info">
          <h1>{book.title}</h1>
          <p className="book-details-author">by {book.author}</p>
          {book.category && (
            <span className="book-category">{book.category}</span>
          )}
          <div className="book-details-description">
            <h3>Description</h3>
            <p>{book.description}</p>
          </div>
          <div className="book-details-actions">
            {isAuthenticated && user?.isActive ? (
              <button onClick={handleDownload} className="download-button">
                📥 Download PDF
              </button>
            ) : (
              <div>
                <button
                  onClick={handleSubscribe}
                  className="purchase-button"
                >
                  Subscribe - {SUBSCRIPTION_PRICE} EGP
                </button>
                <p className="subscription-note">
                  Subscribe once to get access to all books in our collection
                </p>
              </div>
            )}
          </div>
          {error && <p className="error-message">{error}</p>}
        </div>
      </div>
    </div>
  );
};

export default BookDetails;

