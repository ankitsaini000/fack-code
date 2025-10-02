"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_1 = require("../middleware/auth");
const cancelRequestController_1 = require("../controllers/cancelRequestController");
const router = express_1.default.Router();
// Test endpoint to verify routes are working
router.get('/test', (req, res) => {
    res.json({
        success: true,
        message: 'Cancel requests routes are working!',
        timestamp: new Date().toISOString()
    });
});
// Test endpoint to verify CancelRequest model
router.get('/test-model', async (req, res) => {
    try {
        const CancelRequest = require('../models/CancelRequest').default;
        console.log('CancelRequest model loaded:', !!CancelRequest);
        // Try to create a test CancelRequest instance (don't save it)
        const testRequest = new CancelRequest({
            order: '507f1f77bcf86cd799439011', // Test ObjectId
            user: '507f1f77bcf86cd799439012', // Test ObjectId
            reason: 'test',
            amount: 100,
            method: 'test',
            notes: 'test'
        });
        console.log('Test CancelRequest created:', !!testRequest);
        res.json({
            success: true,
            message: 'CancelRequest model is working!',
            modelLoaded: !!CancelRequest,
            testInstanceCreated: !!testRequest
        });
    }
    catch (error) {
        console.error('Error testing CancelRequest model:', error);
        res.status(500).json({
            success: false,
            message: 'Error testing CancelRequest model',
            error: error.message
        });
    }
});
// Create cancellation request
router.post('/', auth_1.protect, cancelRequestController_1.createCancelRequest);
// Get all cancellation requests (Admin only)
router.get('/', auth_1.protect, (0, auth_1.authorize)('admin'), cancelRequestController_1.getCancelRequests);
// Get cancellation request by ID
router.get('/:id', auth_1.protect, cancelRequestController_1.getCancelRequestById);
// Process cancellation request (Admin only)
router.put('/:id/process', auth_1.protect, (0, auth_1.authorize)('admin'), cancelRequestController_1.processCancelRequest);
// Get user's cancellation requests
router.get('/user/:userId', auth_1.protect, cancelRequestController_1.getUserCancelRequests);
// Get cancellation requests by order ID
router.get('/order/:orderId', auth_1.protect, async (req, res) => {
    try {
        const { orderId } = req.params;
        const CancelRequest = require('../models/CancelRequest').default;
        const cancelRequest = await CancelRequest.findOne({ order: orderId })
            .populate('order', 'orderID status totalAmount')
            .populate('user', 'fullName username email')
            .sort({ createdAt: -1 });
        if (!cancelRequest) {
            return res.status(404).json({
                success: false,
                message: 'No cancellation request found for this order'
            });
        }
        res.json({
            success: true,
            data: cancelRequest
        });
    }
    catch (error) {
        console.error('Error fetching cancellation request by order:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching cancellation request'
        });
    }
});
// Check pending cancellation requests for a user
router.get('/user/:userId/pending', auth_1.protect, async (req, res) => {
    try {
        const { userId } = req.params;
        const CancelRequest = require('../models/CancelRequest').default;
        const Order = require('../models/Order').default;
        console.log('🔍 Checking pending cancellation requests for user:', userId);
        // Find all pending cancellation requests for orders where this user is the creator
        const pendingRequests = await CancelRequest.find({
            status: 'pending'
        })
            .populate('order', 'orderID status totalAmount creator')
            .populate('user', 'fullName username email')
            .sort({ createdAt: -1 });
        // Filter to only include requests for orders where the current user is the creator
        const userPendingRequests = pendingRequests.filter(request => {
            return request.order && request.order.creator &&
                request.order.creator.toString() === userId;
        });
        console.log(`📊 Found ${userPendingRequests.length} pending requests for user ${userId}`);
        res.json({
            success: true,
            data: userPendingRequests,
            count: userPendingRequests.length
        });
    }
    catch (error) {
        console.error('Error checking pending cancellation requests:', error);
        res.status(500).json({
            success: false,
            message: 'Error checking pending cancellation requests'
        });
    }
});
// Approve cancellation request (Creator only)
router.put('/:id/approve', auth_1.protect, cancelRequestController_1.approveCancelRequest);
// Reject cancellation request (Creator only)
router.put('/:id/reject', auth_1.protect, cancelRequestController_1.rejectCancelRequest);
// Fix old notifications (Admin only)
router.put('/fix-old-notifications', auth_1.protect, (0, auth_1.authorize)('admin'), async (req, res) => {
    var _a, _b;
    try {
        const Notification = require('../models/Notification').default;
        const CancelRequest = require('../models/CancelRequest').default;
        const Order = require('../models/Order').default;
        console.log('🔍 Looking for old cancellation request notifications...');
        // Find notifications with cancel_request type but no data field
        const oldNotifications = await Notification.find({
            type: 'cancel_request',
            $or: [
                { data: { $exists: false } },
                { 'data.cancelRequestId': { $exists: false } }
            ]
        });
        console.log(`📋 Found ${oldNotifications.length} old notifications to fix`);
        let fixedCount = 0;
        for (const notification of oldNotifications) {
            console.log(`\n🔧 Fixing notification: ${notification._id}`);
            console.log(`📝 Message: ${notification.message}`);
            // Extract order number from message
            const orderNumberMatch = notification.message.match(/#([A-Z0-9-]+)/);
            const orderNumber = orderNumberMatch ? orderNumberMatch[1] : null;
            if (!orderNumber) {
                console.log('❌ Could not extract order number from message');
                continue;
            }
            console.log(`📦 Extracted order number: ${orderNumber}`);
            // Find the order by orderID
            const order = await Order.findOne({ orderID: orderNumber });
            if (!order) {
                console.log('❌ Order not found for order number:', orderNumber);
                continue;
            }
            console.log(`✅ Found order: ${order._id}`);
            // Find the cancel request for this order
            const cancelRequest = await CancelRequest.findOne({
                order: order._id,
                status: 'pending'
            });
            if (!cancelRequest) {
                console.log('❌ No pending cancel request found for this order');
                continue;
            }
            console.log(`✅ Found cancel request: ${cancelRequest._id}`);
            // Extract amount and reason from message
            const amountMatch = notification.message.match(/₹(\d+)/);
            const amount = amountMatch ? amountMatch[1] : '0';
            const reasonMatch = notification.message.match(/Reason: (\w+)/);
            const reason = reasonMatch ? reasonMatch[1] : 'unknown';
            // Update the notification with proper data
            notification.data = {
                cancelRequestId: cancelRequest._id,
                orderId: order._id,
                orderNumber: order.orderID,
                brandName: ((_a = order.client) === null || _a === void 0 ? void 0 : _a.fullName) || ((_b = order.client) === null || _b === void 0 ? void 0 : _b.name) || 'Brand',
                amount: amount,
                reason: reason
            };
            await notification.save();
            console.log(`✅ Updated notification with proper data structure`);
            fixedCount++;
        }
        res.json({
            success: true,
            message: `Fixed ${fixedCount} old notifications`,
            fixedCount
        });
    }
    catch (error) {
        console.error('Error fixing old notifications:', error);
        res.status(500).json({
            success: false,
            message: 'Error fixing old notifications'
        });
    }
});
exports.default = router;
