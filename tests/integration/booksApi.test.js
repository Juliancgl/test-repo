const request = require('supertest');
const app = require('../../src/app');

describe('Books API Endpoints', () => {
  describe('POST /api/v1/books', () => {
    test('creates a new book successfully', async () => {
      const response = await request(app)
        .post('/api/v1/books')
        .send({
          title: 'Clean Code',
          author: 'Robert Martin'
        });

      expect(response.status).toBe(201);
      expect(response.body.id).toBeDefined();
      expect(response.body.message).toBe('Book added successfully');
    });

    test('returns 400 for missing title', async () => {
      const response = await request(app)
        .post('/api/v1/books')
        .send({
          author: 'Robert Martin'
        });

      expect(response.status).toBe(400);
      expect(response.body.code).toBe('MISSING_FIELDS');
    });

    test('returns 409 for duplicate book', async () => {
      // First, add a book
      await request(app)
        .post('/api/v1/books')
        .send({
          title: 'The Pragmatic Programmer',
          author: 'David Thomas'
        });

      // Try to add the same book again
      const response = await request(app)
        .post('/api/v1/books')
        .send({
          title: 'The Pragmatic Programmer',
          author: 'David Thomas'
        });

      expect(response.status).toBe(409);
      expect(response.body.code).toBe('DUPLICATE_DETECTED');
    });

    test('returns 400 for invalid input (emoji in title)', async () => {
      const response = await request(app)
        .post('/api/v1/books')
        .send({
          title: 'Book 📚 Title',
          author: 'Author Name'
        });

      expect(response.status).toBe(400);
      expect(response.body.code).toBe('INVALID_INPUT');
    });
  });

  describe('GET /api/v1/books', () => {
    test('retrieves all books', async () => {
      const response = await request(app)
        .get('/api/v1/books');

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body.books)).toBe(true);
      expect(response.body.total).toBeDefined();
    });

    test('filters books by status', async () => {
      const response = await request(app)
        .get('/api/v1/books')
        .query({ status: 'unread' });

      expect(response.status).toBe(200);
      expect(response.body.books.every(b => b.status === 'unread')).toBe(true);
    });

    test('returns 400 for invalid status filter', async () => {
      const response = await request(app)
        .get('/api/v1/books')
        .query({ status: 'invalid' });

      expect(response.status).toBe(400);
      expect(response.body.code).toBe('INVALID_STATUS');
    });
  });

  describe('PUT /api/v1/books/:id/rating', () => {
    test('updates rating for completed book', async () => {
      // Create a completed book
      const createResponse = await request(app)
        .post('/api/v1/books')
        .send({
          title: 'Test Book for Rating',
          author: 'Author Name',
          status: 'completed'
        });

      const bookId = createResponse.body.id;

      // Update its rating
      const ratingResponse = await request(app)
        .put(`/api/v1/books/${bookId}/rating`)
        .send({ rating: 5 });

      expect(ratingResponse.status).toBe(200);
      expect(ratingResponse.body.message).toBe('Rating updated successfully');
    });

    test('returns 400 for invalid rating value', async () => {
      const createResponse = await request(app)
        .post('/api/v1/books')
        .send({
          title: 'Another Test Book',
          author: 'Test Author',
          status: 'completed'
        });

      const bookId = createResponse.body.id;

      const response = await request(app)
        .put(`/api/v1/books/${bookId}/rating`)
        .send({ rating: 10 });

      expect(response.status).toBe(400);
      expect(response.body.code).toBe('INVALID_RATING');
    });

    test('returns 404 for non-existent book', async () => {
      const response = await request(app)
        .put('/api/v1/books/non-existent-id/rating')
        .send({ rating: 5 });

      expect(response.status).toBe(404);
      expect(response.body.code).toBe('BOOK_NOT_FOUND');
    });
  });
});
