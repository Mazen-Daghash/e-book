import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { booksAPI } from '../utils/api';
import './BookList.css';

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const response = await booksAPI.getAll();
      setBooks(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load books. Please try again later.');
      console.error('Error fetching books:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading books...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p>{error}</p>
        <button onClick={fetchBooks}>Try Again</button>
      </div>
    );
  }

  // Get backend base URL (remove /api suffix if present)
  const getImageUrl = (filename) => {
    if (!filename) return null;
    const baseURL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
    const backendBase = baseURL.replace('/api', '');
    // If filename already includes full URL or starts with /uploads, use as is
    if (filename.startsWith('http') || filename.startsWith('/uploads')) {
      return filename.startsWith('/') ? `${backendBase}${filename}` : filename;
    }
    return `${backendBase}/uploads/${filename}`;
  };

  return (
    <div className="book-list-container">
      <h1>Available Books</h1>
      {books.length === 0 ? (
        <div className="no-books">
          <p>No books available at the moment.</p>
        </div>
      ) : (
        <div className="books-grid">
          {books.map((book) => (
            <div key={book._id} className="book-card">
              <div className="book-cover">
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
                <div className="book-placeholder" style={{ display: book.coverImage ? 'none' : 'flex' }}>
                  📖
                </div>
              </div>
              <div className="book-info">
                <h3>{book.title}</h3>
                <p className="book-author">by {book.author}</p>
                <p className="book-description">
                  {book.description.length > 150
                    ? `${book.description.substring(0, 150)}...`
                    : book.description}
                </p>
                {book.category && (
                  <span className="book-category">{book.category}</span>
                )}
                <Link to={`/books/${book._id}`} className="book-button">
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BookList;

