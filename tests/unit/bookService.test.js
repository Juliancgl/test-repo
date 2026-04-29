const {
  createBook,
  getBooks,
  setBookRating,
  updateBookStatus
} = require('../../src/services/bookService');

// Mock the repository functions
jest.mock('../../src/data/bookRepository', () => ({
  getAllBooks: jest.fn(),
  getBookById: jest.fn(),
  addBook: jest.fn(),
  findDuplicate: jest.fn(),
  updateRating: jest.fn(),
  updateStatus: jest.fn()
}));

// Mock uuid
jest.mock('uuid', () => ({
  v4: jest.fn(() => 'mocked-uuid-1234')
}));

const repository = require('../../src/data/bookRepository');

describe('Book Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('createBook', () => {
    test('validates input and creates book', () => {
      const bookData = {
        title: 'Clean Code',
        author: 'Robert Martin'
      };
      repository.findDuplicate.mockReturnValue(null);
      repository.addBook.mockReturnValue({
        id: 'mocked-uuid-1234',
        ...bookData,
        status: 'unread',
        rating: null,
        date_added: expect.any(String),
        date_completed: null
      });

      const result = createBook(bookData);

      expect(result.error).toBeNull();
      expect(result.book).toBeDefined();
      expect(result.book.title).toBe('Clean Code');
      expect(result.book.status).toBe('unread');
      expect(repository.findDuplicate).toHaveBeenCalledWith('Clean Code', 'Robert Martin');
    });

    test('returns duplicate if found', () => {
      const bookData = {
        title: 'Test Book',
        author: 'Test Author'
      };
      const duplicateBook = {
        id: 'existing-id',
        title: 'Test Book',
        author: 'Test Author',
        status: 'completed',
        rating: 4
      };
      repository.findDuplicate.mockReturnValue(duplicateBook);

      const result = createBook(bookData);

      expect(result.duplicate).toEqual(duplicateBook);
      expect(result.error).toBeNull();
    });

    test('returns validation errors for invalid input', () => {
      const bookData = {
        title: '',
        author: ''
      };

      const result = createBook(bookData);

      expect(result.error).toBeDefined();
      expect(result.error.length).toBeGreaterThan(0);
    });

    test('rejects title with invalid characters', () => {
      const bookData = {
        title: 'Book 📚 Title',
        author: 'Valid Author'
      };

      const result = createBook(bookData);

      expect(result.error).toBeDefined();
      expect(result.error[0].message).toContain('basic punctuation');
    });
  });

  describe('getBooks', () => {
    test('retrieves all books without status filter', () => {
      const mockBooks = [
        { id: '1', title: 'Book 1', status: 'unread' },
        { id: '2', title: 'Book 2', status: 'completed' }
      ];
      repository.getAllBooks.mockReturnValue(mockBooks);

      const result = getBooks();

      expect(result.books).toEqual(mockBooks);
      expect(result.total).toBe(2);
      expect(repository.getAllBooks).toHaveBeenCalledWith(null);
    });

    test('filters books by status', () => {
      const mockBooks = [
        { id: '1', title: 'Book 1', status: 'completed' }
      ];
      repository.getAllBooks.mockReturnValue(mockBooks);

      const result = getBooks('completed');

      expect(result.books).toEqual(mockBooks);
      expect(repository.getAllBooks).toHaveBeenCalledWith('completed');
    });

    test('rejects invalid status', () => {
      const result = getBooks('invalid');

      expect(result.error).toBeDefined();
      expect(result.error).toContain('Invalid status');
    });
  });

  describe('setBookRating', () => {
    test('sets rating for completed book', () => {
      const completedBook = {
        id: 'book-1',
        title: 'Test',
        status: 'completed',
        rating: null
      };
      repository.getBookById.mockReturnValue(completedBook);
      repository.updateRating.mockReturnValue({ ...completedBook, rating: 5 });

      const result = setBookRating('book-1', 5);

      expect(result.error).toBeNull();
      expect(result.book.rating).toBe(5);
    });

    test('rejects rating for non-completed book', () => {
      const unreadBook = {
        id: 'book-1',
        title: 'Test',
        status: 'unread'
      };
      repository.getBookById.mockReturnValue(unreadBook);

      const result = setBookRating('book-1', 4);

      expect(result.error).toContain('Ratings can only be assigned to completed books');
    });

    test('rejects invalid rating values', () => {
      const result1 = setBookRating('book-1', 6);
      const result2 = setBookRating('book-1', 0);
      const result3 = setBookRating('book-1', 3.5);

      expect(result1.error).toBeDefined();
      expect(result2.error).toBeDefined();
      expect(result3.error).toBeDefined();
    });

    test('returns error if book not found', () => {
      repository.getBookById.mockReturnValue(null);

      const result = setBookRating('non-existent', 5);

      expect(result.error).toContain('Book not found');
    });
  });

  describe('updateBookStatus', () => {
    test('updates book status', () => {
      const book = { id: 'book-1', title: 'Test', status: 'unread' };
      repository.getBookById.mockReturnValue(book);
      repository.updateStatus.mockReturnValue({ ...book, status: 'reading' });

      const result = updateBookStatus('book-1', 'reading');

      expect(result.error).toBeNull();
      expect(result.book.status).toBe('reading');
    });

    test('rejects invalid status', () => {
      const result = updateBookStatus('book-1', 'invalid');

      expect(result.error).toBeDefined();
      expect(result.error).toContain('Invalid status');
    });

    test('returns error if book not found', () => {
      repository.getBookById.mockReturnValue(null);

      const result = updateBookStatus('non-existent', 'reading');

      expect(result.error).toContain('Book not found');
    });
  });
});
