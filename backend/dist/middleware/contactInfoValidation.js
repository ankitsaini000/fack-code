"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateContactInfoQuery = exports.validateGetContactInfo = exports.validateUpdateContactInfo = exports.validateCreateContactInfo = void 0;
const express_validator_1 = require("express-validator");
// Validation for creating contact info
exports.validateCreateContactInfo = [
    (0, express_validator_1.body)('name')
        .trim()
        .notEmpty()
        .withMessage('Name is required')
        .isLength({ min: 2, max: 100 })
        .withMessage('Name must be between 2 and 100 characters')
        .matches(/^[a-zA-Z\s\-'\.]+$/)
        .withMessage('Name can only contain letters, spaces, hyphens, apostrophes, and periods'),
    (0, express_validator_1.body)('mobileNumber')
        .trim()
        .notEmpty()
        .withMessage('Mobile number is required')
        .isLength({ min: 10, max: 16 })
        .withMessage('Mobile number must be between 10 and 16 characters')
        .matches(/^[\+]?[1-9][\d]{0,15}$/)
        .withMessage('Please enter a valid mobile number'),
    (0, express_validator_1.body)('email')
        .optional()
        .trim()
        .isEmail()
        .withMessage('Please enter a valid email address')
        .normalizeEmail(),
    (0, express_validator_1.body)('type')
        .optional()
        .isIn(['schedule_call', 'general_inquiry', 'support', 'partnership', 'feedback'])
        .withMessage('Invalid contact type'),
    (0, express_validator_1.body)('message')
        .optional()
        .trim()
        .isLength({ max: 1000 })
        .withMessage('Message cannot exceed 1000 characters')
];
// Validation for updating contact info
exports.validateUpdateContactInfo = [
    (0, express_validator_1.param)('id')
        .isMongoId()
        .withMessage('Invalid contact info ID'),
    (0, express_validator_1.body)('status')
        .optional()
        .isIn(['pending', 'contacted', 'scheduled', 'completed', 'cancelled'])
        .withMessage('Invalid status'),
    (0, express_validator_1.body)('scheduledDate')
        .optional()
        .isISO8601()
        .withMessage('Invalid date format')
        .custom((value) => {
        if (new Date(value) <= new Date()) {
            throw new Error('Scheduled date must be in the future');
        }
        return true;
    }),
    (0, express_validator_1.body)('notes')
        .optional()
        .trim()
        .isLength({ max: 500 })
        .withMessage('Notes cannot exceed 500 characters')
];
// Validation for getting contact info by ID
exports.validateGetContactInfo = [
    (0, express_validator_1.param)('id')
        .isMongoId()
        .withMessage('Invalid contact info ID')
];
// Validation for query parameters
exports.validateContactInfoQuery = [
    (0, express_validator_1.query)('page')
        .optional()
        .isInt({ min: 1 })
        .withMessage('Page must be a positive integer'),
    (0, express_validator_1.query)('limit')
        .optional()
        .isInt({ min: 1, max: 100 })
        .withMessage('Limit must be between 1 and 100'),
    (0, express_validator_1.query)('type')
        .optional()
        .isIn(['schedule_call', 'general_inquiry', 'support', 'partnership', 'feedback'])
        .withMessage('Invalid contact type'),
    (0, express_validator_1.query)('status')
        .optional()
        .isIn(['pending', 'contacted', 'scheduled', 'completed', 'cancelled'])
        .withMessage('Invalid status'),
    (0, express_validator_1.query)('search')
        .optional()
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('Search term must be between 1 and 100 characters')
];
