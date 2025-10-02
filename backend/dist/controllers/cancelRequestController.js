"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.rejectCancelRequest = exports.approveCancelRequest = exports.getUserCancelRequests = exports.processCancelRequest = exports.getCancelRequestById = exports.getCancelRequests = exports.createCancelRequest = void 0;
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const CancelRequest_1 = __importDefault(require("../models/CancelRequest"));
const Order_1 = __importDefault(require("../models/Order"));
const Notification_1 = __importDefault(require("../models/Notification"));
const sockets_1 = require("../sockets");
/**
 * @desc    Create a cancellation request
 * @route   POST /api/cancel-requests
 * @access  Private
 */
exports.createCancelRequest = (0, express_async_handler_1.default)(async (req, res) => {
    var _a;
    const { orderId, reason, amount, method, notes } = req.body;
    console.log('=== CANCEL REQUEST DEBUG ===');
    console.log('Request body:', req.body);
    console.log('User from request:', req.user);
    console.log('Order ID:', orderId);
    try {
        // Validate input
        if (!orderId || !reason || !amount || !method) {
            res.status(400).json({
                success: false,
                message: 'Missing required fields: orderId, reason, amount, and method are required'
            });
            return;
        }
        // Find the order
        console.log('Looking for order with ID:', orderId);
        const order = await Order_1.default.findById(orderId)
            .populate('creator', 'name fullName username email')
            .populate('client', 'name fullName username email');
        console.log('Order found:', order ? 'Yes' : 'No');
        if (order) {
            console.log('Order details:', {
                id: order._id,
                status: order.status,
                amount: order.amount,
                totalAmount: order.totalAmount
            });
            return;
        }
        if (!order) {
            res.status(404).json({
                success: false,
                message: 'Order not found'
            });
            return;
        }
        // Check if order can be cancelled
        if (order.status === 'cancelled' || order.status === 'completed') {
            res.status(400).json({
                success: false,
                message: `Order cannot be cancelled. Current status: ${order.status}`
            });
            return;
        }
        // Check if there's already a cancellation request for this order
        const existingRequest = await CancelRequest_1.default.findOne({
            order: orderId
        }).sort({ createdAt: -1 }); // Get the most recent request
        if (existingRequest) {
            if (existingRequest.status === 'pending') {
                res.status(400).json({
                    success: false,
                    message: 'A cancellation request is already pending for this order. Please wait for admin approval.',
                    existingRequest: {
                        id: existingRequest._id,
                        status: existingRequest.status,
                        createdAt: existingRequest.createdAt,
                        reason: existingRequest.reason
                    }
                });
                return;
            }
            else if (existingRequest.status === 'approved') {
                res.status(400).json({
                    success: false,
                    message: 'This order has already been cancelled and approved.',
                    existingRequest: {
                        id: existingRequest._id,
                        status: existingRequest.status,
                        createdAt: existingRequest.createdAt,
                        reason: existingRequest.reason
                    }
                });
                return;
            }
            else if (existingRequest.status === 'rejected') {
                // Allow new request if previous was rejected
                console.log('Previous cancellation request was rejected, allowing new request');
            }
        }
        // Validate refund amount
        const maxRefundAmount = order.totalAmount || order.amount;
        if (amount > maxRefundAmount) {
            res.status(400).json({
                success: false,
                message: `Refund amount cannot exceed order amount of ₹${maxRefundAmount}`
            });
            return;
        }
        // Create cancellation request
        console.log('Creating CancelRequest with data:', {
            order: orderId,
            user: (_a = req.user) === null || _a === void 0 ? void 0 : _a._id,
            reason,
            amount,
            method,
            notes: notes || ''
        });
        // Check if user is authenticated
        if (!req.user || !req.user._id) {
            console.error('User not authenticated or user ID missing');
            res.status(401).json({
                success: false,
                message: 'User not authenticated'
            });
            return;
        }
        const cancelRequest = new CancelRequest_1.default({
            order: orderId,
            user: req.user._id,
            reason,
            amount,
            method,
            notes: notes || ''
        });
        console.log('CancelRequest created, saving...');
        try {
            await cancelRequest.save();
            console.log('CancelRequest saved successfully:', cancelRequest._id);
        }
        catch (saveError) {
            console.error('Error saving CancelRequest:', saveError);
            throw saveError;
        }
        // Create notification for the creator
        try {
            const Notification = require('../models/Notification').default;
            const creatorNotification = new Notification({
                user: order.creator,
                type: 'cancel_request',
                message: `A cancellation request has been submitted for your order #${order.orderID}. Amount: ₹${amount}. Reason: ${reason}`,
                data: {
                    cancelRequestId: cancelRequest._id,
                    orderId: order._id,
                    orderNumber: order.orderID,
                    brandName: 'Brand',
                    amount: amount,
                    reason: reason
                }
            });
            await creatorNotification.save();
            console.log('✅ Creator notification created:', creatorNotification._id);
        }
        catch (notificationError) {
            console.error('❌ Error creating creator notification:', notificationError);
            // Don't fail the request if notification creation fails
        }
        // Create notification for admin (skip for now since we don't have a specific admin user)
        // TODO: Implement admin notification system
        console.log('Skipping admin notification creation - no specific admin user');
        // Send real-time notification to creator
        const io = (0, sockets_1.getIO)();
        if (io) {
            // Notify the creator
            io.to(order.creator.toString()).emit('notification', {
                type: 'cancel_request',
                title: 'Order Cancellation Request',
                message: `A cancellation request has been submitted for your order #${order.orderID}. Amount: ₹${amount}`,
                data: {
                    cancelRequestId: cancelRequest._id,
                    orderId: order._id,
                    orderNumber: order.orderID
                }
            });
            // Send real-time notification to admins
            io.emit('admin_notification', {
                type: 'cancel_request',
                title: 'New Cancellation Request',
                message: `A cancellation request has been submitted for order #${order.orderID}. Amount: ₹${amount}`,
                data: {
                    cancelRequestId: cancelRequest._id,
                    orderId: order._id,
                    orderNumber: order.orderID
                }
            });
            return;
        }
        res.json({
            success: true,
            message: 'Cancellation request submitted successfully. Admin will review your request.',
            data: {
                cancelRequestId: cancelRequest._id,
                orderId: order._id,
                orderNumber: order.orderID,
                status: cancelRequest.status
            }
        });
    }
    catch (error) {
        console.error('Error creating cancellation request:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while creating cancellation request'
        });
    }
});
/**
 * @desc    Get all cancellation requests (Admin only)
 * @route   GET /api/cancel-requests
 * @access  Private/Admin
 */
