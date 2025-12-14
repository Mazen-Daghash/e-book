const mongoose = require('mongoose');
const Book = require('../models/Book');
require('dotenv').config();

(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ebook-platform', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    const books = await Book.find({});
    console.log('\n📚 Current Book PDF File References:\n');
    books.forEach(book => {
      console.log(`  ${book.title}: ${book.pdfFile}`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
})();

