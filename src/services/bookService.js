const { v4: uuidv4 } = require('uuid');
const { validateBook } = require('../models/bookModel');
const {
  getAllBooks,
  getBookById,
  addBook,
  findDuplicate,
  updateRating,
  updateStatus
} = require('../data/bookRepository');

/**
 * Public API: createBook validates input, checks for duplicates, and creates a new book
 * @param {object} bookData - { title, author, status }
 * @returns {object} { book, duplicate } - book or error message
 */
function createBook(bookData) {
  // Validate input using model
  const { error, value } = validateBook(bookData);
  if (error) {
    return { error: error.details.map(d => ({ message: d.message, field: d.path[0] })) };
  }

  // Check for duplicate
  const duplicate = findDuplicate(value.title, value.author);
  if (duplicate) {
    return { duplicate, error: null };
  }

  // Create book with UUID and timestamp
  const newBook = {
    id: uuidv4(),
    title: value.title,
    author: value.author,
    status: value.status || 'unread',
    rating: value.rating || null,
    date_added: new Date().toISOString(),
    date_completed: value.status === 'completed' ? new Date().toISOString() : null
  };

  const result = addBook(newBook);
  return { book: result, error: null };
}

/**
 * Public API: getBooks retrieves books with optional status filter
 * @param {string} status - optional filter (unread|reading|completed)
 * @returns {object} { books, total }
 */
function getBooks(status = null) {
  // Validate status if provided
  if (status && !['unread', 'reading', 'completed'].includes(status)) {
    return { error: 'Invalid status. Must be unread, reading, or completed.' };
  }

  const books = getAllBooks(status);
  return { books, total: books.length };
}

/**
 * Public API: setBookRating validates and updates rating only for completed books
 * @param {string} id - book UUID
 * @param {number} rating - rating 1-5
 * @returns {object} { book, error }
 */
function setBookRating(id, rating) {
  // Validate rating input
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return { error: 'Rating must be an integer between 1 and 5' };
  }

  // Get book and check status
  const book = getBookById(id);
  if (!book) {
    return { error: 'Book not found' };
  }

  if (book.status !== 'completed') {
    return { error: 'Ratings can only be assigned to completed books' };
  }

  // Update rating
  const updated = updateRating(id, rating);
  return { book: updated, error: null };
}

/**
 * Public API: updateBookStatus validates and updates book status
 * @param {string} id - book UUID
 * @param {string} status - new status (unread|reading|completed)
 * @returns {object} { book, error }
 */
function updateBookStatus(id, status) {
  // Validate status
  if (!['unread', 'reading', 'completed'].includes(status)) {
    return { error: 'Invalid status. Must be unread, reading, or completed.' };
  }

  // Get book
  const book = getBookById(id);
  if (!book) {
    return { error: 'Book not found' };
  }

  // Update status
  const updated = updateStatus(id, status);
  return { book: updated, error: null };
}

module.exports = {
  createBook,
  getBooks,
  setBookRating,
  updateBookStatus
};
