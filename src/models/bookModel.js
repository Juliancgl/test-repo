const Joi = require('joi');

/**
 * Public API: bookSchema validates book data against Joi rules
 * Ensures title/author length, allowed characters, status enum, rating constraints
 */
const bookSchema = Joi.object({
  id: Joi.string().uuid({ version: ['uuidv4'] }).optional(),
  title: Joi.string()
    .min(1)
    .max(500)
    .trim()
    .pattern(/^[a-zA-Z0-9\s\.,!?\-']+$/)
    .required()
    .messages({
      'string.pattern.base': 'Title can only contain letters, numbers, spaces, and basic punctuation (. , ! ? - \')'
    }),
  author: Joi.string()
    .min(1)
    .max(200)
    .trim()
    .pattern(/^[a-zA-Z0-9\s\.\-']+$/)
    .required()
    .messages({
      'string.pattern.base': "Author can only contain letters, numbers, spaces, hyphens, periods and apostrophes"
    }),
  status: Joi.string()
    .valid('unread', 'reading', 'completed')
    .default('unread')
    .messages({
      'any.only': 'Status must be one of: unread, reading, completed'
    }),
  rating: Joi.number()
    .integer()
    .min(1)
    .max(5)
    .when('status', {
      is: 'completed',
      then: Joi.optional(),
      otherwise: Joi.forbidden()
    })
    .messages({
      'number.base': 'Rating must be an integer',
      'number.min': 'Rating must be at least 1',
      'number.max': 'Rating must be at most 5',
      'any.unknown': 'Ratings can only be assigned to completed books'
    }),
  date_added: Joi.date().iso().optional(),
  date_completed: Joi.date().iso().when('status', {
    is: 'completed',
    then: Joi.optional(),
    otherwise: Joi.forbidden()
  })
});

/**
 * Public API: validateBook validates input data against bookSchema
 * Returns { value, error } where error is null if valid
 */
function validateBook(data) {
  return bookSchema.validate(data, { abortEarly: false });
}

module.exports = {
  bookSchema,
  validateBook
};
