import React, { useState, useEffect } from 'react';
import BookForm from './components/BookForm';
import BookList from './components/BookList';
import { getBooks, addBook, updateBookRating } from './services/apiClient';

/**
 * Public API: GloberBooks main App component
 * Manages state for books, handles API calls, and renders BookForm and BookList
 */
function App() {
  const [books, setBooks] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Fetch books on component mount and when filter changes
  useEffect(() => {
    fetchBooks(statusFilter);
  }, [statusFilter]);

  const fetchBooks = async (status = '') => {
    setIsLoading(true);
    setErrorMessage('');
    try {
      const data = await getBooks(status || null);
      setBooks(data.books || []);
    } catch (error) {
      setErrorMessage(error.message || 'Failed to fetch books');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddBook = async (formData) => {
    setIsLoading(true);
    setErrorMessage('');
    try {
      await addBook(formData);
      // Refresh books list
      await fetchBooks(statusFilter);
    } catch (error) {
      // Handle duplicate error (409)
      if (error.status === 409 && error.duplicate) {
        setErrorMessage(`This book may already exist: "${error.duplicate.title}" by ${error.duplicate.author}`);
      } else if (error.details) {
        // Handle validation errors
        const messages = error.details.map(d => d.message).join(', ');
        setErrorMessage(messages);
      } else {
        setErrorMessage(error.message || 'Failed to add book');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleRateBook = async (bookId, rating) => {
    setIsLoading(true);
    setErrorMessage('');
    try {
      await updateBookRating(bookId, rating);
      // Refresh books list
      await fetchBooks(statusFilter);
    } catch (error) {
      setErrorMessage(error.message || 'Failed to update rating');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="App">
      <header>
        <h1>GloberBooks</h1>
        <p>Track your reading journey</p>
      </header>
      
      <main>
        {errorMessage && (
          <div className="error-banner">
            <p>{errorMessage}</p>
            <button onClick={() => setErrorMessage('')}>Dismiss</button>
          </div>
        )}
        
        <div className="container">
          <BookForm onSubmit={handleAddBook} isLoading={isLoading} />
          <BookList
            books={books}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            onRateBook={handleRateBook}
            isLoading={isLoading}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
