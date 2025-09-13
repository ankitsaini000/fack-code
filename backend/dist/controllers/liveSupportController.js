"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteSupportMessage = exports.getUserSupportMessages = exports.getSupportStats = exports.markMessageAsRead = exports.updateSupportMessage = exports.getSupportMessageById = exports.getAllSupportMessages = exports.createSupportMessage = exports.validateLiveSupportMessage = void 0;
const express_validator_1 = require("express-validator");
const LiveSupportMessage_1 = __importDefault(require("../models/LiveSupportMessage"));
const User_1 = __importDefault(require("../models/User"));
// Validation middleware
exports.validateLiveSupportMessage = [
    (0, express_validator_1.body)('userName').trim().notEmpty().withMessage('User name is required'),
    (0, express_validator_1.body)('userEmail').isEmail().normalizeEmail().withMessage('Valid email is required'),
    (0, express_validator_1.body)('userRole').isIn(['client', 'creator', 'admin', 'brand']).withMessage('Valid user role is required'),
    (0, express_validator_1.body)('message').trim().isLength({ min: 10, max: 5000 }).withMessage('Message must be between 10 and 5000 characters'),
    (0, express_validator_1.body)('category').optional().isIn(['technical', 'billing', 'account', 'general', 'feature_request', 'bug_report']),
    (0, express_validator_1.body)('priority').optional().isIn(['low', 'medium', 'high', 'urgent']),
];
// Create a new support message
const createSupportMessage = async (req, res) => {
    try {
        const errors = (0, express_validator_1.validationResult)(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: errors.array(),
            });
        }
        const { userName, userEmail, userRole, message, category = 'general', priority = 'medium', userId, } = req.body;
        // Create new support message
        const supportMessage = new LiveSupportMessage_1.default({
            userId: userId || null,
            userName,
            userEmail,
            userRole,
            message,
            category,
            priority,
            status: 'pending',
        });
        const savedMessage = await supportMessage.save();
        res.status(201).json({
            success: true,
            message: 'Support message created successfully',
            data: savedMessage,
        });
    }
    catch (error) {
        console.error('Error creating support message:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create support message',
            error: error.message,
        });
    }
};
exports.createSupportMessage = createSupportMessage;
// Get all support messages (admin only)
const getAllSupportMessages = async (req, res) => {
    try {
        const { page = 1, limit = 20, status, priority, category, sortBy = 'createdAt', sortOrder = 'desc', } = req.query;
        const filter = {};
        if (status)
            filter.status = status;
        if (priority)
            filter.priority = priority;
        if (category)
            filter.category = category;
        const skip = (Number(page) - 1) * Number(limit);
        const sort = {};
        sort[sortBy] = sortOrder === 'desc' ? -1 : 1;
        const messages = await LiveSupportMessage_1.default.find(filter)
            .populate('userId', 'fullName email avatar')
            .populate('adminId', 'fullName email')
            .sort(sort)
            .skip(skip)
            .limit(Number(limit));
        const total = await LiveSupportMessage_1.default.countDocuments(filter);
        res.json({
            success: true,
            data: {
                messages,
                pagination: {
                    currentPage: Number(page),
                    totalPages: Math.ceil(total / Number(limit)),
                    totalMessages: total,
                    hasNext: skip + messages.length < total,
                    hasPrev: Number(page) > 1,
                },
            },
        });
    }
    catch (error) {
        console.error('Error fetching support messages:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch support messages',
            error: error.message,
        });
    }
};
exports.getAllSupportMessages = getAllSupportMessages;
// Get support message by ID
const getSupportMessageById = async (req, res) => {
    try {
        const { id } = req.params;
        const message = await LiveSupportMessage_1.default.findById(id)
            .populate('userId', 'fullName email avatar')
            .populate('adminId', 'fullName email');
        if (!message) {
            return res.status(404).json({
                success: false,
                message: 'Support message not found',
            });
        }
        res.json({
            success: true,
            data: message,
        });
    }
    catch (error) {
        console.error('Error fetching support message:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch support message',
            error: error.message,
        });
    }
};
exports.getSupportMessageById = getSupportMessageById;
// Update support message status and add admin response
const updateSupportMessage = async (req, res) => {
    var _a;
    try {
        const { id } = req.params;
        const { status, adminResponse, priority } = req.body;
        const adminId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
        const message = await LiveSupportMessage_1.default.findById(id);
        if (!message) {
            return res.status(404).json({
                success: false,
                message: 'Support message not found',
            });
        }
        // Get admin user info
        let adminName = '';
        if (adminId) {
            const admin = await User_1.default.findById(adminId);
            adminName = (admin === null || admin === void 0 ? void 0 : admin.fullName) || 'Admin';
        }
        // Update message
        if (status) {
            message.status = status;
            message.adminId = adminId;
            message.adminName = adminName;
        }
        if (adminResponse) {
            message.adminResponse = adminResponse;
        }
        if (priority) {
            message.priority = priority;
        }
        await message.save();
        const updatedMessage = await LiveSupportMessage_1.default.findById(id)
            .populate('userId', 'fullName email avatar')
            .populate('adminId', 'fullName email');
        res.json({
            success: true,
            message: 'Support message updated successfully',
            data: updatedMessage,
        });
    }
    catch (error) {
        console.error('Error updating support message:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update support message',
            error: error.message,
        });
    }
};
exports.updateSupportMessage = updateSupportMessage;
// Mark message as read
const markMessageAsRead = async (req, res) => {
    try {
        const { id } = req.params;
        const message = await LiveSupportMessage_1.default.findById(id);
        if (!message) {
            return res.status(404).json({
                success: false,
                message: 'Support message not found',
            });
        }
        message.isRead = true;
        await message.save();
        res.json({
            success: true,
            message: 'Message marked as read',
        });
    }
    catch (error) {
        console.error('Error marking message as read:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to mark message as read',
            error: error.message,
        });
    }
};
exports.markMessageAsRead = markMessageAsRead;
// Get support statistics
const getSupportStats = async (req, res) => {
    try {
        // Calculate support stats manually
        const totalMessages = await LiveSupportMessage_1.default.countDocuments();
        const unreadMessages = await LiveSupportMessage_1.default.countDocuments({ isRead: false });
        const pendingMessages = await LiveSupportMessage_1.default.countDocuments({ status: 'pending' });
        const resolvedMessages = await LiveSupportMessage_1.default.countDocuments({ status: 'resolved' });
        const stats = {
            totalMessages,
            unreadMessages,
            pendingMessages,
            resolvedMessages
        };
        // Get additional stats
        const urgentMessages = await LiveSupportMessage_1.default.countDocuments({ priority: 'urgent', status: { $ne: 'resolved' } });
        res.json({
            success: true,
            data: Object.assign({ total: totalMessages, unread: unreadMessages, pending: pendingMessages, urgent: urgentMessages }, stats),
        });
    }
    catch (error) {
        console.error('Error fetching support stats:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch support statistics',
            error: error.message,
        });
    }
};
exports.getSupportStats = getSupportStats;
// Get user's support messages
const getUserSupportMessages = async (req, res) => {
    try {
        const { userId } = req.params;
        const { page = 1, limit = 10 } = req.query;
        const skip = (Number(page) - 1) * Number(limit);
        const messages = await LiveSupportMessage_1.default.find({ userId })
            .populate('adminId', 'fullName email')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(Number(limit));
        const total = await LiveSupportMessage_1.default.countDocuments({ userId });
        res.json({
            success: true,
            data: {
                messages,
                pagination: {
                    currentPage: Number(page),
                    totalPages: Math.ceil(total / Number(limit)),
                    totalMessages: total,
                    hasNext: skip + messages.length < total,
                    hasPrev: Number(page) > 1,
                },
            },
        });
    }
    catch (error) {
        console.error('Error fetching user support messages:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch user support messages',
            error: error.message,
        });
    }
};
exports.getUserSupportMessages = getUserSupportMessages;
// Delete support message (admin only)
const deleteSupportMessage = async (req, res) => {
    try {
        const { id } = req.params;
        const message = await LiveSupportMessage_1.default.findByIdAndDelete(id);
        if (!message) {
            return res.status(404).json({
                success: false,
                message: 'Support message not found',
            });
        }
        res.json({
            success: true,
            message: 'Support message deleted successfully',
        });
    }
    catch (error) {
        console.error('Error deleting support message:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete support message',
            error: error.message,
        });
    }
};
exports.deleteSupportMessage = deleteSupportMessage;
