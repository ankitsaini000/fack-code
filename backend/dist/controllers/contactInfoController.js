"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getContactInfoStats = exports.deleteContactInfo = exports.updateContactInfoStatus = exports.getContactInfoById = exports.getAllContactInfo = exports.createContactInfo = void 0;
const ContactInfo_1 = __importDefault(require("../models/ContactInfo"));
const express_validator_1 = require("express-validator");
// Create new contact info entry
const createContactInfo = async (req, res) => {
    try {
        // Check for validation errors
        const errors = (0, express_validator_1.validationResult)(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: errors.array()
            });
        }
        const { name, mobileNumber, email, type, message } = req.body;
        // Check if contact info already exists for this mobile number and type
        const existingContact = await ContactInfo_1.default.findOne({
            mobileNumber: mobileNumber.replace(/\s/g, ''),
            type,
            status: { $in: ['pending', 'contacted', 'scheduled'] }
        });
        if (existingContact) {
            return res.status(409).json({
                success: false,
                message: 'A request with this mobile number already exists for this type',
                data: {
                    existingRequest: {
                        id: existingContact._id,
                        createdAt: existingContact.createdAt,
                        status: existingContact.status
                    }
                }
            });
        }
        // Create new contact info entry
        const contactInfo = new ContactInfo_1.default({
            name: name.trim(),
            mobileNumber: mobileNumber.replace(/\s/g, ''),
            email: email === null || email === void 0 ? void 0 : email.trim(),
            type: type || 'general_inquiry',
            message: message === null || message === void 0 ? void 0 : message.trim(),
            status: 'pending'
        });
        const savedContactInfo = await contactInfo.save();
        res.status(201).json({
            success: true,
            message: 'Contact information submitted successfully',
            data: {
                id: savedContactInfo._id,
                name: savedContactInfo.name,
                type: savedContactInfo.type,
                status: savedContactInfo.status,
                createdAt: savedContactInfo.createdAt
            }
        });
    }
    catch (error) {
        console.error('Error creating contact info:', error);
        // Handle duplicate key errors
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: 'Contact information already exists',
                error: 'Duplicate entry'
            });
        }
        // Handle validation errors
        if (error.name === 'ValidationError') {
            const validationErrors = Object.values(error.errors).map((err) => ({
                field: err.path,
                message: err.message
            }));
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: validationErrors
            });
        }
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
        });
    }
};
exports.createContactInfo = createContactInfo;
// Get all contact info entries (admin only)
const getAllContactInfo = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        const filter = {};
        // Filter by type if provided
        if (req.query.type) {
            filter.type = req.query.type;
        }
        // Filter by status if provided
        if (req.query.status) {
            filter.status = req.query.status;
        }
        // Search by name or mobile number
        if (req.query.search) {
            const searchRegex = new RegExp(req.query.search, 'i');
            filter.$or = [
                { name: searchRegex },
                { mobileNumber: searchRegex }
            ];
        }
        const contactInfoList = await ContactInfo_1.default.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .select('-__v');
        const total = await ContactInfo_1.default.countDocuments(filter);
        res.json({
            success: true,
            data: {
                contactInfo: contactInfoList,
                pagination: {
                    currentPage: page,
                    totalPages: Math.ceil(total / limit),
                    totalItems: total,
                    itemsPerPage: limit
                }
            }
        });
    }
    catch (error) {
        console.error('Error fetching contact info:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
        });
    }
};
exports.getAllContactInfo = getAllContactInfo;
// Get single contact info entry by ID
const getContactInfoById = async (req, res) => {
    try {
        const { id } = req.params;
        const contactInfo = await ContactInfo_1.default.findById(id);
        if (!contactInfo) {
            return res.status(404).json({
                success: false,
                message: 'Contact information not found'
            });
        }
        res.json({
            success: true,
            data: contactInfo
        });
    }
    catch (error) {
        console.error('Error fetching contact info:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
        });
    }
};
exports.getContactInfoById = getContactInfoById;
// Update contact info status
const updateContactInfoStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, scheduledDate, notes } = req.body;
        const updateData = {};
        if (status) {
            updateData.status = status;
        }
        if (scheduledDate) {
            updateData.scheduledDate = new Date(scheduledDate);
        }
        if (notes) {
            updateData.notes = notes.trim();
        }
        const contactInfo = await ContactInfo_1.default.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
        if (!contactInfo) {
            return res.status(404).json({
                success: false,
                message: 'Contact information not found'
            });
        }
        res.json({
            success: true,
            message: 'Contact information updated successfully',
            data: contactInfo
        });
    }
    catch (error) {
        console.error('Error updating contact info:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
        });
    }
};
exports.updateContactInfoStatus = updateContactInfoStatus;
// Delete contact info entry
const deleteContactInfo = async (req, res) => {
    try {
        const { id } = req.params;
        const contactInfo = await ContactInfo_1.default.findByIdAndDelete(id);
        if (!contactInfo) {
            return res.status(404).json({
                success: false,
                message: 'Contact information not found'
            });
        }
        res.json({
            success: true,
            message: 'Contact information deleted successfully'
        });
    }
    catch (error) {
        console.error('Error deleting contact info:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
        });
    }
};
exports.deleteContactInfo = deleteContactInfo;
// Get contact info statistics
const getContactInfoStats = async (req, res) => {
    try {
        const stats = await ContactInfo_1.default.aggregate([
            {
                $group: {
                    _id: null,
                    total: { $sum: 1 },
                    pending: {
                        $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] }
                    },
                    contacted: {
                        $sum: { $cond: [{ $eq: ['$status', 'contacted'] }, 1, 0] }
                    },
                    scheduled: {
                        $sum: { $cond: [{ $eq: ['$status', 'scheduled'] }, 1, 0] }
                    },
                    completed: {
                        $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
                    }
                }
            }
        ]);
        const typeStats = await ContactInfo_1.default.aggregate([
            {
                $group: {
                    _id: '$type',
                    count: { $sum: 1 }
                }
            }
        ]);
        res.json({
            success: true,
            data: {
                overall: stats[0] || {
                    total: 0,
                    pending: 0,
                    contacted: 0,
                    scheduled: 0,
                    completed: 0
                },
                byType: typeStats
            }
        });
    }
    catch (error) {
        console.error('Error fetching contact info stats:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
        });
    }
};
exports.getContactInfoStats = getContactInfoStats;
