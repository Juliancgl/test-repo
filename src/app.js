const express = require('express');
const { initializeDatabase } = require('./utils/dbConnection');
const errorHandler = require('./middleware/errorHandler');
const {
  getBooks,
  postBook,
  putBookRating,
  putBookStatus
} = require('./controllers/booksController');

const app = express();

// Public API: initialize Express app with JSON support and database setup.
app.use(express.json());

// Simple CORS middleware allowing the frontend dev server to call the API
app.use((req, res, next) => {
  // Allow the React dev server origin (change to specific origin in production)
  res.header('Access-Control-Allow-Origin', process.env.CORS_ORIGIN || 'http://localhost:3000');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});

initializeDatabase();

// Health check endpoint
app.get('/', (req, res) => {
  res.status(200).json({ message: 'GloberBooks API is running' });
});

// Books API routes
app.get('/api/v1/books', getBooks);
app.post('/api/v1/books', postBook);
app.put('/api/v1/books/:id/rating', putBookRating);
app.put('/api/v1/books/:id/status', putBookStatus);

// 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({
    error: 'Endpoint not found',
    code: 'NOT_FOUND',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

// Default backend port changed to 3001 to avoid colliding with frontend dev server
const PORT = process.env.PORT || 3001;

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Server is running on port ${PORT}`);
  });
}

module.exports = app;
