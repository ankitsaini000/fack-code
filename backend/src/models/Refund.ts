import mongoose, { Schema, Document } from 'mongoose';

export interface IRefund extends Document {
	_id: mongoose.Types.ObjectId;
	payment: mongoose.Types.ObjectId;
	order: mongoose.Types.ObjectId;
	initiatedBy: mongoose.Types.ObjectId;
	amount: number;
	reason: string;
	status: 'requested' | 'approved' | 'processed' | 'failed';
	processedAt?: Date;
	processorRef?: string;
	notes?: string;
	createdAt: Date;
	updatedAt: Date;
}

const RefundSchema = new Schema<IRefund>(
	{
		payment: { type: mongoose.Schema.Types.ObjectId, ref: 'Payment', required: true, index: true },
		order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true, index: true },
		initiatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
		amount: { type: Number, required: true },
		reason: { type: String, required: true },
		status: { type: String, enum: ['requested', 'approved', 'processed', 'failed'], default: 'requested', index: true },
		processedAt: { type: Date },
		processorRef: { type: String },
		notes: { type: String }
	},
	{ timestamps: true }
);

RefundSchema.index({ order: 1, status: 1 });

const Refund = mongoose.model<IRefund>('Refund', RefundSchema);
export default Refund;