exports.getCancelRequests = (0, express_async_handler_1.default)(async (req, res) => {
    try {
        const { status, page = 1, limit = 10 } = req.query;
        // Build filter
        const filter = {};
        if (status) {
            filter.status = status;
        }
        // Get cancellation requests with pagination
        const cancelRequests = await CancelRequest_1.default.find(filter)
            .populate('order', 'orderID service amount totalAmount status createdAt')
            .populate('user', 'fullName username email')
            .populate('processedBy', 'fullName username email')
            .sort({ createdAt: -1 })
            .limit(Number(limit) * 1)
            .skip((Number(page) - 1) * Number(limit));
        // Get total count
        const total = await CancelRequest_1.default.countDocuments(filter);
        res.json({
            success: true,
            data: cancelRequests,
            total,
            page: Number(page),
            pages: Math.ceil(total / Number(limit))
        });
    }
    catch (error) {
        console.error('Error fetching cancellation requests:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while fetching cancellation requests'
        });
    }
});
/**
 * @desc    Get cancellation request by ID
 * @route   GET /api/cancel-requests/:id
 * @access  Private
 */
exports.getCancelRequestById = (0, express_async_handler_1.default)(async (req, res) => {
    try {
        const { id } = req.params;
        const cancelRequest = await CancelRequest_1.default.findById(id)
            .populate('order', 'orderID service amount totalAmount status createdAt creator client')
            .populate('user', 'fullName username email')
            .populate('processedBy', 'fullName username email');
        if (!cancelRequest) {
            res.status(404).json({
                success: false,
                message: 'Cancellation request not found'
            });
            return;
        }
        res.json({
            success: true,
            data: cancelRequest
        });
    }
    catch (error) {
        console.error('Error fetching cancellation request:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while fetching cancellation request'
        });
    }
});
/**
 * @desc    Approve or reject cancellation request (Admin only)
 * @route   PUT /api/cancel-requests/:id/process
 * @access  Private/Admin
 */
