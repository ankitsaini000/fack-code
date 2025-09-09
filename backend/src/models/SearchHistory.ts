import mongoose from 'mongoose';

export interface ISearchHistory extends mongoose.Document {
  userId: mongoose.Types.ObjectId;
  brandId?: mongoose.Types.ObjectId;
  query: string;
  searchType: 'text' | 'category' | 'tag' | 'contentType';
  filters?: {
    category?: string;
    tags?: string[];
    contentTypes?: string[];
    platform?: string;
    priceMin?: number;
    priceMax?: number;
    followersMin?: number;
    followersMax?: number;
    location?: {
      city?: string;
      state?: string;
      country?: string;
    };
    rating?: number;
    verifiedOnly?: boolean;
  };
  resultsCount?: number;
  clickedCreators?: mongoose.Types.ObjectId[];
  viewedCreators?: mongoose.Types.ObjectId[];
  savedCreators?: mongoose.Types.ObjectId[];
  sessionId?: string;
  userAgent?: string;
  ipAddress?: string;
  deviceType?: 'mobile' | 'desktop' | 'tablet';
  searchDuration?: number; // Time spent on search results
  scrollDepth?: number; // How far user scrolled
  filtersApplied?: number; // Number of filters used
  searchSuccess?: {
    satisfaction: number; // 1-5 rating
    relevance: number; // 1-5 rating
    foundWhatLookingFor: boolean;
  };
  searchContext?: {
    previousSearches?: string[];
    relatedQueries?: string[];
    searchIntent?: 'exploration' | 'specific' | 'comparison' | 'discovery';
  };
  createdAt: Date;
  updatedAt: Date;
}

const searchHistorySchema = new mongoose.Schema<ISearchHistory>(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    brandId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      index: true
    },
    query: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
      index: true
    },
    searchType: {
      type: String,
      enum: ['text', 'category', 'tag', 'contentType'],
      default: 'text',
      required: true,
      index: true
    },
    filters: {
      category: String,
      tags: [String],
      contentTypes: [String],
      platform: String,
      priceMin: Number,
      priceMax: Number,
      followersMin: Number,
      followersMax: Number,
      location: {
        city: String,
        state: String,
        country: String
      },
      rating: Number,
      verifiedOnly: Boolean
    },
    resultsCount: {
      type: Number,
      default: 0,
      index: true
    },
    clickedCreators: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'CreatorProfile'
    }],
    viewedCreators: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'CreatorProfile'
    }],
    savedCreators: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'CreatorProfile'
    }],
    sessionId: String,
    userAgent: String,
    ipAddress: String,
    deviceType: {
      type: String,
      enum: ['mobile', 'desktop', 'tablet'],
      default: 'desktop'
    },
    searchDuration: Number,
    scrollDepth: Number,
    filtersApplied: Number,
    searchSuccess: {
      satisfaction: {
        type: Number,
        min: 1,
        max: 5
      },
      relevance: {
        type: Number,
        min: 1,
        max: 5
      },
      foundWhatLookingFor: Boolean
    },
    searchContext: {
      previousSearches: [String],
      relatedQueries: [String],
      searchIntent: {
        type: String,
        enum: ['exploration', 'specific', 'comparison', 'discovery'],
        default: 'exploration'
      }
    }
  },
  {
    timestamps: true
  }
);

// Enhanced indexes for better query performance
searchHistorySchema.index({ userId: 1, createdAt: -1 });
searchHistorySchema.index({ brandId: 1, createdAt: -1 });
searchHistorySchema.index({ query: 1, searchType: 1 });
searchHistorySchema.index({ createdAt: -1 });
searchHistorySchema.index({ 'filters.category': 1, createdAt: -1 });
searchHistorySchema.index({ 'filters.tags': 1, createdAt: -1 });
searchHistorySchema.index({ 'filters.contentTypes': 1, createdAt: -1 });
searchHistorySchema.index({ 'searchContext.searchIntent': 1, createdAt: -1 });

// Compound indexes for analytics
searchHistorySchema.index({ userId: 1, searchType: 1, createdAt: -1 });
searchHistorySchema.index({ userId: 1, 'filters.category': 1, createdAt: -1 });
searchHistorySchema.index({ userId: 1, 'searchContext.searchIntent': 1, createdAt: -1 });

// Text index for query analysis
searchHistorySchema.index({ query: 'text' });

// TTL index for old search history (optional - keep for 2 years)
searchHistorySchema.index({ createdAt: 1 }, { expireAfterSeconds: 63072000 });

export default mongoose.model<ISearchHistory>('SearchHistory', searchHistorySchema);
