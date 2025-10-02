"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.listMyRefunds = exports.listRefunds = exports.processRefund = exports.approveRefund = exports.requestRefund = void 0;
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const Refund_1 = __importDefault(require("../models/Refund"));
const Payment_1 = __importDefault(require("../models/Payment"));
const Order_1 = __importDefault(require("../models/Order"));
exports.requestRefund = (0, express_async_handler_1.default)(async (req, res) => {
    var _a, _b;
    const { paymentId, orderId, amount, reason, notes } = req.body;
    if (!paymentId || !orderId || amount == null || !reason) {
        res.status(400);
        throw new Error('Missing required fields');
    }
    const payment = await Payment_1.default.findById(paymentId);
    const order = await Order_1.default.findById(orderId);
    if (!payment || !order) {
        res.status(404);
        throw new Error('Payment or Order not found');
    }
    if (Number(amount) > Number(payment.amount)) {
        res.status(400);
        throw new Error('Refund amount cannot exceed payment amount');
    }
    const refund = await Refund_1.default.create({
        payment: payment._id,
        order: order._id,
        initiatedBy: (_a = req.user) === null || _a === void 0 ? void 0 : _a._id,
        amount,
        reason,
        notes,
        status: ((_b = req.user) === null || _b === void 0 ? void 0 : _b.role) === 'admin' ? 'approved' : 'requested'
    });
    res.status(201).json({ success: true, data: refund });
});
exports.approveRefund = (0, express_async_handler_1.default)(async (req, res) => {
    var _a;
    if (((_a = req.user) === null || _a === void 0 ? void 0 : _a.role) !== 'admin') {
        res.status(403);
        throw new Error('Only admin can approve refunds');
    }
    const refund = await Refund_1.default.findById(req.params.id);
    if (!refund) {
        res.status(404);
        throw new Error('Refund not found');
    }
    refund.status = 'approved';
    await refund.save();
    res.json({ success: true, data: refund });
});
exports.processRefund = (0, express_async_handler_1.default)(async (req, res) => {
    var _a;
    if (((_a = req.user) === null || _a === void 0 ? void 0 : _a.role) !== 'admin') {
        res.status(403);
        throw new Error('Only admin can process refunds');
    }
    const { processorRef, notes } = req.body;
    const refund = await Refund_1.default.findById(req.params.id);
    if (!refund) {
        res.status(404);
        throw new Error('Refund not found');
    }
    const payment = await Payment_1.default.findById(refund.payment);
    if (!payment) {
        res.status(404);
        throw new Error('Payment not found');
    }
    // Update payment and order
    payment.status = 'refunded';
    payment.refundAmount = refund.amount;
    payment.refundReason = refund.reason;
    await payment.save();
    const order = await Order_1.default.findById(refund.order);
    if (order) {
        order.paymentStatus = 'refunded';
        order.status = 'cancelled';
        order.refundInfo = {
            reason: refund.reason,
            amount: refund.amount,
            method: 'platform',
            notes,
            processedAt: new Date(),
            processedBy: req.user._id
        };
        await order.save();
    }
    refund.status = 'processed';
    refund.processedAt = new Date();
    if (processorRef)
        refund.processorRef = processorRef;
    if (notes)
        refund.notes = notes;
    await refund.save();
    res.json({ success: true, data: refund });
});
exports.listRefunds = (0, express_async_handler_1.default)(async (req, res) => {
    const { status, orderId } = req.query;
    const filter = {};
    if (status)
        filter.status = status;
    if (orderId)
        filter.order = orderId;
    const refunds = await Refund_1.default.find(filter)
        .sort({ createdAt: -1 })
        .limit(200)
        .populate('payment order initiatedBy', 'transactionId amount status orderID fullName email');
    res.json({ success: true, data: refunds });
});
exports.listMyRefunds = (0, express_async_handler_1.default)(async (req, res) => {
    var _a;
    const refunds = await Refund_1.default.find({ initiatedBy: (_a = req.user) === null || _a === void 0 ? void 0 : _a._id })
        .sort({ createdAt: -1 })
        .limit(200)
        .populate('payment order initiatedBy', 'transactionId amount status orderID fullName email');
    res.json({ success: true, data: refunds });
});
