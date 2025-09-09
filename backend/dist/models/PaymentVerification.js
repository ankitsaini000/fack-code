"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importStar(require("mongoose"));
const paymentVerificationSchema = new mongoose_1.Schema({
    user: {
        type: mongoose_1.default.Schema.Types.ObjectId,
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
}, {
    timestamps: true,
});
// Create indexes for faster lookups
paymentVerificationSchema.index({ user: 1, verificationType: 1 });
paymentVerificationSchema.index({ razorpayPaymentId: 1 });
paymentVerificationSchema.index({ status: 1 });
paymentVerificationSchema.index({ createdAt: 1 });
// Create a compound index for user verification type and status
paymentVerificationSchema.index({ user: 1, verificationType: 1, status: 1 });
const PaymentVerification = mongoose_1.default.model('PaymentVerification', paymentVerificationSchema);
exports.default = PaymentVerification;
