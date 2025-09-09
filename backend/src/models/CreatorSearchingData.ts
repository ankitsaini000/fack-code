import mongoose from 'mongoose';

const creatorSearchingDataSchema = new mongoose.Schema({
  creatorProfileId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'CreatorProfile',
    required: true,
    unique: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Personal Info (for searching)
  firstName: { type: String, trim: true },
  lastName: { type: String, trim: true },
  username: { type: String, trim: true },
  location: {
    state: String,
    country: String
  },
  
  // Professional Info (for searching)
  title: String,
  categories: [String],
  subcategories: [String],
  tags: [String],
  eventAvailability: {
    available: Boolean,
    eventTypes: [String],
    pricing: String,
    requirements: String,
    travelWillingness: Boolean,
    preferredLocations: [String],
    leadTime: Number
  },
  
  // Social Media (for searching)
  primaryPlatform: String,
  
  // Pricing (for searching)
  features: [String], // Combined features from all pricing packages
  
  // Additional searchable fields for better search experience
  searchKeywords: [String], // Auto-generated keywords for search optimization
  
  // Status and metadata
  isActive: { type: Boolean, default: true },
  lastSyncedAt: { type: Date, default: Date.now },
  
  // Copy key profile data for search results display
  profileUrl: String,
  profileImage: String,
  bio: String,
  ratings: {
    average: { type: Number, default: 0 },
    count: { type: Number, default: 0 }
  },
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});

// Create text indexes for search optimization
creatorSearchingDataSchema.index({
  firstName: 'text',
  lastName: 'text',
  username: 'text',
  title: 'text',
  categories: 'text',
  subcategories: 'text',
  tags: 'text',
  'location.state': 'text',
  'location.country': 'text',
  primaryPlatform: 'text',
  features: 'text',
  searchKeywords: 'text',
  bio: 'text'
});

// Create additional indexes for filtering
creatorSearchingDataSchema.index({ categories: 1 });
creatorSearchingDataSchema.index({ tags: 1 });
creatorSearchingDataSchema.index({ primaryPlatform: 1 });
creatorSearchingDataSchema.index({ 'ratings.average': 1 });
creatorSearchingDataSchema.index({ isActive: 1 });
creatorSearchingDataSchema.index({ creatorProfileId: 1 });
creatorSearchingDataSchema.index({ userId: 1 });

// Pre-save hook to generate search keywords
creatorSearchingDataSchema.pre('save', function(next) {
  // Generate search keywords from various fields
  const keywords = new Set<string>();
  
  // Add name variations
  if (this.firstName) keywords.add(this.firstName.toLowerCase());
  if (this.lastName) keywords.add(this.lastName.toLowerCase());
  if (this.username) keywords.add(this.username.toLowerCase());
  if (this.firstName && this.lastName) {
    keywords.add(`${this.firstName} ${this.lastName}`.toLowerCase());
  }
  
  // Add professional info keywords
  if (this.title) {
    this.title.split(' ').forEach(word => keywords.add(word.toLowerCase()));
  }
  
  // Add categories and tags
  if (this.categories) {
    this.categories.forEach(cat => keywords.add(cat.toLowerCase()));
  }
  if (this.subcategories) {
    this.subcategories.forEach(subcat => keywords.add(subcat.toLowerCase()));
  }
  if (this.tags) {
    this.tags.forEach(tag => keywords.add(tag.toLowerCase()));
  }
  
  // Add location keywords
  if (this.location?.state) keywords.add(this.location.state.toLowerCase());
  if (this.location?.country) keywords.add(this.location.country.toLowerCase());
  
  // Add platform keywords
  if (this.primaryPlatform) keywords.add(this.primaryPlatform.toLowerCase());
  
  // Add feature keywords
  if (this.features) {
    this.features.forEach(feature => {
      feature.split(' ').forEach(word => keywords.add(word.toLowerCase()));
    });
  }
  
  // Add event availability keywords
  if (this.eventAvailability?.eventTypes) {
    this.eventAvailability.eventTypes.forEach(type => keywords.add(type.toLowerCase()));
  }
  
  this.searchKeywords = Array.from(keywords).filter(keyword => keyword.length > 2);
  next();
});

export interface ICreatorSearchingData extends mongoose.Document {
  creatorProfileId: mongoose.Schema.Types.ObjectId;
  userId: mongoose.Schema.Types.ObjectId;
  firstName?: string;
  lastName?: string;
  username?: string;
  location?: {
    state?: string;
    country?: string;
  };
  title?: string;
  categories?: string[];
  subcategories?: string[];
  tags?: string[];
  eventAvailability?: {
    available?: boolean;
    eventTypes?: string[];
    pricing?: string;
    requirements?: string;
    travelWillingness?: boolean;
    preferredLocations?: string[];
    leadTime?: number;
  };
  primaryPlatform?: string;
  features?: string[];
  searchKeywords?: string[];
  isActive: boolean;
  lastSyncedAt: Date;
  profileUrl?: string;
  profileImage?: string;
  bio?: string;
  ratings: {
    average: number;
    count: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

export const CreatorSearchingData = mongoose.model<ICreatorSearchingData>('CreatorSearchingData', creatorSearchingDataSchema);
