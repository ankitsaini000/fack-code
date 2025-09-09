import mongoose, { Schema, Document } from 'mongoose';

export interface ICreatorBankAccount extends Document {
  creatorId: mongoose.Types.ObjectId; // Reference to the creator (User or CreatorProfile)
  accountHolderName: string;
  bankName: string;
  accountNumber: string;
  expiryDate?: string; // Optional for UPI, required for card
  ifscOrSwift?: string; // Optional for UPI, required for card
  branch?: string; // Optional for UPI, required for card
  accountType?: string; // Optional for UPI, required for card
  upiId?: string; // Added for UPI verification
  documentUrl?: string;
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const CreatorBankAccountSchema = new Schema<ICreatorBankAccount>({
  creatorId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  accountHolderName: { type: String, required: true },
  bankName: { type: String, required: true },
  accountNumber: { type: String, required: true },
  expiryDate: { type: String }, // Optional for UPI, required for card
  ifscOrSwift: { type: String }, // Optional for UPI, required for card
  branch: { type: String }, // Optional for UPI, required for card
  accountType: { type: String }, // Optional for UPI, required for card
  upiId: { type: String }, // Added for UPI verification
  documentUrl: { type: String },
  isDefault: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model<ICreatorBankAccount>('CreatorBankAccount', CreatorBankAccountSchema); 