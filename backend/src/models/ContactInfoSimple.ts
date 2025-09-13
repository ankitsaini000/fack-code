import mongoose, { Document, Schema } from 'mongoose';

export interface IContactInfoSimple extends Document {
  name: string;
  mobileNumber: string;
  email?: string;
  type: string;
  message?: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

const ContactInfoSimpleSchema: Schema = new Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  mobileNumber: {
    type: String,
    required: [true, 'Mobile number is required'],
    trim: true
  },
  email: {
    type: String,
    trim: true
  },
  type: {
    type: String,
    default: 'schedule_call'
  },
  message: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    default: 'pending'
  }
}, {
  timestamps: true,
  collection: 'contactinfo'
});

export default mongoose.model<IContactInfoSimple>('ContactInfoSimple', ContactInfoSimpleSchema);
