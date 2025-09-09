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
const creatorPaymentVerificationSchema = new mongoose_1.Schema({
    creator: {
        type: mongoose_1.Schema.Types.ObjectId,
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
            required: function () { return this.verificationType === 'upi'; }
        },
        upiId: {
            type: String,
            required: function () { return this.verificationType === 'upi'; }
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
            required: function () { return this.verificationType === 'card'; }
        },
        bankName: {
            type: String,
            required: function () { return this.verificationType === 'card'; }
        },
        accountNumber: {
            type: String,
            required: function () { return this.verificationType === 'card'; }
        },
        expiryDate: {
            type: String,
            required: function () { return this.verificationType === 'card'; }
        },
        branch: {
            type: String,
            required: function () { return this.verificationType === 'card'; }
        },
        ifscOrSwift: {
            type: String,
            required: function () { return this.verificationType === 'card'; }
        },
        accountType: {
            type: String,
            enum: ['savings', 'current', 'salary', 'nri'],
            required: function () { return this.verificationType === 'card'; }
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
        default: function () { return this.status === 'verified' ? new Date() : undefined; }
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
creatorPaymentVerificationSchema.pre('save', function (next) {
    if (this.isModified('status') && this.status === 'verified' && !this.verifiedAt) {
        this.verifiedAt = new Date();
    }
    next();
});
exports.default = mongoose_1.default.model('CreatorPaymentVerification', creatorPaymentVerificationSchema);
