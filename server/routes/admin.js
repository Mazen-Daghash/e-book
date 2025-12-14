const express = require('express');
const User = require('../models/User');
const Book = require('../models/Book');
const Payment = require('../models/Payment');
const { protect, admin } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  },
});

const uploadPDF = multer({
  storage: storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed'), false);
    }
  },
});

const uploadImage = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  },
});

// Combined upload for both PDF and image
const uploadFiles = multer({
  storage: storage,
  limits: { 
    fileSize: 50 * 1024 * 1024, // 50MB limit for PDFs
  },
  fileFilter: (req, file, cb) => {
    if (file.fieldname === 'pdfFile' && file.mimetype === 'application/pdf') {
      cb(null, true);
    } else if (file.fieldname === 'coverImage' && file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else if (file.fieldname === 'pdfFile') {
      cb(new Error('Only PDF files are allowed for PDF field'), false);
    } else if (file.fieldname === 'coverImage') {
      cb(new Error('Only image files are allowed for cover image'), false);
    } else {
      cb(new Error('Invalid file type'), false);
    }
  },
});

// All admin routes require authentication and admin role
router.use(protect);
router.use(admin);

// @route   GET /api/admin/users
// @desc    Get all users
// @access  Private/Admin
router.get('/users', async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/admin/users/:id/activate
// @desc    Activate user account
// @access  Private/Admin
router.put('/users/:id/activate', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Get all active books to grant access
    const allBooks = await Book.find({ isActive: true });
    const bookIds = allBooks.map(book => book._id);

    user.isActive = true;
    user.purchasedBooks = bookIds; // Grant access to all books
    await user.save();

    res.json({ message: 'User activated successfully', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/admin/users/:id/deactivate
// @desc    Deactivate user account
// @access  Private/Admin
router.put('/users/:id/deactivate', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.isActive = false;
    await user.save();

    res.json({ message: 'User deactivated successfully', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/admin/payments
// @desc    Get all payments
// @access  Private/Admin
router.get('/payments', async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/admin/books
// @desc    Get all books (admin view)
// @access  Private/Admin
router.get('/books', async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/admin/books
// @desc    Create a new book
// @access  Private/Admin
router.post('/books', uploadFiles.fields([
  { name: 'pdfFile', maxCount: 1 },
  { name: 'coverImage', maxCount: 1 }
]), async (req, res) => {
  try {
    const { title, author, description, price, category } = req.body;

    if (!req.files || !req.files.pdfFile || req.files.pdfFile.length === 0) {
      return res.status(400).json({ message: 'PDF file is required' });
    }

    const bookData = {
      title,
      author,
      description,
      price: parseFloat(price) || 0,
      category: category || null,
      pdfFile: req.files.pdfFile[0].filename,
    };

    // Add cover image if provided
    if (req.files.coverImage && req.files.coverImage.length > 0) {
      bookData.coverImage = req.files.coverImage[0].filename;
    }

    const book = await Book.create(bookData);

    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/admin/books/:id
// @desc    Update a book
// @access  Private/Admin
router.put('/books/:id', uploadFiles.fields([
  { name: 'pdfFile', maxCount: 1 },
  { name: 'coverImage', maxCount: 1 }
]), async (req, res) => {
  try {
    const { title, author, description, price, category, isActive } = req.body;
    const updateData = {
      title,
      author,
      description,
      price: parseFloat(price) || 0,
      category: category || null,
      isActive: isActive === 'true' || isActive === true,
    };

    // Handle PDF file update
    if (req.files && req.files.pdfFile && req.files.pdfFile.length > 0) {
      // Delete old file if exists
      const oldBook = await Book.findById(req.params.id);
      if (oldBook && oldBook.pdfFile) {
        const oldFilePath = path.join(__dirname, '../uploads', oldBook.pdfFile);
        if (fs.existsSync(oldFilePath)) {
          fs.unlinkSync(oldFilePath);
        }
      }
      updateData.pdfFile = req.files.pdfFile[0].filename;
    }

    // Handle cover image update
    if (req.files && req.files.coverImage && req.files.coverImage.length > 0) {
      // Delete old cover image if exists
      const oldBook = await Book.findById(req.params.id);
      if (oldBook && oldBook.coverImage) {
        const oldImagePath = path.join(__dirname, '../uploads', oldBook.coverImage);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      updateData.coverImage = req.files.coverImage[0].filename;
    }

    const book = await Book.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/admin/books/:id
// @desc    Delete a book
// @access  Private/Admin
router.delete('/books/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    // Delete PDF file
    if (book.pdfFile) {
      const filePath = path.join(__dirname, '../uploads', book.pdfFile);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    // Delete cover image if exists
    if (book.coverImage) {
      const imagePath = path.join(__dirname, '../uploads', book.coverImage);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: 'Book deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

