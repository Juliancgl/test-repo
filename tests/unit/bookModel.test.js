const { validateBook } = require('../../src/models/bookModel');

describe('Book Model Validation', () => {
  describe('valid inputs', () => {
    test('accepts valid book with all fields', () => {
      const data = {
        title: 'Clean Code',
        author: 'Robert Martin',
        status: 'completed',
        rating: 5
      };
      const result = validateBook(data);
      expect(result.error).toBeUndefined();
      expect(result.value.title).toBe('Clean Code');
      expect(result.value.status).toBe('completed');
      expect(result.value.rating).toBe(5);
    });

    test('trims whitespace from title and author', () => {
      const data = {
        title: '  The Great Gatsby  ',
        author: '  F. Scott Fitzgerald  '
      };
      const result = validateBook(data);
      expect(result.error).toBeUndefined();
      expect(result.value.title).toBe('The Great Gatsby');
      expect(result.value.author).toBe('F. Scott Fitzgerald');
    });

    test('defaults status to unread', () => {
      const data = {
        title: '1984',
        author: 'George Orwell'
      };
      const result = validateBook(data);
      expect(result.error).toBeUndefined();
      expect(result.value.status).toBe('unread');
    });

    test('rejects rating for unread books', () => {
      const data = {
        title: 'Dune',
        author: 'Frank Herbert',
        status: 'unread',
        rating: 4
      };
      const result = validateBook(data);
      expect(result.error).toBeDefined();
      expect(result.error.details[0].message).toContain('Ratings can only be assigned to completed books');
    });

    test('allows no rating for completed books', () => {
      const data = {
        title: 'Foundation',
        author: 'Isaac Asimov',
        status: 'completed'
      };
      const result = validateBook(data);
      expect(result.error).toBeUndefined();
      expect(result.value.rating).toBeUndefined();
    });
  });

  describe('invalid inputs', () => {
    test('rejects title longer than 500 chars', () => {
      const data = {
        title: 'A'.repeat(501),
        author: 'Test Author'
      };
      const result = validateBook(data);
      expect(result.error).toBeDefined();
    });

    test('rejects author longer than 200 chars', () => {
      const data = {
        title: 'Test Title',
        author: 'A'.repeat(201)
      };
      const result = validateBook(data);
      expect(result.error).toBeDefined();
    });

    test('rejects title with special characters like emojis', () => {
      const data = {
        title: 'Test 📚 Book',
        author: 'Test Author'
      };
      const result = validateBook(data);
      expect(result.error).toBeDefined();
      expect(result.error.details[0].message).toContain('basic punctuation');
    });

    test('rejects invalid status', () => {
      const data = {
        title: 'Test',
        author: 'Author',
        status: 'invalid'
      };
      const result = validateBook(data);
      expect(result.error).toBeDefined();
      expect(result.error.details[0].message).toContain('unread, reading, completed');
    });

    test('rejects rating outside 1-5 range', () => {
      const data = {
        title: 'Test',
        author: 'Author',
        status: 'completed',
        rating: 6
      };
      const result = validateBook(data);
      expect(result.error).toBeDefined();
    });

    test('requires title and author', () => {
      const data = {
        status: 'reading'
      };
      const result = validateBook(data);
      expect(result.error).toBeDefined();
      expect(result.error.details.length).toBeGreaterThan(0);
    });
  });
});
