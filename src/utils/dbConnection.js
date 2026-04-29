const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

// Public API: initializeDatabase returns a SQLite database connection and executes schema.
function initializeDatabase() {
  // Allow overriding the DB path via environment for tests or custom runs
  const envPath = process.env.DB_PATH;
  // Use in-memory DB during tests if DB_PATH is not explicitly set
  const useInMemory = process.env.NODE_ENV === 'test' && !envPath;
  const dbPath = useInMemory ? ':memory:' : (envPath || path.join(__dirname, '../../database/globerbooks.db'));

  const db = new Database(dbPath);
  db.pragma('journal_mode = WAL');

  // Load and execute schema
  const schemaPath = path.join(__dirname, '../../database/schema.sql');
  const schema = fs.readFileSync(schemaPath, 'utf8');
  db.exec(schema);

  return db;
}

module.exports = {
  initializeDatabase
};
