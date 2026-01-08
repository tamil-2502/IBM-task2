const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
    },
    author: {
      type: String,
      required: [true, 'Author is required'],
      trim: true,
      minlength: [3, 'Author name must be at least 3 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
      enum: [
        'Programming',
        'Fiction',
        'Non-Fiction',
        'Self-help',
        'Productivity',
        'Technology',
        'History',
        'Science',
      ],
    },
    publishedYear: {
      type: Number,
      required: [true, 'Published year is required'],
      min: [1000, 'Year must be at least 1000'],
      max: [new Date().getFullYear(), 'Year cannot be in future'],
    },
    availableCopies: {
      type: Number,
      required: [true, 'Available copies is required'],
      min: [0, 'Copies cannot be negative'],
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

bookSchema.index({ category: 1 });
bookSchema.index({ publishedYear: 1 });

const Book = mongoose.model('Book', bookSchema);

module.exports = Book;