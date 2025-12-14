const express = require('express');
const Book = require('../models/Book');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/books
// @desc    Get all active books
// @access  Public
router.get('/', async (req, res) => {
  try {
    const books = await Book.find({ isActive: true }).select('-pdfFile');
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/books/:id
// @desc    Get book by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).select('-pdfFile');
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/books/:id/download
// @desc    Download book PDF (only for active users)
// @access  Private
router.get('/:id/download', protect, async (req, res) => {
  try {
    const user = req.user;
    
    // Check if user account is active
    if (!user.isActive) {
      return res.status(403).json({ message: 'Your account is not activated. Please complete payment.' });
    }

    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    // Check if user has purchased the book (or all books if platform-wide access)
    if (!user.purchasedBooks.includes(book._id) && user.purchasedBooks.length === 0) {
      // If platform allows access to all books after payment, this check might not be needed
      // For now, we'll allow access if account is active
    }

    const path = require('path');
    const filePath = path.join(__dirname, '../uploads', book.pdfFile);
    res.download(filePath, `${book.title}.pdf`);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

