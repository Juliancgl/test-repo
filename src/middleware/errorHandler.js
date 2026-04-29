/**
 * Public API: errorHandler middleware for centralized error handling
 * Returns JSON errors per constitution.md standards with error, code, timestamp
 */
function errorHandler(err, req, res, next) {
  // Log error without sensitive data
  // eslint-disable-next-line no-console
  console.error('Error:', err.message);

  // Default error response
  const statusCode = err.statusCode || 500;
  const errorCode = err.code || 'INTERNAL_ERROR';
  const message = err.message || 'Internal server error';

  res.status(statusCode).json({
    error: message,
    code: errorCode,
    timestamp: new Date().toISOString()
  });
}

module.exports = errorHandler;
