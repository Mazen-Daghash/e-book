const express = require('express');
const User = require('../models/User');
const Book = require('../models/Book');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/users/my-books
// @desc    Get user's purchased books
// @access  Private
router.get('/my-books', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('purchasedBooks');
    
    if (!user.isActive) {
      return res.json({ 
        books: [],
        message: 'Your account is not activated. Please complete payment to access books.',
        isActive: false 
      });
    }

    // If user has access (isActive), show all active books
    const books = await Book.find({ isActive: true }).select('-pdfFile');
    
    res.json({ books, isActive: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

