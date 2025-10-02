import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import mongoose from 'mongoose';
import Settlement from '../models/Settlement';
import Payment from '../models/Payment';
import Order from '../models/Order';

interface AuthenticatedRequest extends Request {
	user?: {
		_id: mongoose.Types.ObjectId;
		role: string;
	};
}

export const createSettlement = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
	const { paymentId, orderId, creatorId, amountGross, platformFee = 0, currency = 'INR', notes } = req.body;

	if (!paymentId || !orderId || !creatorId || amountGross == null) {
		res.status(400);
		throw new Error('Missing required fields');
	}

	const payment = await Payment.findById(paymentId);
	const order = await Order.findById(orderId);
	if (!payment || !order) {
		res.status(404);
		throw new Error('Payment or Order not found');
	}

	const amountNet = Number(amountGross) - Number(platformFee);
	const holdDays = Number(process.env.SETTLEMENT_HOLD_DAYS || 14);
	const holdUntil = new Date(Date.now() + holdDays * 24 * 60 * 60 * 1000);

	const settlement = await Settlement.create({
		payment: payment._id,
		order: order._id,
		creator: new mongoose.Types.ObjectId(creatorId),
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

export const listSettlements = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
	const { status, creatorId } = req.query as { status?: string; creatorId?: string };
	const filter: any = {};
	if (status) filter.status = status;
	if (creatorId) filter.creator = creatorId;

	const settlements = await Settlement.find(filter)
		.sort({ createdAt: -1 })
		.limit(200)
		.populate('payment order creator', 'transactionId amount status orderID fullName email');

	res.json({ success: true, data: settlements });
});

export const getSettlementById = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
	const settlement = await Settlement.findById(req.params.id).populate('payment order creator');
	if (!settlement) {
		res.status(404);
		throw new Error('Settlement not found');
	}
	res.json({ success: true, data: settlement });
});

export const listMySettlements = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
	const settlements = await Settlement.find({ creator: req.user?._id })
		.sort({ createdAt: -1 })
		.limit(200)
		.populate('payment order creator', 'transactionId amount status orderID fullName email');
	res.json({ success: true, data: settlements });
});

export const markSettlementProcessed = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
	const { status, settlementRef, notes } = req.body as { status: 'processing' | 'settled' | 'failed'; settlementRef?: string; notes?: string };
	const settlement = await Settlement.findById(req.params.id);
	if (!settlement) {
		res.status(404);
		throw new Error('Settlement not found');
	}
	if (status === 'settled' && settlement.holdUntil && new Date() < new Date(settlement.holdUntil)) {
		res.status(400);
		throw new Error(`Settlement is under hold until ${new Date(settlement.holdUntil).toISOString()}`);
	}
	if (status) settlement.status = status;
	if (settlementRef) settlement.settlementRef = settlementRef;
	if (notes) settlement.notes = notes;
	if (status === 'settled') settlement.settledAt = new Date();
	await settlement.save();
	res.json({ success: true, data: settlement });
});

export const backfillSettlements = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
	const { limit = 100 } = req.query as any;
	const payments = await Payment.find({ status: 'completed' }).sort({ createdAt: -1 }).limit(Number(limit));
	let created = 0;
	for (const payment of payments) {
		const exists = await Settlement.findOne({ payment: payment._id });
		if (exists) continue;
		const order = await Order.findById(payment.order);
		if (!order) continue;
		const platformFeeRate = Number(process.env.PLATFORM_FEE_RATE || 0.1);
		const platformFee = Math.round(Number(payment.amount) * platformFeeRate * 100) / 100;
		const amountNet = Math.max(0, Number(payment.amount) - platformFee);
		const holdDays = Number(process.env.SETTLEMENT_HOLD_DAYS || 14);
		const holdUntil = new Date((payment.paymentDate ? new Date(payment.paymentDate).getTime() : Date.now()) + holdDays * 24 * 60 * 60 * 1000);
		await Settlement.create({
			payment: payment._id,
			order: order._id,
			creator: (order as any).creator,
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


