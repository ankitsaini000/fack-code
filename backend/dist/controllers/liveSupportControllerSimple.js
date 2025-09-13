"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteSupportMessage = exports.getUserSupportMessages = exports.getSupportStats = exports.markMessageAsRead = exports.updateSupportMessage = exports.getSupportMessageById = exports.getAllSupportMessages = exports.createSupportMessage = exports.validateLiveSupportMessage = void 0;
const LiveSupportMessage_1 = __importDefault(require("../models/LiveSupportMessage"));
// Simple validation middleware without express-validator
const validateLiveSupportMessage = (req, res, next) => {
    const { userName, userEmail, userRole, message } = req.body;
    if (!userName || !userEmail || !userRole || !message) {
        return res.status(400).json({
            success: false,
            message: 'Missing required fields: userName, userEmail, userRole, message'
        });
    }
    if (message.length < 10 || message.length > 5000) {
        return res.status(400).json({
            success: false,
            message: 'Message must be between 10 and 5000 characters'
        });
    }
    const validRoles = ['client', 'creator', 'admin', 'brand'];
    if (!validRoles.includes(userRole)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid user role'
        });
    }
    next();
};
exports.validateLiveSupportMessage = validateLiveSupportMessage;
// Create a new support message
const createSupportMessage = async (req, res) => {
    try {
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
        const { page = 1, limit = 10, status, priority, category } = req.query;
        const filter = {};
        if (status)
            filter.status = status;
        if (priority)
            filter.priority = priority;
        if (category)
            filter.category = category;
        const skip = (Number(page) - 1) * Number(limit);
        const messages = await LiveSupportMessage_1.default.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(Number(limit))
            .populate('userId', 'name email')
            .populate('adminId', 'name email');
        const total = await LiveSupportMessage_1.default.countDocuments(filter);
        res.json({
            success: true,
            data: {
                messages,
                pagination: {
                    current: Number(page),
                    pages: Math.ceil(total / Number(limit)),
                    total,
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
            .populate('userId', 'name email')
            .populate('adminId', 'name email');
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
// Update support message
const updateSupportMessage = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, adminResponse, adminId, adminName } = req.body;
        const message = await LiveSupportMessage_1.default.findById(id);
        if (!message) {
            return res.status(404).json({
                success: false,
                message: 'Support message not found',
            });
        }
        if (status)
            message.status = status;
        if (adminResponse)
            message.adminResponse = adminResponse;
        if (adminId)
            message.adminId = adminId;
        if (adminName)
            message.adminName = adminName;
        if (status === 'resolved' || status === 'closed') {
            message.resolvedAt = new Date();
        }
        const updatedMessage = await message.save();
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
        message.readAt = new Date();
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
        res.json({
            success: true,
            data: stats,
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
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(Number(limit));
        const total = await LiveSupportMessage_1.default.countDocuments({ userId });
        res.json({
            success: true,
            data: {
                messages,
                pagination: {
                    current: Number(page),
                    pages: Math.ceil(total / Number(limit)),
                    total,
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
// Delete support message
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
