import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import mongoose from 'mongoose';
import Refund from '../models/Refund';
import Payment from '../models/Payment';
import Order from '../models/Order';

interface AuthenticatedRequest extends Request {
	user?: {
		_id: mongoose.Types.ObjectId;
		role: string;
	};
}

export const requestRefund = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
	const { paymentId, orderId, amount, reason, notes } = req.body;
	if (!paymentId || !orderId || amount == null || !reason) {
		res.status(400);
		throw new Error('Missing required fields');
	}
	const payment = await Payment.findById(paymentId);
	const order = await Order.findById(orderId);
	if (!payment || !order) {
		res.status(404);
		throw new Error('Payment or Order not found');
	}
	if (Number(amount) > Number(payment.amount)) {
		res.status(400);
		throw new Error('Refund amount cannot exceed payment amount');
	}
	const refund = await Refund.create({
		payment: payment._id,
		order: order._id,
		initiatedBy: req.user?._id,
		amount,
		reason,
		notes,
		status: req.user?.role === 'admin' ? 'approved' : 'requested'
	});
	res.status(201).json({ success: true, data: refund });
});

export const approveRefund = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
	if (req.user?.role !== 'admin') {
		res.status(403);
		throw new Error('Only admin can approve refunds');
	}
	const refund = await Refund.findById(req.params.id);
	if (!refund) {
		res.status(404);
		throw new Error('Refund not found');
	}
	refund.status = 'approved';
	await refund.save();
	res.json({ success: true, data: refund });
});

export const processRefund = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
	if (req.user?.role !== 'admin') {
		res.status(403);
		throw new Error('Only admin can process refunds');
	}
	const { processorRef, notes } = req.body as { processorRef?: string; notes?: string };
	const refund = await Refund.findById(req.params.id);
	if (!refund) {
		res.status(404);
		throw new Error('Refund not found');
	}
	const payment = await Payment.findById(refund.payment);
	if (!payment) {
		res.status(404);
		throw new Error('Payment not found');
	}
	// Update payment and order
	payment.status = 'refunded';
	payment.refundAmount = refund.amount;
	payment.refundReason = refund.reason;
	await payment.save();
	const order = await Order.findById(refund.order);
	if (order) {
		order.paymentStatus = 'refunded';
		order.status = 'cancelled';
		order.refundInfo = {
			reason: refund.reason,
			amount: refund.amount,
			method: 'platform',
			notes,
			processedAt: new Date(),
			processedBy: req.user!._id
		} as any;
		await order.save();
	}
	refund.status = 'processed';
	refund.processedAt = new Date();
	if (processorRef) refund.processorRef = processorRef;
	if (notes) refund.notes = notes;
	await refund.save();
	res.json({ success: true, data: refund });
});

export const listRefunds = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
	const { status, orderId } = req.query as { status?: string; orderId?: string };
	const filter: any = {};
	if (status) filter.status = status;
	if (orderId) filter.order = orderId;
	const refunds = await Refund.find(filter)
		.sort({ createdAt: -1 })
		.limit(200)
		.populate('payment order initiatedBy', 'transactionId amount status orderID fullName email');
	res.json({ success: true, data: refunds });
});

export const listMyRefunds = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
	const refunds = await Refund.find({ initiatedBy: req.user?._id })
		.sort({ createdAt: -1 })
		.limit(200)
		.populate('payment order initiatedBy', 'transactionId amount status orderID fullName email');
	res.json({ success: true, data: refunds });
});


