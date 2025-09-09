import mongoose, { Schema, Document } from 'mongoose';

export interface IForgotPassword extends Document {
  email: string;
  otp: string;
  expiresAt: Date;
  isUsed: boolean;
  attempts: number;
  createdAt: Date;
  updatedAt: Date;
}

const forgotPasswordSchema = new Schema<IForgotPassword>(
  {
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    otp: {
      type: String,
      required: true,
      length: 6,
    },
    expiresAt: {
      type: Date,
      required: true,
      index: { expires: 0 }, // TTL index to automatically delete expired documents
    },
    isUsed: {
      type: Boolean,
      default: false,
    },
    attempts: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
forgotPasswordSchema.index({ email: 1, createdAt: -1 });

export default mongoose.model<IForgotPassword>('ForgotPassword', forgotPasswordSchema);
