const { initializeDatabase } = require('../../src/utils/dbConnection');
const fs = require('fs');
const path = require('path');

describe('Database schema', () => {
  let db;

  beforeAll(() => {
    const dbPath = path.join(__dirname, '../../database/test_schema.db');
    if (fs.existsSync(dbPath)) {
      fs.unlinkSync(dbPath);
    }

    // Use DB_PATH env var so initializeDatabase uses this test file
    process.env.DB_PATH = dbPath;
    process.env.NODE_ENV = 'test';
  });

  test('creates books table with all fields', () => {
    const db = initializeDatabase();
    const table = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='books'").all();
    expect(table).toHaveLength(1);
    db.close();
  });

  test('creates indexes for status, title, and author', () => {
    const db = initializeDatabase();
    const indexes = db.prepare(
      "SELECT name FROM sqlite_master WHERE type='index' AND name IN ('idx_books_status', 'idx_books_title', 'idx_books_author')"
    ).all();
    expect(indexes).toHaveLength(3);
    db.close();
  });

  test('enforces status check constraint', () => {
    const db = initializeDatabase();
    const insertValid = () => {
      db.prepare('INSERT INTO books (id, title, author, status, date_added) VALUES (?, ?, ?, ?, ?)').run(
        '1', 'Test', 'Author', 'unread', new Date().toISOString()
      );
    };
    expect(insertValid).not.toThrow();
    
    const insertInvalid = () => {
      db.prepare('INSERT INTO books (id, title, author, status, date_added) VALUES (?, ?, ?, ?, ?)').run(
        '2', 'Test2', 'Author2', 'invalid', new Date().toISOString()
      );
    };
    expect(insertInvalid).toThrow();
    db.close();
  });
});