exports.processCancelRequest = (0, express_async_handler_1.default)(async (req, res) => {
    var _a, _b, _c;
    const { id } = req.params;
    const { action, adminNotes } = req.body; // action: 'approve' or 'reject'
    try {
        if (!action || !['approve', 'reject'].includes(action)) {
            res.status(400).json({
                success: false,
                message: 'Invalid action. Must be "approve" or "reject"'
            });
            return;
        }
        // Find the cancellation request
        const cancelRequest = await CancelRequest_1.default.findById(id)
            .populate('order')
            .populate('user', 'fullName username email');
        if (!cancelRequest) {
            res.status(404).json({
                success: false,
                message: 'Cancellation request not found'
            });
            return;
        }
        if (cancelRequest.status !== 'pending') {
            res.status(400).json({
                success: false,
                message: `Cancellation request has already been ${cancelRequest.status}`
            });
            return;
        }
        // Update cancellation request
        cancelRequest.status = action === 'approve' ? 'approved' : 'rejected';
        cancelRequest.processedBy = (_a = req.user) === null || _a === void 0 ? void 0 : _a._id;
        cancelRequest.processedAt = new Date();
        cancelRequest.adminNotes = adminNotes || '';
        await cancelRequest.save();
        // Mark the original cancellation request notification as read
        // The notification was sent to the creator, so we need to mark it as read for the creator
        const order = await Order_1.default.findById(cancelRequest.order);
        if (order && order.creator) {
            console.log('🔍 Marking notifications as read for creator:', order.creator._id);
            // Try multiple approaches to mark notifications as read
            const updateResult1 = await Notification_1.default.updateMany({
                type: 'cancel_request',
                user: order.creator._id,
                'data.cancelRequestId': cancelRequest._id
            }, { isRead: true });
            console.log('📊 Updated notifications by cancelRequestId:', updateResult1.modifiedCount);
            // Also mark notifications by order ID as fallback
            const updateResult2 = await Notification_1.default.updateMany({
                type: 'cancel_request',
                user: order.creator._id,
                'data.orderId': order._id
            }, { isRead: true });
            console.log('📊 Updated notifications by orderId:', updateResult2.modifiedCount);
            // Mark ALL unread cancel_request notifications for this creator as a last resort
            const updateResult3 = await Notification_1.default.updateMany({
                type: 'cancel_request',
                user: order.creator._id,
                isRead: false
            }, { isRead: true });
            console.log('📊 Updated all unread cancel_request notifications:', updateResult3.modifiedCount);
        }
        if (action === 'approve') {
            // Cancel the order
            const order = await Order_1.default.findById(cancelRequest.order);
            if (order) {
                order.status = 'cancelled';
                order.statusHistory.push({
                    status: 'cancelled',
                    date: new Date()
                });
                // Add refund information to order
                order.refundInfo = {
                    reason: cancelRequest.reason,
                    amount: cancelRequest.amount,
                    method: cancelRequest.method,
                    notes: cancelRequest.notes,
                    processedAt: new Date(),
                    processedBy: (_b = req.user) === null || _b === void 0 ? void 0 : _b._id
                };
                await order.save();
                // Create notifications
                if (order.creator) {
                    const creatorNotification = new Notification_1.default({
                        user: order.creator._id,
                        type: 'order_cancelled',
                        title: 'Order Cancelled',
                        message: `Your order #${order.orderID} has been cancelled. Refund of ₹${cancelRequest.amount} will be processed.`,
                        data: {
                            orderId: order._id,
                            orderNumber: order.orderID,
                            refundAmount: cancelRequest.amount
                        }
                    });
                    await creatorNotification.save();
                    // Send real-time notification
                    const io = (0, sockets_1.getIO)();
                    if (io) {
                        io.to(order.creator._id.toString()).emit('notification', {
                            type: 'order_cancelled',
                            title: 'Order Cancelled',
                            message: `Your order #${order.orderID} has been cancelled. Refund of ₹${cancelRequest.amount} will be processed.`,
                            data: {
                                orderId: order._id,
                                orderNumber: order.orderID
                            }
                        });
                    }
                }
                if (order.client) {
                    const clientNotification = new Notification_1.default({
                        user: order.client._id,
                        type: 'cancel_request_approved',
                        title: 'Cancellation Request Approved',
                        message: `Your cancellation request for order #${order.orderID} has been approved. Refund of ₹${cancelRequest.amount} will be processed via ${cancelRequest.method}.`,
                        data: {
                            orderId: order._id,
                            orderNumber: order.orderID,
                            refundAmount: cancelRequest.amount,
                            refundMethod: cancelRequest.method
                        }
                    });
                    await clientNotification.save();
                    // Send real-time notification
                    const io = (0, sockets_1.getIO)();
                    if (io) {
                        io.to(order.client._id.toString()).emit('notification', {
                            type: 'cancel_request_approved',
                            title: 'Cancellation Request Approved',
                            message: `Your cancellation request for order #${order.orderID} has been approved. Refund of ₹${cancelRequest.amount} will be processed via ${cancelRequest.method}.`,
                            data: {
                                orderId: order._id,
                                orderNumber: order.orderID,
                                refundAmount: cancelRequest.amount,
                                refundMethod: cancelRequest.method
                            }
                        });
                    }
                }
            }
        }
        else {
            // Reject the cancellation request
            const order = await Order_1.default.findById(cancelRequest.order);
            if (order && order.client) {
                const clientNotification = new Notification_1.default({
                    user: order.client._id,
                    type: 'cancel_request_rejected',
                    title: 'Cancellation Request Rejected',
                    message: `Your cancellation request for order #${order.orderID} has been rejected. ${adminNotes || 'Please contact support for more information.'}`,
                    data: {
                        orderId: order._id,
                        orderNumber: order.orderID,
                        adminNotes: adminNotes
                    }
                });
                await clientNotification.save();
                // Send real-time notification
                const io = (0, sockets_1.getIO)();
                if (io) {
                    io.to(order.client._id.toString()).emit('notification', {
                        type: 'cancel_request_rejected',
                        title: 'Cancellation Request Rejected',
                        message: `Your cancellation request for order #${order.orderID} has been rejected. ${adminNotes || 'Please contact support for more information.'}`,
                        data: {
                            orderId: order._id,
                            orderNumber: order.orderID
                        }
                    });
                }
            }
        }
        res.json({
            success: true,
            message: `Cancellation request ${action}d successfully`,
            data: {
                cancelRequestId: cancelRequest._id,
                status: cancelRequest.status,
                processedBy: (_c = req.user) === null || _c === void 0 ? void 0 : _c._id,
                processedAt: cancelRequest.processedAt
            }
        });
    }
    catch (error) {
        console.error('Error processing cancellation request:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while processing cancellation request'
        });
    }
});
/**
 * @desc    Get user's cancellation requests
 * @route   GET /api/cancel-requests/user/:userId
 * @access  Private
 */
