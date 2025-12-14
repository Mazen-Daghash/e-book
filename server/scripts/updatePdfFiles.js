const mongoose = require('mongoose');
const Book = require('../models/Book');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const updatePdfFiles = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ebook-platform', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Paths
    const publicPath = path.join(__dirname, '../../client/public');
    const uploadsPath = path.join(__dirname, '../uploads');

    // Ensure uploads directory exists
    if (!fs.existsSync(uploadsPath)) {
      fs.mkdirSync(uploadsPath, { recursive: true });
      console.log('Created uploads directory');
    }

    // Copy PDF files from public to uploads
    const pdfFiles = [
      { source: 'horizon1.pdf', target: 'horizon1.pdf', bookTitle: 'Horizon' },
      { source: 'obesity1.pdf', target: 'obesity1.pdf', bookTitle: 'Obesity' },
    ];

    for (const pdf of pdfFiles) {
      const sourcePath = path.join(publicPath, pdf.source);
      const targetPath = path.join(uploadsPath, pdf.target);

      if (fs.existsSync(sourcePath)) {
        // Copy file
        fs.copyFileSync(sourcePath, targetPath);
        console.log(`✓ Copied ${pdf.source} to uploads/${pdf.target}`);

        // Update book record
        const book = await Book.findOne({ title: pdf.bookTitle });
        if (book) {
          book.pdfFile = pdf.target;
          await book.save();
          console.log(`✓ Updated ${pdf.bookTitle} PDF file reference`);
        } else {
          console.log(`⚠ Book "${pdf.bookTitle}" not found in database`);
        }
      } else {
        console.log(`⚠ Source file ${pdf.source} not found in public folder`);
      }
    }

    console.log('\nPDF files updated successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error updating PDF files:', error);
    process.exit(1);
  }
};

updatePdfFiles();

