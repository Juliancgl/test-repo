const request = require('supertest');
const app = require('../../src/app');

describe('App startup', () => {
  test('responds on the root endpoint', async () => {
    const response = await request(app).get('/');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: 'GloberBooks API is running' });
  });
});
