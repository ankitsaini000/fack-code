import mongoose, { Schema, Document } from 'mongoose';

export interface IPaymentVerification extends Document {
  _id: mongoose.Types.ObjectId;
  user: mongoose.Types.ObjectId;
  verificationType: 'upi' | 'bank_account';
  status: 'pending' | 'verified' | 'failed';
  
  // UPI Verification Fields
  upiData?: {
    name: string;
    upiId: string;
    isDefault: boolean;
  };
  
  // Bank Account Verification Fields
  bankData?: {
    accountHolderName: string;
    bankName: string;
    accountNumber: string;
    ifscOrSwift: string;
    branch: string;
    accountType: string;
    isDefault: boolean;
  };
  
  // Razorpay Payment Details
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
  amount: number;
  currency: string;
  
  // Verification Details
  verifiedAt?: Date;
  verificationNotes?: string;
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
}

const paymentVerificationSchema = new Schema<IPaymentVerification>(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    verificationType: {
      type: String,
      required: true,
      enum: ['upi', 'bank_account'],
    },
    status: {
      type: String,
      required: true,
      enum: ['pending', 'verified', 'failed'],
      default: 'pending',
    },
    
    // UPI Verification Fields
    upiData: {
      name: String,
      upiId: String,
      isDefault: {
        type: Boolean,
        default: false,
      },
    },
    
    // Bank Account Verification Fields
    bankData: {
      accountHolderName: String,
      bankName: String,
      accountNumber: String,
      ifscOrSwift: String,
      branch: String,
      accountType: String,
      isDefault: {
        type: Boolean,
        default: false,
      },
    },
    
    // Razorpay Payment Details
    razorpayOrderId: {
      type: String,
      required: true,
    },
    razorpayPaymentId: {
      type: String,
      required: true,
      unique: true,
    },
    razorpaySignature: {
      type: String,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      default: 100, // ₹1 in paise
    },
    currency: {
      type: String,
      required: true,
      default: 'INR',
    },
    
    // Verification Details
    verifiedAt: Date,
    verificationNotes: String,
  },
  {
    timestamps: true,
  }
);

// Create indexes for faster lookups
paymentVerificationSchema.index({ user: 1, verificationType: 1 });
paymentVerificationSchema.index({ razorpayPaymentId: 1 });
paymentVerificationSchema.index({ status: 1 });
paymentVerificationSchema.index({ createdAt: 1 });

// Create a compound index for user verification type and status
paymentVerificationSchema.index({ user: 1, verificationType: 1, status: 1 });

const PaymentVerification = mongoose.model<IPaymentVerification>('PaymentVerification', paymentVerificationSchema);
export default PaymentVerification; 