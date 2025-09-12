import mongoose, { Document, Schema } from 'mongoose';

export interface IContactForm extends Document {
  name: string;
  email: string;
  phone?: string;
  category: 'general' | 'support' | 'billing' | 'partnership' | 'security' | 'feedback';
  subject: string;
  message: string;
  status: 'new' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  assignedTo?: string;
  response?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ContactFormSchema: Schema = new Schema({
  name: { 
    type: String, 
    required: true, 
    trim: true, 
    minlength: 2, 
    maxlength: 100 
  },
  email: { 
    type: String, 
    required: true, 
    trim: true, 
    lowercase: true, 
    match: /^\S+@\S+\.\S+$/ 
  },
  phone: { 
    type: String, 
    trim: true, 
    match: /^[\+]?[1-9][\d]{0,15}$/ 
  },
  category: {
    type: String,
    enum: ['general', 'support', 'billing', 'partnership', 'security', 'feedback'],
    required: true,
    default: 'general'
  },
  subject: { 
    type: String, 
    required: true, 
    trim: true, 
    minlength: 5, 
    maxlength: 200 
  },
  message: { 
    type: String, 
    required: true, 
    trim: true, 
    minlength: 10, 
    maxlength: 2000 
  },
  status: {
    type: String,
    enum: ['new', 'in_progress', 'resolved', 'closed'],
    default: 'new'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  assignedTo: {
    type: String,
    trim: true
  },
  response: {
    type: String,
    trim: true,
    maxlength: 2000
  }
}, { 
  timestamps: true 
});

// Index for better query performance
ContactFormSchema.index({ email: 1, createdAt: -1 });
ContactFormSchema.index({ status: 1, priority: 1 });
ContactFormSchema.index({ category: 1 });

const ContactForm = mongoose.model<IContactForm>('ContactForm', ContactFormSchema);

export default ContactForm;
