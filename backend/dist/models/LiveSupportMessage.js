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
const liveSupportMessageSchema = new mongoose_1.Schema({
    userId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'User',
        required: false, // Optional for guest users
    },
    userName: {
        type: String,
        required: [true, 'User name is required'],
        trim: true,
    },
    userEmail: {
        type: String,
        required: [true, 'User email is required'],
        lowercase: true,
        trim: true,
    },
    userRole: {
        type: String,
        enum: ['client', 'creator', 'admin', 'brand'],
        required: [true, 'User role is required'],
    },
    message: {
        type: String,
        required: [true, 'Message is required'],
        trim: true,
        maxlength: [5000, 'Message cannot exceed 5000 characters'],
    },
    status: {
        type: String,
        enum: ['pending', 'in_progress', 'resolved', 'closed'],
        default: 'pending',
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high', 'urgent'],
        default: 'medium',
    },
    category: {
        type: String,
        enum: ['technical', 'billing', 'account', 'general', 'feature_request', 'bug_report'],
        default: 'general',
    },
    adminResponse: {
        type: String,
        trim: true,
        maxlength: [5000, 'Admin response cannot exceed 5000 characters'],
    },
    adminId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'User',
    },
    adminName: {
        type: String,
        trim: true,
    },
    resolvedAt: {
        type: Date,
    },
    attachments: [{
            filename: String,
            url: String,
            type: String,
            size: Number,
        }],
    isRead: {
        type: Boolean,
        default: false,
    },
    readAt: {
        type: Date,
    },
}, {
    timestamps: true,
});
// Index for efficient queries
liveSupportMessageSchema.index({ status: 1, createdAt: -1 });
liveSupportMessageSchema.index({ userId: 1, createdAt: -1 });
liveSupportMessageSchema.index({ userEmail: 1, createdAt: -1 });
liveSupportMessageSchema.index({ priority: 1, status: 1 });
// Virtual for time since creation
liveSupportMessageSchema.virtual('timeSinceCreation').get(function () {
    return Date.now() - this.createdAt.getTime();
});
// Method to mark as read
liveSupportMessageSchema.methods.markAsRead = function () {
    this.isRead = true;
    this.readAt = new Date();
    return this.save();
};
// Method to update status
liveSupportMessageSchema.methods.updateStatus = function (status, adminId, adminName) {
    this.status = status;
    if (adminId)
        this.adminId = adminId;
    if (adminName)
        this.adminName = adminName;
    if (status === 'resolved' || status === 'closed') {
        this.resolvedAt = new Date();
    }
    return this.save();
};
// Static method to get support statistics
liveSupportMessageSchema.statics.getSupportStats = async function () {
    const stats = await this.aggregate([
        {
            $group: {
                _id: '$status',
                count: { $sum: 1 }
            }
        }
    ]);
    const priorityStats = await this.aggregate([
        {
            $group: {
                _id: '$priority',
                count: { $sum: 1 }
            }
        }
    ]);
    const categoryStats = await this.aggregate([
        {
            $group: {
                _id: '$category',
                count: { $sum: 1 }
            }
        }
    ]);
    return {
        status: stats,
        priority: priorityStats,
        category: categoryStats,
    };
};
const LiveSupportMessage = mongoose_1.default.model('LiveSupportMessage', liveSupportMessageSchema);
exports.default = LiveSupportMessage;
