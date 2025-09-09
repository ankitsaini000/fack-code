"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreatorSearchingData = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const creatorSearchingDataSchema = new mongoose_1.default.Schema({
    creatorProfileId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: 'CreatorProfile',
        required: true,
        unique: true
    },
    userId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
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
creatorSearchingDataSchema.pre('save', function (next) {
    var _a, _b, _c;
    // Generate search keywords from various fields
    const keywords = new Set();
    // Add name variations
    if (this.firstName)
        keywords.add(this.firstName.toLowerCase());
    if (this.lastName)
        keywords.add(this.lastName.toLowerCase());
    if (this.username)
        keywords.add(this.username.toLowerCase());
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
    if ((_a = this.location) === null || _a === void 0 ? void 0 : _a.state)
        keywords.add(this.location.state.toLowerCase());
    if ((_b = this.location) === null || _b === void 0 ? void 0 : _b.country)
        keywords.add(this.location.country.toLowerCase());
    // Add platform keywords
    if (this.primaryPlatform)
        keywords.add(this.primaryPlatform.toLowerCase());
    // Add feature keywords
    if (this.features) {
        this.features.forEach(feature => {
            feature.split(' ').forEach(word => keywords.add(word.toLowerCase()));
        });
    }
    // Add event availability keywords
    if ((_c = this.eventAvailability) === null || _c === void 0 ? void 0 : _c.eventTypes) {
        this.eventAvailability.eventTypes.forEach(type => keywords.add(type.toLowerCase()));
    }
    this.searchKeywords = Array.from(keywords).filter(keyword => keyword.length > 2);
    next();
});
exports.CreatorSearchingData = mongoose_1.default.model('CreatorSearchingData', creatorSearchingDataSchema);
