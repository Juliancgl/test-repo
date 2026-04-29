const {
  getAllBooks,
  getBookById,
  addBook,
  findDuplicate,
  updateRating,
  updateStatus
} = require('../../src/data/bookRepository');
const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');

describe('Book Repository', () => {
  let db;
  const testDbPath = path.join(__dirname, '../../database/test_repo.db');

  beforeAll(() => {
    // Create test database
    if (fs.existsSync(testDbPath)) {
      fs.unlinkSync(testDbPath);
    }
    db = new Database(testDbPath);
    
    // Create schema
    const schema = fs.readFileSync(
      path.join(__dirname, '../../database/schema.sql'),
      'utf8'
    );
    db.exec(schema);
  });

  afterAll(() => {
    db.close();
    if (fs.existsSync(testDbPath)) {
      fs.unlinkSync(testDbPath);
    }
  });

  describe('addBook', () => {
    test('adds a new book with parameterized query', () => {
      const bookData = {
        id: '550e8400-e29b-41d4-a716-446655440000',
        title: 'Clean Code',
        author: 'Robert Martin',
        status: 'unread',
        date_added: new Date().toISOString()
      };
      const result = addBook(bookData);
      expect(result).toBeDefined();
      expect(result.title).toBe('Clean Code');
      expect(result.status).toBe('unread');
    });

    test('prevents SQL injection with parameterized queries', () => {
      const maliciousData = {
        id: '550e8400-e29b-41d4-a716-446655440001',
        title: "Test'; DROP TABLE books; --",
        author: 'Test Author',
        status: 'unread',
        date_added: new Date().toISOString()
      };
      expect(() => addBook(maliciousData)).not.toThrow();
      // Verify table still exists
      const books = getAllBooks();
      expect(Array.isArray(books)).toBe(true);
    });
  });

  describe('findDuplicate', () => {
    beforeAll(() => {
      addBook({
        id: '550e8400-e29b-41d4-a716-446655440002',
        title: 'The Pragmatic Programmer',
        author: 'David Thomas',
        status: 'unread',
        date_added: new Date().toISOString()
      });
    });

    test('finds duplicate with case-insensitive match', () => {
      const duplicate = findDuplicate('the pragmatic programmer', 'david thomas');
      expect(duplicate).toBeDefined();
      expect(duplicate.title).toBe('The Pragmatic Programmer');
    });

    test('returns null for non-duplicate', () => {
      const duplicate = findDuplicate('NonExistent Book', 'Unknown Author');
      expect(duplicate).toBeNull();
    });
  });

  describe('getAllBooks', () => {
    beforeAll(() => {
      addBook({
        id: '550e8400-e29b-41d4-a716-446655440003',
        title: 'Reading Book',
        author: 'Author A',
        status: 'reading',
        date_added: new Date().toISOString()
      });
      addBook({
        id: '550e8400-e29b-41d4-a716-446655440004',
        title: 'Completed Book',
        author: 'Author B',
        status: 'completed',
        rating: 5,
        date_added: new Date().toISOString(),
        date_completed: new Date().toISOString()
      });
    });

    test('retrieves all books without filter', () => {
      const books = getAllBooks();
      expect(books.length).toBeGreaterThan(0);
    });

    test('filters books by status', () => {
      const readingBooks = getAllBooks('reading');
      expect(readingBooks.every(b => b.status === 'reading')).toBe(true);
    });
  });

  describe('updateRating', () => {
    test('updates rating for completed book', () => {
      const bookData = {
        id: '550e8400-e29b-41d4-a716-446655440005',
        title: 'Rateable Book',
        author: 'Author C',
        status: 'completed',
        date_added: new Date().toISOString(),
        date_completed: new Date().toISOString()
      };
      addBook(bookData);
      const updated = updateRating('550e8400-e29b-41d4-a716-446655440005', 4);
      expect(updated.rating).toBe(4);
    });
  });

  describe('updateStatus', () => {
    test('updates status and sets date_completed when completed', () => {
      const bookData = {
        id: '550e8400-e29b-41d4-a716-446655440006',
        title: 'Status Test Book',
        author: 'Author D',
        status: 'reading',
        date_added: new Date().toISOString()
      };
      addBook(bookData);
      const updated = updateStatus('550e8400-e29b-41d4-a716-446655440006', 'completed');
      expect(updated.status).toBe('completed');
      expect(updated.date_completed).toBeDefined();
    });
  });
});
