-- schema.sql
-- GloberBooks SQLite Database Schema
-- Creates the books table with validation constraints and indexes for performance

CREATE TABLE IF NOT EXISTS books (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL CHECK(LENGTH(title) BETWEEN 1 AND 500),
  author TEXT NOT NULL CHECK(LENGTH(author) BETWEEN 1 AND 200),
  status TEXT NOT NULL DEFAULT 'unread' CHECK(status IN ('unread', 'reading', 'completed')),
  rating INTEGER CHECK(rating BETWEEN 1 AND 5 OR rating IS NULL),
  date_added TEXT NOT NULL,
  date_completed TEXT
);

-- Create indexes for query performance
CREATE INDEX IF NOT EXISTS idx_books_status ON books(status);
CREATE INDEX IF NOT EXISTS idx_books_title ON books(title);
CREATE INDEX IF NOT EXISTS idx_books_author ON books(author);
