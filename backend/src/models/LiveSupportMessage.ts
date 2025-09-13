import mongoose, { Schema, Document } from 'mongoose';

export interface ILiveSupportMessage extends Document {
  _id: mongoose.Types.ObjectId;
  userId?: mongoose.Types.ObjectId;
  userName: string;
  userEmail: string;
  userRole: 'client' | 'creator' | 'admin' | 'brand';
  message: string;
  status: 'pending' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: 'technical' | 'billing' | 'account' | 'general' | 'feature_request' | 'bug_report';
  adminResponse?: string;
  adminId?: mongoose.Types.ObjectId;
  adminName?: string;
  resolvedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  attachments?: {
    filename: string;
    url: string;
    type: string;
    size: number;
  }[];
  isRead: boolean;
  readAt?: Date;
}

const liveSupportMessageSchema = new Schema<ILiveSupportMessage>(
  {
    userId: {
      type: Schema.Types.ObjectId,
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
      type: Schema.Types.ObjectId,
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
  },
  {
    timestamps: true,
  }
);

// Index for efficient queries
liveSupportMessageSchema.index({ status: 1, createdAt: -1 });
liveSupportMessageSchema.index({ userId: 1, createdAt: -1 });
liveSupportMessageSchema.index({ userEmail: 1, createdAt: -1 });
liveSupportMessageSchema.index({ priority: 1, status: 1 });

// Virtual for time since creation
liveSupportMessageSchema.virtual('timeSinceCreation').get(function() {
  return Date.now() - this.createdAt.getTime();
});

// Method to mark as read
liveSupportMessageSchema.methods.markAsRead = function() {
  this.isRead = true;
  this.readAt = new Date();
  return this.save();
};

// Method to update status
liveSupportMessageSchema.methods.updateStatus = function(status: string, adminId?: mongoose.Types.ObjectId, adminName?: string) {
  this.status = status;
  if (adminId) this.adminId = adminId;
  if (adminName) this.adminName = adminName;
  if (status === 'resolved' || status === 'closed') {
    this.resolvedAt = new Date();
  }
  return this.save();
};

// Static method to get support statistics
liveSupportMessageSchema.statics.getSupportStats = async function() {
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

const LiveSupportMessage = mongoose.model<ILiveSupportMessage>('LiveSupportMessage', liveSupportMessageSchema);
export default LiveSupportMessage;
