/**
 * Public API: validationMiddleware validates request body against expected schema
 * Returns 400 with field-specific error messages if validation fails
 */
function validationMiddleware(schema) {
  return (req, res, next) => {
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({
        error: 'Request body is required',
        code: 'EMPTY_BODY',
        timestamp: new Date().toISOString()
      });
    }

    const { error, value } = schema.validate(req.body, { abortEarly: false });

    if (error) {
      const details = error.details.map(d => ({
        field: d.path.join('.'),
        message: d.message
      }));

      return res.status(400).json({
        error: 'Validation failed',
        code: 'VALIDATION_ERROR',
        details,
        timestamp: new Date().toISOString()
      });
    }

    // Attach validated data to request
    req.validatedBody = value;
    next();
  };
}

module.exports = validationMiddleware;
