import { body, param, query } from 'express-validator';

// Validation for creating contact info
export const validateCreateContactInfo = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters')
    .matches(/^[a-zA-Z\s\-'\.]+$/)
    .withMessage('Name can only contain letters, spaces, hyphens, apostrophes, and periods'),

  body('mobileNumber')
    .trim()
    .notEmpty()
    .withMessage('Mobile number is required')
    .isLength({ min: 10, max: 16 })
    .withMessage('Mobile number must be between 10 and 16 characters')
    .matches(/^[\+]?[1-9][\d]{0,15}$/)
    .withMessage('Please enter a valid mobile number'),

  body('email')
    .optional()
    .trim()
    .isEmail()
    .withMessage('Please enter a valid email address')
    .normalizeEmail(),

  body('type')
    .optional()
    .isIn(['schedule_call', 'general_inquiry', 'support', 'partnership', 'feedback'])
    .withMessage('Invalid contact type'),

  body('message')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Message cannot exceed 1000 characters')
];

// Validation for updating contact info
export const validateUpdateContactInfo = [
  param('id')
    .isMongoId()
    .withMessage('Invalid contact info ID'),

  body('status')
    .optional()
    .isIn(['pending', 'contacted', 'scheduled', 'completed', 'cancelled'])
    .withMessage('Invalid status'),

  body('scheduledDate')
    .optional()
    .isISO8601()
    .withMessage('Invalid date format')
    .custom((value) => {
      if (new Date(value) <= new Date()) {
        throw new Error('Scheduled date must be in the future');
      }
      return true;
    }),

  body('notes')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Notes cannot exceed 500 characters')
];

// Validation for getting contact info by ID
export const validateGetContactInfo = [
  param('id')
    .isMongoId()
    .withMessage('Invalid contact info ID')
];

// Validation for query parameters
export const validateContactInfoQuery = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),

  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),

  query('type')
    .optional()
    .isIn(['schedule_call', 'general_inquiry', 'support', 'partnership', 'feedback'])
    .withMessage('Invalid contact type'),

  query('status')
    .optional()
    .isIn(['pending', 'contacted', 'scheduled', 'completed', 'cancelled'])
    .withMessage('Invalid status'),

  query('search')
    .optional()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Search term must be between 1 and 100 characters')
];
