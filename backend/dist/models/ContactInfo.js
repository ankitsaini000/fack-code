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
const ContactInfoSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true,
        minlength: [2, 'Name must be at least 2 characters long'],
        maxlength: [100, 'Name cannot exceed 100 characters']
    },
    mobileNumber: {
        type: String,
        required: [true, 'Mobile number is required'],
        trim: true,
        validate: {
            validator: function (v) {
                // Basic phone number validation - allows international formats
                return /^[\+]?[1-9][\d]{0,15}$/.test(v.replace(/\s/g, ''));
            },
            message: 'Please enter a valid mobile number'
        }
    },
    email: {
        type: String,
        trim: true,
        lowercase: true,
        validate: {
            validator: function (v) {
                if (!v)
                    return true; // Email is optional
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
            },
            message: 'Please enter a valid email address'
        }
    },
    type: {
        type: String,
        required: [true, 'Contact type is required'],
        enum: {
            values: ['schedule_call', 'general_inquiry', 'support', 'partnership', 'feedback'],
            message: 'Invalid contact type'
        },
        default: 'general_inquiry'
    },
    message: {
        type: String,
        trim: true,
        maxlength: [1000, 'Message cannot exceed 1000 characters']
    },
    status: {
        type: String,
        required: true,
        enum: {
            values: ['pending', 'contacted', 'scheduled', 'completed', 'cancelled'],
            message: 'Invalid status'
        },
        default: 'pending'
    },
    scheduledDate: {
        type: Date,
        validate: {
            validator: function (v) {
                if (!v)
                    return true; // Scheduled date is optional
                return v > new Date();
            },
            message: 'Scheduled date must be in the future'
        }
    },
    notes: {
        type: String,
        trim: true,
        maxlength: [500, 'Notes cannot exceed 500 characters']
    }
}, {
    timestamps: true,
    collection: 'contactinfo'
});
// Index for better query performance
ContactInfoSchema.index({ type: 1, status: 1 });
ContactInfoSchema.index({ createdAt: -1 });
ContactInfoSchema.index({ mobileNumber: 1 });
// Virtual for formatted mobile number
ContactInfoSchema.virtual('formattedMobileNumber').get(function () {
    const number = this.mobileNumber.replace(/\s/g, '');
    if (number.startsWith('+')) {
        return number;
    }
    return `+${number}`;
});
// Ensure virtual fields are serialized
ContactInfoSchema.set('toJSON', { virtuals: true });
ContactInfoSchema.set('toObject', { virtuals: true });
// Pre-save middleware to clean up data
ContactInfoSchema.pre('save', function (next) {
    // Clean up mobile number
    if (this.mobileNumber) {
        this.mobileNumber = this.mobileNumber.replace(/\s/g, '');
    }
    // Clean up name
    if (this.name) {
        this.name = this.name.trim();
    }
    next();
});
exports.default = mongoose_1.default.model('ContactInfo', ContactInfoSchema);
