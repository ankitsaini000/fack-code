const mongoose = require('mongoose');

const caseStudySchema = new mongoose.Schema({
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
  industry: {
    type: String,
    trim: true,
    maxlength: 100
  },
  clientName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  projectDuration: {
    type: String,
    trim: true,
    maxlength: 100
  },
  budget: {
    type: String,
    trim: true,
    maxlength: 100
  },
  results: {
    type: String,
    trim: true
  },
  challenges: {
    type: String,
    trim: true
  },
  solutions: {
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
caseStudySchema.index({ title: 'text', description: 'text', content: 'text', tags: 'text' });
caseStudySchema.index({ industry: 1 });
caseStudySchema.index({ status: 1 });
caseStudySchema.index({ featured: 1 });
caseStudySchema.index({ createdBy: 1 });
caseStudySchema.index({ createdAt: -1 });

module.exports = mongoose.model('CaseStudy', caseStudySchema);
