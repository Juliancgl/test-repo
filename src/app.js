const express = require('express');
const { initializeDatabase } = require('./utils/dbConnection');

const app = express();

// Public API: initialize Express app with JSON support and database setup.
app.use(express.json());

initializeDatabase();

app.get('/', (req, res) => {
  res.status(200).json({ message: 'GloberBooks API is running' });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;
