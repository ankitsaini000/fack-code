"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateContactForm = void 0;
const express_validator_1 = require("express-validator");
exports.validateContactForm = [
    (0, express_validator_1.body)('name')
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('Name must be between 2 and 100 characters')
        .notEmpty()
        .withMessage('Name is required'),
    (0, express_validator_1.body)('email')
        .trim()
        .isEmail()
        .withMessage('Please provide a valid email address')
        .normalizeEmail()
        .isLength({ max: 255 })
        .withMessage('Email must be less than 255 characters'),
    (0, express_validator_1.body)('phone')
        .optional()
        .trim()
        .custom((value) => {
        if (!value)
            return true; // Optional field
        // More permissive phone validation
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{7,20}$/;
        if (!phoneRegex.test(value)) {
            throw new Error('Please provide a valid phone number');
        }
        return true;
    }),
    (0, express_validator_1.body)('category')
        .optional()
        .isIn(['general', 'support', 'billing', 'partnership', 'security', 'feedback'])
        .withMessage('Invalid category selected'),
    (0, express_validator_1.body)('subject')
        .trim()
        .isLength({ min: 3, max: 200 })
        .withMessage('Subject must be between 3 and 200 characters')
        .notEmpty()
        .withMessage('Subject is required'),
    (0, express_validator_1.body)('message')
        .trim()
        .isLength({ min: 10, max: 2000 })
        .withMessage('Message must be between 10 and 2000 characters')
        .notEmpty()
        .withMessage('Message is required')
];
