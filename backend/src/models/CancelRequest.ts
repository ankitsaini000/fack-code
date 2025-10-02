import mongoose, { Schema, Document } from 'mongoose';

export interface ICancelRequest extends Document {
  order: mongoose.Types.ObjectId;
  user: mongoose.Types.ObjectId; // User who requested cancellation
  reason: string;
  amount: number;
  method: string;
  notes?: string;
  status: 'pending' | 'approved' | 'rejected';
  adminNotes?: string;
  processedBy?: mongoose.Types.ObjectId; // Admin who processed the request
  processedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const CancelRequestSchema = new Schema<ICancelRequest>(
  {
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
      required: [true, 'Order reference is required']
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User reference is required']
    },
    reason: {
      type: String,
      required: [true, 'Cancellation reason is required']
    },
    amount: {
      type: Number,
      required: [true, 'Refund amount is required'],
      min: [0, 'Refund amount cannot be negative']
    },
    method: {
      type: String,
      required: [true, 'Refund method is required']
    },
    notes: {
      type: String,
      default: ''
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending'
    },
    adminNotes: {
      type: String,
      default: ''
    },
    processedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    processedAt: {
      type: Date
    }
  },
  {
    timestamps: true
  }
);

// Create indexes for better query performance
CancelRequestSchema.index({ order: 1 });
CancelRequestSchema.index({ user: 1 });
CancelRequestSchema.index({ status: 1 });
CancelRequestSchema.index({ createdAt: -1 });

const CancelRequest = mongoose.model<ICancelRequest>('CancelRequest', CancelRequestSchema);

export default CancelRequest;
