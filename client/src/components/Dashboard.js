import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { usersAPI, paymentsAPI, booksAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [booksResponse, paymentsResponse] = await Promise.all([
        usersAPI.getMyBooks(),
        paymentsAPI.getMyPayments(),
      ]);
      setBooks(booksResponse.data.books || []);
      setPayments(paymentsResponse.data || []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (bookId, bookTitle) => {
    if (!user?.isActive) {
      alert('Your account is not activated yet. Please complete payment and wait for admin activation.');
      return;
    }

    try {
      const response = await booksAPI.download(bookId);
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${bookTitle}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      alert('Failed to download book. Please try again.');
      console.error('Error downloading book:', error);
    }
  };

  const latestPayment = payments.length > 0 ? payments[0] : null;

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <h1>My Dashboard</h1>

      <div className="dashboard-status">
        <div className={`status-card ${user?.isActive ? 'active' : 'inactive'}`}>
          <h3>Account Status</h3>
          <p className="status-text">
            {user?.isActive ? '✅ Activated' : '⏳ Pending Activation'}
          </p>
          {!user?.isActive && (
            <p className="status-message">
              Complete subscription payment and wait for admin activation to access all books.
            </p>
          )}
        </div>

        {latestPayment && (
          <div className="payment-status-card">
            <h3>Latest Payment</h3>
            <p><strong>Amount:</strong> ${latestPayment.amount}</p>
            <p><strong>Status:</strong> {latestPayment.status}</p>
            <p><strong>Date:</strong> {new Date(latestPayment.createdAt).toLocaleDateString()}</p>
            {latestPayment.status === 'completed' && !user?.isActive && (
              <p className="wait-notice">⏳ Waiting for admin activation...</p>
            )}
          </div>
        )}
      </div>

      <div className="dashboard-books">
        <h2>My Books</h2>
        {user?.isActive ? (
          books.length > 0 ? (
            <div className="books-grid">
              {(() => {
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

                return books.map((book) => (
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
                    <button
                      onClick={() => handleDownload(book._id, book.title)}
                      className="download-button"
                    >
                      📥 Download PDF
                    </button>
                  </div>
                </div>
                ));
              })()}
            </div>
          ) : (
            <p>No books available yet.</p>
          )
        ) : (
          <div className="no-access">
            <p>You don't have access to books yet. Please complete subscription payment first.</p>
            <Link to="/books" className="browse-button">
              Subscribe Now
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

