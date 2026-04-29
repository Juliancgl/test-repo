const { initializeDatabase } = require('../utils/dbConnection');

// Singleton database instance
let db = null;

/**
 * Public API: getDatabase returns the SQLite database instance
 * Initializes on first call and reuses on subsequent calls
 */
function getDatabase() {
  if (!db) {
    db = initializeDatabase();
  }
  return db;
}

/**
 * Public API: getAllBooks retrieves all books, optionally filtered by status
 * @param {string} status - optional status filter (unread|reading|completed)
 * @returns {array} list of books matching criteria
 */
function getAllBooks(status = null) {
  const database = getDatabase();
  let query = 'SELECT id, title, author, status, rating, date_added, date_completed FROM books';
  const params = [];

  if (status) {
    query += ' WHERE status = ?';
    params.push(status);
  }

  query += ' ORDER BY date_added DESC';
  const stmt = database.prepare(query);
  return stmt.all(...params);
}

/**
 * Public API: getBookById retrieves a single book by ID
 * @param {string} id - book UUID
 * @returns {object|null} book object or null if not found
 */
function getBookById(id) {
  const database = getDatabase();
  const query = 'SELECT id, title, author, status, rating, date_added, date_completed FROM books WHERE id = ?';
  const stmt = database.prepare(query);
  return stmt.get(id);
}

/**
 * Public API: addBook inserts a new book into the database
 * Uses parameterized query to prevent SQL injection
 * @param {object} bookData - { id, title, author, status, rating, date_added, date_completed }
 * @returns {object} the inserted book
 */
function addBook(bookData) {
  const database = getDatabase();
  const query = `
    INSERT INTO books (id, title, author, status, rating, date_added, date_completed)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
  const stmt = database.prepare(query);
  stmt.run(
    bookData.id,
    bookData.title,
    bookData.author,
    bookData.status || 'unread',
    bookData.rating || null,
    bookData.date_added,
    bookData.date_completed || null
  );
  return getBookById(bookData.id);
}

/**
 * Public API: findDuplicate searches for a book with same title and author (case-insensitive)
 * @param {string} title - book title
 * @param {string} author - book author
 * @returns {object|null} duplicate book or null if not found
 */
function findDuplicate(title, author) {
  const database = getDatabase();
  const query = `
    SELECT id, title, author, status, rating, date_added, date_completed 
    FROM books 
    WHERE LOWER(title) = LOWER(?) AND LOWER(author) = LOWER(?)
    LIMIT 1
  `;
  const stmt = database.prepare(query);
  const row = stmt.get(title, author);
  return row === undefined ? null : row;
}

/**
 * Public API: updateRating updates the rating of a book
 * @param {string} id - book UUID
 * @param {number} rating - new rating (1-5)
 * @returns {object} updated book
 */
function updateRating(id, rating) {
  const database = getDatabase();
  const query = 'UPDATE books SET rating = ? WHERE id = ?';
  const stmt = database.prepare(query);
  stmt.run(rating, id);
  return getBookById(id);
}

/**
 * Public API: updateStatus updates the status of a book and sets date_completed if needed
 * @param {string} id - book UUID
 * @param {string} status - new status
 * @returns {object} updated book
 */
function updateStatus(id, status) {
  const database = getDatabase();
  let query = 'UPDATE books SET status = ?';
  const params = [status];

  if (status === 'completed') {
    query += ', date_completed = ?';
    params.push(new Date().toISOString());
  }

  query += ' WHERE id = ?';
  params.push(id);

  const stmt = database.prepare(query);
  stmt.run(...params);
  return getBookById(id);
}

module.exports = {
  getDatabase,
  getAllBooks,
  getBookById,
  addBook,
  findDuplicate,
  updateRating,
  updateStatus
};