exports.getUserCancelRequests = (0, express_async_handler_1.default)(async (req, res) => {
    try {
        const { userId } = req.params;
        const { status, page = 1, limit = 10 } = req.query;
        // Build filter
        const filter = { user: userId };
        if (status) {
            filter.status = status;
        }
        // Get user's cancellation requests
        const cancelRequests = await CancelRequest_1.default.find(filter)
            .populate('order', 'orderID service amount totalAmount status createdAt')
            .populate('processedBy', 'fullName username email')
            .sort({ createdAt: -1 })
            .limit(Number(limit) * 1)
            .skip((Number(page) - 1) * Number(limit));
        // Get total count
        const total = await CancelRequest_1.default.countDocuments(filter);
        res.json({
            success: true,
            data: cancelRequests,
            total,
            page: Number(page),
            pages: Math.ceil(total / Number(limit))
        });
    }
    catch (error) {
        console.error('Error fetching user cancellation requests:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while fetching user cancellation requests'
        });
    }
});
/**
 * @desc    Approve cancellation request (Creator)
 * @route   PUT /api/cancel-requests/:id/approve
 * @access  Private (Creator only)
 */
exports.approveCancelRequest = (0, express_async_handler_1.default)(async (req, res) => {
    var _a;
    try {
        const { id } = req.params;
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a._id;
        console.log('=== APPROVE CANCEL REQUEST DEBUG ===');
        console.log('Cancel request ID:', id);
        console.log('User ID:', userId);
        // Find the cancellation request
        let cancelRequest = await CancelRequest_1.default.findById(id);
        // If not found by ID, try to find by notification ID (fallback for old notifications)
        if (!cancelRequest) {
            console.log('❌ Cancel request not found by ID, trying to find by notification...');
            // Try to find the notification and extract order info
            const Notification = require('../models/Notification').default;
            const notification = await Notification.findById(id);
            if (notification && notification.type === 'cancel_request') {
                console.log('📋 Found notification:', notification.message);
                // Extract order number from message
                const orderNumberMatch = notification.message.match(/#([A-Z0-9-]+)/);
                const orderNumber = orderNumberMatch ? orderNumberMatch[1] : null;
                if (orderNumber) {
                    console.log('📦 Extracted order number:', orderNumber);
                    // Find the order
                    const Order = require('../models/Order').default;
                    const order = await Order.findOne({ orderID: orderNumber });
                    if (order) {
                        console.log('✅ Found order:', order._id);
                        // Find the cancel request for this order
                        cancelRequest = await CancelRequest_1.default.findOne({
                            order: order._id,
                            status: 'pending'
                        });
                        if (cancelRequest) {
                            console.log('✅ Found cancel request by order:', cancelRequest._id);
                        }
                    }
                }
            }
        }
        if (!cancelRequest) {
            res.status(404).json({
                success: false,
                message: 'Cancellation request not found'
            });
            return;
        }
        console.log('Cancel request found:', {
            id: cancelRequest._id,
            status: cancelRequest.status,
            orderId: cancelRequest.order
        });
        // Check if request is still pending
        if (cancelRequest.status !== 'pending') {
            res.status(400).json({
                success: false,
                message: `Cancellation request is already ${cancelRequest.status}`
            });
            return;
        }
        // Update cancellation request status
        cancelRequest.status = 'approved';
        cancelRequest.processedBy = userId;
        cancelRequest.processedAt = new Date();
        await cancelRequest.save();
        console.log('✅ Cancel request updated to approved');
        // Mark the original cancellation request notification as read
        const Order = require('../models/Order').default;
        const order = await Order.findById(cancelRequest.order);
        if (order && order.creator) {
            console.log('🔍 Marking notifications as read for creator:', order.creator._id);
            // Try multiple approaches to mark notifications as read
            const updateResult1 = await Notification_1.default.updateMany({
                type: 'cancel_request',
                user: order.creator._id,
                'data.cancelRequestId': cancelRequest._id
            }, { isRead: true });
            console.log('📊 Updated notifications by cancelRequestId:', updateResult1.modifiedCount);
            // Also mark notifications by order ID as fallback
            const updateResult2 = await Notification_1.default.updateMany({
                type: 'cancel_request',
                user: order.creator._id,
                'data.orderId': order._id
            }, { isRead: true });
            console.log('📊 Updated notifications by orderId:', updateResult2.modifiedCount);
            // Mark ALL unread cancel_request notifications for this creator as a last resort
            const updateResult3 = await Notification_1.default.updateMany({
                type: 'cancel_request',
                user: order.creator._id,
                isRead: false
            }, { isRead: true });
            console.log('📊 Updated all unread cancel_request notifications:', updateResult3.modifiedCount);
        }
        // Update order status to cancelled
        await Order.findByIdAndUpdate(cancelRequest.order, {
            status: 'cancelled',
            updatedAt: new Date()
        });
        console.log('✅ Order status updated to cancelled');
        res.json({
            success: true,
            message: 'Cancellation request approved successfully',
            data: {
                cancelRequestId: cancelRequest._id,
                orderId: cancelRequest.order,
                status: cancelRequest.status
            }
        });
    }
    catch (error) {
        console.error('Error approving cancellation request:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while approving cancellation request'
        });
    }
});
/**
 * @desc    Reject cancellation request (Creator)
 * @route   PUT /api/cancel-requests/:id/reject
 * @access  Private (Creator only)
 */
