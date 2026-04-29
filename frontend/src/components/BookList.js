import React from 'react';

/**
 * Public API: BookList component for displaying books
 * Renders a list of books with filtering and rating options
 */
function BookList({ books, statusFilter, onStatusFilterChange, onRateBook, isLoading }) {
  const handleFilterChange = (e) => {
    onStatusFilterChange(e.target.value);
  };

  const handleRateClick = (bookId) => {
    const rating = prompt('Enter rating (1-5):', '5');
    if (rating !== null) {
      onRateBook(bookId, parseInt(rating, 10));
    }
  };

  return (
    <div className="book-list">
      <h2>My Books</h2>
      
      <div className="filter-section">
        <label htmlFor="status-filter">Filter by status:</label>
        <select
          id="status-filter"
          value={statusFilter}
          onChange={handleFilterChange}
          disabled={isLoading}
        >
          <option value="">All</option>
          <option value="unread">Unread</option>
          <option value="reading">Reading</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {books.length === 0 ? (
        <p className="no-books">No books found. Add one to get started!</p>
      ) : (
        <div className="books-grid">
          {books.map(book => (
            <div key={book.id} className="book-card">
              <h3>{book.title}</h3>
              <p className="author">by {book.author}</p>
              <p className={`status status-${book.status}`}>{book.status}</p>
              
              {book.status === 'completed' && (
                <div className="rating-section">
                  <span className="rating">Rating: {book.rating ? `${book.rating}/5` : 'Not rated'}</span>
                  <button
                    onClick={() => handleRateClick(book.id)}
                    className="rate-button"
                    disabled={isLoading}
                  >
                    {book.rating ? 'Update Rating' : 'Rate'}
                  </button>
                </div>
              )}
              
              {book.date_completed && (
                <p className="date-completed">
                  Completed: {new Date(book.date_completed).toLocaleDateString()}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BookList;
