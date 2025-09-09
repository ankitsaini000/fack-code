import mongoose, { Document, Schema } from 'mongoose';

export interface ICreatorPaymentVerification extends Document {
  creator: mongoose.Types.ObjectId;
  verificationType: 'upi' | 'card';
  status: 'pending' | 'verified' | 'failed';
  
  // UPI Data
  upiData?: {
    name: string;
    upiId: string;
    isDefault: boolean;
  };
  
  // Card/Bank Data
  cardData?: {
    accountHolderName: string;
    bankName: string;
    accountNumber: string;
    expiryDate: string;
    branch: string;
    ifscOrSwift: string;
    accountType: 'savings' | 'current' | 'salary' | 'nri';
    isDefault: boolean;
  };
  
  // Razorpay Payment Details
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
  
  // Payment Details
  amount: number;
  currency: string;
  
  // Timestamps
  verifiedAt?: Date;
  verificationNotes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const creatorPaymentVerificationSchema = new Schema<ICreatorPaymentVerification>({
  creator: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  verificationType: {
    type: String,
    enum: ['upi', 'card'],
    required: true
  },
  
  status: {
    type: String,
    enum: ['pending', 'verified', 'failed'],
    default: 'pending'
  },
  
  // UPI Data
  upiData: {
    name: {
      type: String,
      required: function() { return this.verificationType === 'upi'; }
    },
    upiId: {
      type: String,
      required: function() { return this.verificationType === 'upi'; }
    },
    isDefault: {
      type: Boolean,
      default: false
    }
  },
  
  // Card/Bank Data
  cardData: {
    accountHolderName: {
      type: String,
      required: function() { return this.verificationType === 'card'; }
    },
    bankName: {
      type: String,
      required: function() { return this.verificationType === 'card'; }
    },
    accountNumber: {
      type: String,
      required: function() { return this.verificationType === 'card'; }
    },
    expiryDate: {
      type: String,
      required: function() { return this.verificationType === 'card'; }
    },
    branch: {
      type: String,
      required: function() { return this.verificationType === 'card'; }
    },
    ifscOrSwift: {
      type: String,
      required: function() { return this.verificationType === 'card'; }
    },
    accountType: {
      type: String,
      enum: ['savings', 'current', 'salary', 'nri'],
      required: function() { return this.verificationType === 'card'; }
    },
    isDefault: {
      type: Boolean,
      default: false
    }
  },
  
  // Razorpay Payment Details
  razorpayOrderId: {
    type: String,
    required: true,
    unique: true
  },
  
  razorpayPaymentId: {
    type: String,
    required: true,
    unique: true
  },
  
  razorpaySignature: {
    type: String,
    required: true
  },
  
  // Payment Details
  amount: {
    type: Number,
    required: true,
    default: 100 // ₹1 in paise
  },
  
  currency: {
    type: String,
    required: true,
    default: 'INR'
  },
  
  // Verification Details
  verifiedAt: {
    type: Date,
    default: function() { return this.status === 'verified' ? new Date() : undefined; }
  },
  
  verificationNotes: {
    type: String
  }
}, {
  timestamps: true
});

// Indexes for better query performance
creatorPaymentVerificationSchema.index({ creator: 1, verificationType: 1 });
creatorPaymentVerificationSchema.index({ razorpayPaymentId: 1 }, { unique: true });
creatorPaymentVerificationSchema.index({ razorpayOrderId: 1 }, { unique: true });
creatorPaymentVerificationSchema.index({ status: 1 });
creatorPaymentVerificationSchema.index({ createdAt: -1 });

// Pre-save middleware to set verifiedAt when status changes to verified
creatorPaymentVerificationSchema.pre('save', function(next) {
  if (this.isModified('status') && this.status === 'verified' && !this.verifiedAt) {
    this.verifiedAt = new Date();
  }
  next();
});

export default mongoose.model<ICreatorPaymentVerification>('CreatorPaymentVerification', creatorPaymentVerificationSchema);