exports.rejectCancelRequest = (0, express_async_handler_1.default)(async (req, res) => {
    var _a;
    try {
        const { id } = req.params;
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a._id;
        console.log('=== REJECT CANCEL REQUEST DEBUG ===');
        console.log('Cancel request ID:', id);
        console.log('User ID:', userId);
        // Find the cancellation request
        let cancelRequest = await CancelRequest_1.default.findById(id);
        // If not found by ID, try to find by notification ID (fallback for old notifications)
        if (!cancelRequest) {
            console.log('❌ Cancel request not found by ID, trying to find by notification...');
            // Try to find the notification and extract order info
            const Notification = require('../models/Notification').default;
            const notification = await Notification.findById(id);
            if (notification && notification.type === 'cancel_request') {
                console.log('📋 Found notification:', notification.message);
                // Extract order number from message
                const orderNumberMatch = notification.message.match(/#([A-Z0-9-]+)/);
                const orderNumber = orderNumberMatch ? orderNumberMatch[1] : null;
                if (orderNumber) {
                    console.log('📦 Extracted order number:', orderNumber);
                    // Find the order
                    const Order = require('../models/Order').default;
                    const order = await Order.findOne({ orderID: orderNumber });
                    if (order) {
                        console.log('✅ Found order:', order._id);
                        // Find the cancel request for this order
                        cancelRequest = await CancelRequest_1.default.findOne({
                            order: order._id,
                            status: 'pending'
                        });
                        if (cancelRequest) {
                            console.log('✅ Found cancel request by order:', cancelRequest._id);
                        }
                    }
                }
            }
        }
        if (!cancelRequest) {
            res.status(404).json({
                success: false,
                message: 'Cancellation request not found'
            });
            return;
        }
        console.log('Cancel request found:', {
            id: cancelRequest._id,
            status: cancelRequest.status,
            orderId: cancelRequest.order
        });
        // Check if request is still pending
        if (cancelRequest.status !== 'pending') {
            res.status(400).json({
                success: false,
                message: `Cancellation request is already ${cancelRequest.status}`
            });
            return;
        }
        // Update cancellation request status
        cancelRequest.status = 'rejected';
        cancelRequest.processedBy = userId;
        cancelRequest.processedAt = new Date();
        await cancelRequest.save();
        console.log('✅ Cancel request updated to rejected');
        // Mark the original cancellation request notification as read
        const Order = require('../models/Order').default;
        const order = await Order.findById(cancelRequest.order);
        if (order && order.creator) {
            console.log('🔍 Marking notifications as read for creator:', order.creator._id);
            // Try multiple approaches to mark notifications as read
            const updateResult1 = await Notification_1.default.updateMany({
                type: 'cancel_request',
                user: order.creator._id,
                'data.cancelRequestId': cancelRequest._id
            }, { isRead: true });
            console.log('📊 Updated notifications by cancelRequestId:', updateResult1.modifiedCount);
            // Also mark notifications by order ID as fallback
            const updateResult2 = await Notification_1.default.updateMany({
                type: 'cancel_request',
                user: order.creator._id,
                'data.orderId': order._id
            }, { isRead: true });
            console.log('📊 Updated notifications by orderId:', updateResult2.modifiedCount);
            // Mark ALL unread cancel_request notifications for this creator as a last resort
            const updateResult3 = await Notification_1.default.updateMany({
                type: 'cancel_request',
                user: order.creator._id,
                isRead: false
            }, { isRead: true });
            console.log('📊 Updated all unread cancel_request notifications:', updateResult3.modifiedCount);
        }
        res.json({
            success: true,
            message: 'Cancellation request rejected successfully',
            data: {
                cancelRequestId: cancelRequest._id,
                orderId: cancelRequest.order,
                status: cancelRequest.status
            }
        });
    }
    catch (error) {
        console.error('Error rejecting cancellation request:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while rejecting cancellation request'
        });
    }
});
