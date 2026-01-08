
const express = require('express');
const Book = require('../models/Book');

const router = express.Router();
router.post('/seed', async (req, res, next) => {
  try {
    const existingBooks = await Book.countDocuments();
    if (existingBooks > 0) {
      return res.status(400).json({
        success: false,
        message: 'Database already contains books. Clear collection first.',
      });
    }

    const sampleBooks = [
      {
        title: 'Clean Code',
        author: 'Robert C. Martin',
        category: 'Programming',
        publishedYear: 2008,
        availableCopies: 5,
      },
      {
        title: 'Introduction to Algorithms',
        author: 'Thomas H. Cormen',
        category: 'Programming',
        publishedYear: 2009,
        availableCopies: 3,
      },
      {
        title: 'The Pragmatic Programmer',
        author: 'Andrew Hunt',
        category: 'Programming',
        publishedYear: 1999,
        availableCopies: 4,
      },
      {
        title: 'To Kill a Mockingbird',
        author: 'Harper Lee',
        category: 'Fiction',
        publishedYear: 1960,
        availableCopies: 2,
      },
      {
        title: '1984',
        author: 'George Orwell',
        category: 'Fiction',
        publishedYear: 1949,
        availableCopies: 6,
      },
      {
        title: 'Deep Work',
        author: 'Cal Newport',
        category: 'Productivity',
        publishedYear: 2016,
        availableCopies: 2,
      },
      {
        title: 'Atomic Habits',
        author: 'James Clear',
        category: 'Self-help',
        publishedYear: 2018,
        availableCopies: 7,
      },
    ];

    const insertedBooks = await Book.insertMany(sampleBooks);

    res.status(201).json({
      success: true,
      message: '7 books seeded successfully',
      count: insertedBooks.length,
      data: insertedBooks,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/', async (req, res, next) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      count: books.length,
      data: books,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/category/:category', async (req, res, next) => {
  try {
    const { category } = req.params;

    const books = await Book.find({ category });

    if (books.length === 0) {
      return res.status(404).json({
        success: false,
        message: `No books found in category: ${category}`,
      });
    }

    res.json({
      success: true,
      category,
      count: books.length,
      data: books,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/year/after/:year', async (req, res, next) => {
  try {
    const { year } = req.params;
    const yearNum = parseInt(year);

    if (isNaN(yearNum) || yearNum < 1000) {
      return res.status(400).json({
        success: false,
        message: 'Invalid year format. Please provide a valid year (1000+)',
      });
    }

    const books = await Book.find({ publishedYear: { $gt: yearNum } }).sort({
      publishedYear: -1,
    });

    if (books.length === 0) {
      return res.status(404).json({
        success: false,
        message: `No books found after year ${year}`,
      });
    }

    res.json({
      success: true,
      year: yearNum,
      count: books.length,
      data: books,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      const error = new Error(`Book not found with ID: ${req.params.id}`);
      error.statusCode = 404;
      return next(error);
    }

    res.json({
      success: true,
      data: book,
    });
  } catch (err) {
    if (err.kind === 'ObjectId') {
      err.statusCode = 400;
      err.message = 'Invalid book ID format';
    }
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { title, author, category, publishedYear, availableCopies } = req.body;

    if (!title || !author || !category || !publishedYear) {
      const error = new Error('Missing required fields');
      error.statusCode = 400;
      return next(error);
    }

    const book = await Book.create({
      title,
      author,
      category,
      publishedYear,
      availableCopies: availableCopies || 0,
    });

    res.status(201).json({
      success: true,
      message: 'Book created successfully',
      data: book,
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      err.statusCode = 400;
      err.message = Object.values(err.errors)
        .map((e) => e.message)
        .join(', ');
    }
    next(err);
  }
});


router.patch('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { availableCopies, category } = req.body;

    const book = await Book.findById(id);
    if (!book) {
      const error = new Error(`Book not found with ID: ${id}`);
      error.statusCode = 404;
      return next(error);
    }

    const allowedFields = ['availableCopies', 'category'];
    const providedFields = Object.keys(req.body);
    const isValidOperation = providedFields.every((field) =>
      allowedFields.includes(field),
    );

    if (!isValidOperation) {
      const error = new Error(
        `Invalid update fields. Allowed: ${allowedFields.join(', ')}`,
      );
      error.statusCode = 400;
      return next(error);
    }

    if (availableCopies !== undefined) {
      const newCopies = book.availableCopies + Number(availableCopies);

      if (newCopies < 0) {
        const error = new Error(
          `Cannot reduce copies below 0. Current: ${book.availableCopies}, Request: ${availableCopies}`,
        );
        error.statusCode = 400;
        return next(error);
      }

      book.availableCopies = newCopies;
    }

    if (category !== undefined) {
      book.category = category;
    }

    await book.save();

    res.json({
      success: true,
      message: 'Book updated successfully',
      data: book,
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      err.statusCode = 400;
      err.message = Object.values(err.errors)
        .map((e) => e.message)
        .join(', ');
    } else if (err.kind === 'ObjectId') {
      err.statusCode = 400;
      err.message = 'Invalid book ID format';
    }
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      const error = new Error(`Book not found with ID: ${req.params.id}`);
      error.statusCode = 404;
      return next(error);
    }

    if (book.availableCopies !== 0) {
      const error = new Error(
        `Cannot delete book with available copies. Current copies: ${book.availableCopies}. Reduce to 0 first.`,
      );
      error.statusCode = 400;
      return next(error);
    }

    await Book.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Book deleted successfully',
      data: { id: req.params.id, title: book.title },
    });
  } catch (err) {
    if (err.kind === 'ObjectId') {
      err.statusCode = 400;
      err.message = 'Invalid book ID format';
    }
    next(err);
  }
});

module.exports = router;