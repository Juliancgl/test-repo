const Database = require('better-sqlite3');
const path = require('path');

// Public API: initializeDatabase returns a SQLite database connection.
function initializeDatabase() {
  const dbPath = path.join(__dirname, '../../database/globerbooks.db');
  const db = new Database(dbPath);
  db.pragma('journal_mode = WAL');
  return db;
}

module.exports = {
  initializeDatabase
};
