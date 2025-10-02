"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.backfillSettlements = exports.markSettlementProcessed = exports.listMySettlements = exports.getSettlementById = exports.listSettlements = exports.createSettlement = void 0;
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const mongoose_1 = __importDefault(require("mongoose"));
const Settlement_1 = __importDefault(require("../models/Settlement"));
const Payment_1 = __importDefault(require("../models/Payment"));
const Order_1 = __importDefault(require("../models/Order"));
exports.createSettlement = (0, express_async_handler_1.default)(async (req, res) => {
    const { paymentId, orderId, creatorId, amountGross, platformFee = 0, currency = 'INR', notes } = req.body;
    if (!paymentId || !orderId || !creatorId || amountGross == null) {
        res.status(400);
        throw new Error('Missing required fields');
    }
    const payment = await Payment_1.default.findById(paymentId);
    const order = await Order_1.default.findById(orderId);
    if (!payment || !order) {
        res.status(404);
        throw new Error('Payment or Order not found');
    }
    const amountNet = Number(amountGross) - Number(platformFee);
    const holdDays = Number(process.env.SETTLEMENT_HOLD_DAYS || 14);
    const holdUntil = new Date(Date.now() + holdDays * 24 * 60 * 60 * 1000);
    const settlement = await Settlement_1.default.create({
        payment: payment._id,
        order: order._id,
        creator: new mongoose_1.default.Types.ObjectId(creatorId),
        amountGross,
        platformFee,
        amountNet,
        currency,
        status: 'pending',
        holdDays,
        holdUntil,
        notes
    });
    res.status(201).json({ success: true, data: settlement });
});
exports.listSettlements = (0, express_async_handler_1.default)(async (req, res) => {
    const { status, creatorId } = req.query;
    const filter = {};
    if (status)
        filter.status = status;
    if (creatorId)
        filter.creator = creatorId;
    const settlements = await Settlement_1.default.find(filter)
        .sort({ createdAt: -1 })
        .limit(200)
        .populate('payment order creator', 'transactionId amount status orderID fullName email');
    res.json({ success: true, data: settlements });
});
exports.getSettlementById = (0, express_async_handler_1.default)(async (req, res) => {
    const settlement = await Settlement_1.default.findById(req.params.id).populate('payment order creator');
    if (!settlement) {
        res.status(404);
        throw new Error('Settlement not found');
    }
    res.json({ success: true, data: settlement });
});
exports.listMySettlements = (0, express_async_handler_1.default)(async (req, res) => {
    var _a;
    const settlements = await Settlement_1.default.find({ creator: (_a = req.user) === null || _a === void 0 ? void 0 : _a._id })
        .sort({ createdAt: -1 })
        .limit(200)
        .populate('payment order creator', 'transactionId amount status orderID fullName email');
    res.json({ success: true, data: settlements });
});
exports.markSettlementProcessed = (0, express_async_handler_1.default)(async (req, res) => {
    const { status, settlementRef, notes } = req.body;
    const settlement = await Settlement_1.default.findById(req.params.id);
    if (!settlement) {
        res.status(404);
        throw new Error('Settlement not found');
    }
    if (status === 'settled' && settlement.holdUntil && new Date() < new Date(settlement.holdUntil)) {
        res.status(400);
        throw new Error(`Settlement is under hold until ${new Date(settlement.holdUntil).toISOString()}`);
    }
    if (status)
        settlement.status = status;
    if (settlementRef)
        settlement.settlementRef = settlementRef;
    if (notes)
        settlement.notes = notes;
    if (status === 'settled')
        settlement.settledAt = new Date();
    await settlement.save();
    res.json({ success: true, data: settlement });
});
exports.backfillSettlements = (0, express_async_handler_1.default)(async (req, res) => {
    const { limit = 100 } = req.query;
    const payments = await Payment_1.default.find({ status: 'completed' }).sort({ createdAt: -1 }).limit(Number(limit));
    let created = 0;
    for (const payment of payments) {
        const exists = await Settlement_1.default.findOne({ payment: payment._id });
        if (exists)
            continue;
        const order = await Order_1.default.findById(payment.order);
        if (!order)
            continue;
        const platformFeeRate = Number(process.env.PLATFORM_FEE_RATE || 0.1);
        const platformFee = Math.round(Number(payment.amount) * platformFeeRate * 100) / 100;
        const amountNet = Math.max(0, Number(payment.amount) - platformFee);
        const holdDays = Number(process.env.SETTLEMENT_HOLD_DAYS || 14);
        const holdUntil = new Date((payment.paymentDate ? new Date(payment.paymentDate).getTime() : Date.now()) + holdDays * 24 * 60 * 60 * 1000);
        await Settlement_1.default.create({
            payment: payment._id,
            order: order._id,
            creator: order.creator,
            amountGross: Number(payment.amount),
            platformFee,
            amountNet,
            currency: 'INR',
            status: 'pending',
            holdDays,
            holdUntil,
            holdReason: 'Platform security hold'
        });
        created++;
    }
    res.json({ success: true, created });
});
