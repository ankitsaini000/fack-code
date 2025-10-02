import mongoose, { Schema, Document } from 'mongoose';

export interface ISettlement extends Document {
	_id: mongoose.Types.ObjectId;
	payment: mongoose.Types.ObjectId;
	order: mongoose.Types.ObjectId;
	creator: mongoose.Types.ObjectId;
	amountGross: number;
	platformFee: number;
	amountNet: number;
	currency: string;
	status: 'pending' | 'processing' | 'settled' | 'failed';
	holdDays?: number;
	holdUntil?: Date;
	holdReason?: string;
	settledAt?: Date;
	settlementRef?: string;
	notes?: string;
	createdAt: Date;
	updatedAt: Date;
}

const SettlementSchema = new Schema<ISettlement>(
	{
		payment: { type: mongoose.Schema.Types.ObjectId, ref: 'Payment', required: true, index: true },
		order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true, index: true },
		creator: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
		amountGross: { type: Number, required: true },
		platformFee: { type: Number, required: true, default: 0 },
		amountNet: { type: Number, required: true },
		currency: { type: String, default: 'INR' },
		status: { type: String, enum: ['pending', 'processing', 'settled', 'failed'], default: 'pending', index: true },
		holdDays: { type: Number, default: 14 },
		holdUntil: { type: Date },
		holdReason: { type: String, default: 'Platform security hold' },
		settledAt: { type: Date },
		settlementRef: { type: String },
		notes: { type: String }
	},
	{ timestamps: true }
);

SettlementSchema.index({ creator: 1, status: 1, createdAt: -1 });

const Settlement = mongoose.model<ISettlement>('Settlement', SettlementSchema);
export default Settlement;



