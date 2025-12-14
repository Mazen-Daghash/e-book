import React, { useState, useEffect } from 'react';
import { adminAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import './AdminPanel.css';

const AdminPanel = () => {
  const { isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [payments, setPayments] = useState([]);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  
  // Add Book form state
  const [bookForm, setBookForm] = useState({
    title: '',
    author: '',
    description: '',
    category: '',
    pdfFile: null,
    coverImage: null,
  });
  const [submitting, setSubmitting] = useState(false);
  
  // Edit Book state
  const [editingBook, setEditingBook] = useState(null);
  const [editForm, setEditForm] = useState({
    title: '',
    author: '',
    description: '',
    category: '',
    isActive: true,
    pdfFile: null,
    coverImage: null,
  });
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (isAdmin) {
      fetchData();
    }
  }, [isAdmin, activeTab]);

  const fetchData = async () => {
    try {
      setLoading(true);
      if (activeTab === 'users') {
        const response = await adminAPI.getUsers();
        setUsers(response.data);
      } else if (activeTab === 'payments') {
        const response = await adminAPI.getPayments();
        setPayments(response.data);
      } else if (activeTab === 'books') {
        const response = await adminAPI.getBooks();
        setBooks(response.data);
      }
      // Don't fetch data for 'add-book' tab
    } catch (error) {
      console.error('Error fetching admin data:', error);
      setMessage('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleActivateUser = async (userId) => {
    try {
      await adminAPI.activateUser(userId);
      setMessage('User activated successfully');
      fetchData();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to activate user');
      console.error('Error activating user:', error);
    }
  };

  const handleDeactivateUser = async (userId) => {
    try {
      await adminAPI.deactivateUser(userId);
      setMessage('User deactivated successfully');
      fetchData();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to deactivate user');
      console.error('Error deactivating user:', error);
    }
  };

  const handleBookFormChange = (e) => {
    const { name, value } = e.target;
    setBookForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const { name } = e.target;
    const file = e.target.files[0];
    setBookForm((prev) => ({
      ...prev,
      [name]: file,
    }));
  };

  const handleSubmitBook = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage('');

    try {
      const bookData = {
        title: bookForm.title,
        author: bookForm.author,
        description: bookForm.description,
        category: bookForm.category || '',
        price: '0', // Subscription model, so price is 0
        pdfFile: bookForm.pdfFile,
        coverImage: bookForm.coverImage || null,
      };

      await adminAPI.createBook(bookData);
      setMessage('Book added successfully!');
      
      // Reset form
      setBookForm({
        title: '',
        author: '',
        description: '',
        category: '',
        pdfFile: null,
        coverImage: null,
      });
      
      // Reset file inputs
      document.getElementById('pdfFile').value = '';
      document.getElementById('coverImage').value = '';
      
      // Refresh books list if on books tab
      if (activeTab === 'books') {
        fetchData();
      }
      
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to add book');
      console.error('Error adding book:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditBook = (book) => {
    setEditingBook(book);
    setEditForm({
      title: book.title,
      author: book.author,
      description: book.description,
      category: book.category || '',
      isActive: book.isActive,
      pdfFile: null,
      coverImage: null,
    });
  };

  const handleEditFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleEditFileChange = (e) => {
    const { name } = e.target;
    const file = e.target.files[0];
    setEditForm((prev) => ({
      ...prev,
      [name]: file,
    }));
  };

  const handleSubmitEdit = async (e) => {
    e.preventDefault();
    setEditing(true);
    setMessage('');

    try {
      const bookData = {
        title: editForm.title,
        author: editForm.author,
        description: editForm.description,
        category: editForm.category || '',
        price: '0',
        isActive: String(editForm.isActive), // Convert to string for backend
      };

      // Only include files if they were actually changed
      if (editForm.pdfFile) {
        bookData.pdfFile = editForm.pdfFile;
      }
      if (editForm.coverImage) {
        bookData.coverImage = editForm.coverImage;
      }

      await adminAPI.updateBook(editingBook._id, bookData);
      setMessage('Book updated successfully!');
      setEditingBook(null);
      fetchData();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to update book');
      console.error('Error updating book:', error);
    } finally {
      setEditing(false);
    }
  };

  const handleDeleteBook = async (bookId) => {
    if (!window.confirm('Are you sure you want to delete this book? This action cannot be undone.')) {
      return;
    }

    try {
      await adminAPI.deleteBook(bookId);
      setMessage('Book deleted successfully!');
      fetchData();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to delete book');
      console.error('Error deleting book:', error);
    }
  };

  const cancelEdit = () => {
    setEditingBook(null);
    setEditForm({
      title: '',
      author: '',
      description: '',
      category: '',
      isActive: true,
      pdfFile: null,
      coverImage: null,
    });
  };

  if (!isAdmin) {
    return (
      <div className="unauthorized">
        <h2>Access Denied</h2>
        <p>You need admin privileges to access this page.</p>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <h1>Admin Panel</h1>
      {message && <div className="admin-message">{message}</div>}

      <div className="admin-tabs">
        <button
          className={activeTab === 'users' ? 'active' : ''}
          onClick={() => setActiveTab('users')}
        >
          Users
        </button>
        <button
          className={activeTab === 'payments' ? 'active' : ''}
          onClick={() => setActiveTab('payments')}
        >
          Payments
        </button>
        <button
          className={activeTab === 'books' ? 'active' : ''}
          onClick={() => setActiveTab('books')}
        >
          Books
        </button>
        <button
          className={activeTab === 'add-book' ? 'active' : ''}
          onClick={() => setActiveTab('add-book')}
        >
          Add Book
        </button>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading...</p>
        </div>
      ) : (
        <>
          {activeTab === 'users' && (
            <div className="admin-table-container">
              <h2>All Users</h2>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>Payment Status</th>
                    <th>Role</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user._id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <span className={`status-badge ${user.isActive ? 'active' : 'inactive'}`}>
                          {user.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td>
                        <span className={`payment-badge ${user.paymentStatus}`}>
                          {user.paymentStatus}
                        </span>
                      </td>
                      <td>{user.role}</td>
                      <td>
                        {!user.isActive && (
                          <button
                            onClick={() => handleActivateUser(user._id)}
                            className="activate-button"
                          >
                            Activate
                          </button>
                        )}
                        {user.isActive && (
                          <button
                            onClick={() => handleDeactivateUser(user._id)}
                            className="deactivate-button"
                          >
                            Deactivate
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'payments' && (
            <div className="admin-table-container">
              <h2>All Payments</h2>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Amount</th>
                    <th>Transaction ID</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map((payment) => (
                    <tr key={payment._id}>
                      <td>
                        {payment.user?.name} ({payment.user?.email})
                      </td>
                      <td>${payment.amount}</td>
                      <td>{payment.transactionId}</td>
                      <td>
                        <span className={`payment-badge ${payment.status}`}>
                          {payment.status}
                        </span>
                      </td>
                      <td>{new Date(payment.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'books' && (
            <div className="admin-books">
              <h2>All Books</h2>
              <div className="books-list">
                {books.map((book) => (
                  <div key={book._id} className="admin-book-card">
                    <h3>{book.title}</h3>
                    <p>by {book.author}</p>
                    <p className="book-status">
                      Status: {book.isActive ? 'Active' : 'Inactive'}
                    </p>
                    <div className="book-actions">
                      <button
                        onClick={() => handleEditBook(book)}
                        className="edit-book-button"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteBook(book._id)}
                        className="delete-book-button"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'add-book' && (
            <div className="admin-add-book">
              <h2>Add New Book</h2>
              <form onSubmit={handleSubmitBook} className="book-form">
                <div className="form-group">
                  <label htmlFor="title">Title *</label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={bookForm.title}
                    onChange={handleBookFormChange}
                    required
                    placeholder="Enter book title"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="author">Author *</label>
                  <input
                    type="text"
                    id="author"
                    name="author"
                    value={bookForm.author}
                    onChange={handleBookFormChange}
                    required
                    placeholder="Enter author name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="description">Description *</label>
                  <textarea
                    id="description"
                    name="description"
                    value={bookForm.description}
                    onChange={handleBookFormChange}
                    required
                    rows="5"
                    placeholder="Enter book description"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="category">Category</label>
                  <input
                    type="text"
                    id="category"
                    name="category"
                    value={bookForm.category}
                    onChange={handleBookFormChange}
                    placeholder="Enter category (optional)"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="pdfFile">PDF File *</label>
                  <input
                    type="file"
                    id="pdfFile"
                    name="pdfFile"
                    onChange={handleFileChange}
                    accept=".pdf,application/pdf"
                    required
                  />
                  <small>Maximum file size: 50MB</small>
                </div>

                <div className="form-group">
                  <label htmlFor="coverImage">Cover Image</label>
                  <input
                    type="file"
                    id="coverImage"
                    name="coverImage"
                    onChange={handleFileChange}
                    accept="image/*"
                  />
                  <small>Maximum file size: 5MB (optional)</small>
                </div>

                <button 
                  type="submit" 
                  className="submit-book-button"
                  disabled={submitting}
                >
                  {submitting ? 'Adding Book...' : 'Add Book'}
                </button>
              </form>
            </div>
          )}

          {/* Edit Book Modal */}
          {editingBook && (
            <div className="modal-overlay" onClick={cancelEdit}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                  <h2>Edit Book</h2>
                  <button className="modal-close" onClick={cancelEdit}>×</button>
                </div>
                <form onSubmit={handleSubmitEdit} className="book-form">
                  <div className="form-group">
                    <label htmlFor="edit-title">Title *</label>
                    <input
                      type="text"
                      id="edit-title"
                      name="title"
                      value={editForm.title}
                      onChange={handleEditFormChange}
                      required
                      placeholder="Enter book title"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="edit-author">Author *</label>
                    <input
                      type="text"
                      id="edit-author"
                      name="author"
                      value={editForm.author}
                      onChange={handleEditFormChange}
                      required
                      placeholder="Enter author name"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="edit-description">Description *</label>
                    <textarea
                      id="edit-description"
                      name="description"
                      value={editForm.description}
                      onChange={handleEditFormChange}
                      required
                      rows="5"
                      placeholder="Enter book description"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="edit-category">Category</label>
                    <input
                      type="text"
                      id="edit-category"
                      name="category"
                      value={editForm.category}
                      onChange={handleEditFormChange}
                      placeholder="Enter category (optional)"
                    />
                  </div>

                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="isActive"
                        checked={editForm.isActive}
                        onChange={handleEditFormChange}
                      />
                      <span>Active (visible to users)</span>
                    </label>
                  </div>

                  <div className="form-group">
                    <label htmlFor="edit-pdfFile">PDF File</label>
                    <input
                      type="file"
                      id="edit-pdfFile"
                      name="pdfFile"
                      onChange={handleEditFileChange}
                      accept=".pdf,application/pdf"
                    />
                    <small>Leave empty to keep current file. Current: {editingBook.pdfFile}</small>
                  </div>

                  <div className="form-group">
                    <label htmlFor="edit-coverImage">Cover Image</label>
                    <input
                      type="file"
                      id="edit-coverImage"
                      name="coverImage"
                      onChange={handleEditFileChange}
                      accept="image/*"
                    />
                    <small>Leave empty to keep current image. {editingBook.coverImage ? `Current: ${editingBook.coverImage}` : 'No cover image'}</small>
                  </div>

                  <div className="modal-actions">
                    <button
                      type="button"
                      onClick={cancelEdit}
                      className="cancel-button"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="submit-book-button"
                      disabled={editing}
                    >
                      {editing ? 'Updating...' : 'Update Book'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AdminPanel;

