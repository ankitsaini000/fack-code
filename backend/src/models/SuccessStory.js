const mongoose = require('mongoose');

const successStorySchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  description: {
    type: String,
    required: true,
    trim: true,
    maxlength: 1000
  },
  content: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  clientName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  clientRole: {
    type: String,
    trim: true,
    maxlength: 100
  },
  company: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  industry: {
    type: String,
    trim: true,
    maxlength: 100
  },
  projectType: {
    type: String,
    trim: true,
    maxlength: 100
  },
  duration: {
    type: String,
    trim: true,
    maxlength: 100
  },
  results: {
    type: String,
    trim: true
  },
  metrics: {
    type: String,
    trim: true
  },
  testimonial: {
    type: String,
    trim: true
  },
  images: [{
    type: String
  }],
  featuredImage: {
    type: String
  },
  tags: [{
    type: String,
    trim: true,
    maxlength: 50
  }],
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'draft'
  },
  featured: {
    type: Boolean,
    default: false
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Index for better query performance
successStorySchema.index({ title: 'text', description: 'text', content: 'text', tags: 'text' });
successStorySchema.index({ category: 1 });
successStorySchema.index({ status: 1 });
successStorySchema.index({ featured: 1 });
successStorySchema.index({ createdBy: 1 });
successStorySchema.index({ createdAt: -1 });
successStorySchema.index({ company: 1 });
successStorySchema.index({ industry: 1 });

module.exports = mongoose.model('SuccessStory', successStorySchema);
