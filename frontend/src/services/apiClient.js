/**
 * Public API: apiClient provides HTTP methods for communicating with backend
 * All requests include proper error handling and response validation
 */

// Use environment override when provided; default to backend port 3001
const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:3001';

/**
 * Public API: getBooks retrieves all books from the API
 * @param {string} status - optional status filter
 * @returns {Promise} response with books array and total count
 */
async function getBooks(status = null) {
  const url = status ? `${API_BASE}/api/v1/books?status=${status}` : `${API_BASE}/api/v1/books`;
  const response = await fetch(url);
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to fetch books');
  }
  
  return response.json();
}

/**
 * Public API: addBook creates a new book via POST request
 * @param {object} bookData - { title, author, status }
 * @returns {Promise} response with book id or error
 */
async function addBook(bookData) {
  const response = await fetch(`${API_BASE}/api/v1/books`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(bookData)
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    const error = {
      status: response.status,
      ...data
    };
    throw error;
  }
  
  return data;
}

/**
 * Public API: updateBookRating updates a book's rating
 * @param {string} bookId - UUID of the book
 * @param {number} rating - rating value 1-5
 * @returns {Promise} success response
 */
async function updateBookRating(bookId, rating) {
  const response = await fetch(`${API_BASE}/api/v1/books/${bookId}/rating`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ rating })
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error || 'Failed to update rating');
  }
  
  return data;
}

/**
 * Public API: updateBookStatus updates a book's status
 * @param {string} bookId - UUID of the book
 * @param {string} status - new status value
 * @returns {Promise} success response
 */
async function updateBookStatus(bookId, status) {
  const response = await fetch(`${API_BASE}/api/v1/books/${bookId}/status`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ status })
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error || 'Failed to update status');
  }
  
  return data;
}

export {
  getBooks,
  addBook,
  updateBookRating,
  updateBookStatus
};
