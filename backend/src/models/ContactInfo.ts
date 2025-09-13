import mongoose, { Document, Schema } from 'mongoose';

export interface IContactInfo extends Document {
  name: string;
  mobileNumber: string;
  email?: string;
  type: 'schedule_call' | 'general_inquiry' | 'support' | 'partnership' | 'feedback';
  message?: string;
  status: 'pending' | 'contacted' | 'scheduled' | 'completed' | 'cancelled';
  scheduledDate?: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ContactInfoSchema: Schema = new Schema({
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
      validator: function(v: string) {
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
      validator: function(v: string) {
        if (!v) return true; // Email is optional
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
      validator: function(v: Date) {
        if (!v) return true; // Scheduled date is optional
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
ContactInfoSchema.virtual('formattedMobileNumber').get(function() {
  const number = (this.mobileNumber as string).replace(/\s/g, '');
  if (number.startsWith('+')) {
    return number;
  }
  return `+${number}`;
});

// Ensure virtual fields are serialized
ContactInfoSchema.set('toJSON', { virtuals: true });
ContactInfoSchema.set('toObject', { virtuals: true });

// Pre-save middleware to clean up data
ContactInfoSchema.pre('save', function(next) {
  // Clean up mobile number
  if (this.mobileNumber) {
    this.mobileNumber = (this.mobileNumber as string).replace(/\s/g, '');
  }
  
  // Clean up name
  if (this.name) {
    this.name = (this.name as string).trim();
  }
  
  next();
});

export default mongoose.model<IContactInfo>('ContactInfo', ContactInfoSchema);
