const {
  createBook,
  setBookRating,
  updateBookStatus
} = require('../services/bookService');

/**
 * Public API: getBooks handles GET /api/v1/books
 * Retrieves all books with optional status filter
 */
async function getBooks(req, res) {
  try {
    const { status } = req.query;
    const result = require('../services/bookService').getBooks(status);

    if (result.error) {
      return res.status(400).json({
        error: result.error,
        code: 'INVALID_STATUS',
        timestamp: new Date().toISOString()
      });
    }

    return res.status(200).json({
      books: result.books,
      total: result.total
    });
  } catch (err) {
    return res.status(500).json({
      error: 'Internal server error',
      code: 'INTERNAL_ERROR',
      timestamp: new Date().toISOString()
    });
  }
}

/**
 * Public API: postBook handles POST /api/v1/books
 * Creates a new book with validation and duplicate detection
 */
async function postBook(req, res) {
  try {
    const { title, author, status } = req.body;

    // Validate required fields
    if (!title || !author) {
      return res.status(400).json({
        error: 'Title and author are required',
        code: 'MISSING_FIELDS',
        timestamp: new Date().toISOString()
      });
    }

    const result = createBook({ title, author, status });

    // Check for duplicate
    if (result.duplicate) {
      return res.status(409).json({
        error: 'This book may already exist',
        code: 'DUPLICATE_DETECTED',
        duplicate: result.duplicate,
        timestamp: new Date().toISOString()
      });
    }

    // Check for validation errors
    if (result.error) {
      return res.status(400).json({
        error: 'Validation failed',
        code: 'INVALID_INPUT',
        details: result.error,
        timestamp: new Date().toISOString()
      });
    }

    return res.status(201).json({
      id: result.book.id,
      message: 'Book added successfully'
    });
  } catch (err) {
    return res.status(500).json({
      error: 'Internal server error',
      code: 'INTERNAL_ERROR',
      timestamp: new Date().toISOString()
    });
  }
}

/**
 * Public API: putBookRating handles PUT /api/v1/books/:id/rating
 * Updates the rating for a completed book
 */
async function putBookRating(req, res) {
  try {
    const { id } = req.params;
    const { rating } = req.body;

    // Validate rating provided
    if (rating === undefined || rating === null) {
      return res.status(400).json({
        error: 'Rating is required',
        code: 'MISSING_FIELD',
        timestamp: new Date().toISOString()
      });
    }

    const result = setBookRating(id, rating);

    if (result.error) {
      if (result.error.includes('not found')) {
        return res.status(404).json({
          error: result.error,
          code: 'BOOK_NOT_FOUND',
          timestamp: new Date().toISOString()
        });
      }
      return res.status(400).json({
        error: result.error,
        code: 'INVALID_RATING',
        timestamp: new Date().toISOString()
      });
    }

    return res.status(200).json({
      message: 'Rating updated successfully'
    });
  } catch (err) {
    return res.status(500).json({
      error: 'Internal server error',
      code: 'INTERNAL_ERROR',
      timestamp: new Date().toISOString()
    });
  }
}

/**
 * Public API: putBookStatus handles PUT /api/v1/books/:id/status
 * Updates the status of a book
 */
async function putBookStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Validate status provided
    if (!status) {
      return res.status(400).json({
        error: 'Status is required',
        code: 'MISSING_FIELD',
        timestamp: new Date().toISOString()
      });
    }

    const result = updateBookStatus(id, status);

    if (result.error) {
      if (result.error.includes('not found')) {
        return res.status(404).json({
          error: result.error,
          code: 'BOOK_NOT_FOUND',
          timestamp: new Date().toISOString()
        });
      }
      return res.status(400).json({
        error: result.error,
        code: 'INVALID_STATUS',
        timestamp: new Date().toISOString()
      });
    }

    return res.status(200).json({
      message: 'Status updated successfully'
    });
  } catch (err) {
    return res.status(500).json({
      error: 'Internal server error',
      code: 'INTERNAL_ERROR',
      timestamp: new Date().toISOString()
    });
  }
}

module.exports = {
  getBooks,
  postBook,
  putBookRating,
  putBookStatus
};
