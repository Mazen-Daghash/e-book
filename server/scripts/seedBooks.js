const mongoose = require('mongoose');
const Book = require('../models/Book');
require('dotenv').config();

const books = [
  {
    title: 'Horizon',
    author: 'Unknown Author',
    description: 'An inspiring journey beyond the horizon, exploring new perspectives and limitless possibilities. This book takes you on an adventure of discovery and transformation.',
    coverImage: '/horizon.jpg',
    pdfFile: 'horizon.pdf', // You'll need to add the actual PDF file
    price: 0, // Price not used in subscription model, but field is required
    category: 'Inspiration',
    isActive: true,
  },
  {
    title: 'Obesity',
    author: 'Health Expert',
    description: 'A comprehensive guide to understanding obesity, its causes, effects, and solutions. Learn about healthy lifestyle choices, nutrition, and effective strategies for weight management.',
    coverImage: '/obesity.jpg',
    pdfFile: 'obesity.pdf', // You'll need to add the actual PDF file
    price: 0, // Price not used in subscription model, but field is required
    category: 'Health',
    isActive: true,
  },
  {
    title: 'Staying Fit',
    author: 'Fitness Coach',
    description: 'Your complete guide to staying fit and healthy. Discover workout routines, diet plans, and motivation strategies to maintain an active and healthy lifestyle.',
    coverImage: '/stayin fit.jpg', // Browser will auto-encode the space
    pdfFile: 'stayin-fit.pdf', // You'll need to add the actual PDF file
    price: 0, // Price not used in subscription model, but field is required
    category: 'Fitness',
    isActive: true,
  },
];

const seedBooks = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ebook-platform', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing books (optional - comment out if you want to keep existing books)
    // await Book.deleteMany({});
    // console.log('Cleared existing books');

    // Check if books already exist
    for (const bookData of books) {
      const existingBook = await Book.findOne({ title: bookData.title });
      if (existingBook) {
        console.log(`Book "${bookData.title}" already exists. Updating...`);
        await Book.findByIdAndUpdate(existingBook._id, bookData);
        console.log(`Updated: ${bookData.title}`);
      } else {
        const book = await Book.create(bookData);
        console.log(`Created: ${book.title}`);
      }
    }

    console.log('Books seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding books:', error);
    process.exit(1);
  }
};

seedBooks();

