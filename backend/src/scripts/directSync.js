const mongoose = require('mongoose');
require('dotenv').config();

// Define the schema directly in the script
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
  firstName: { type: String, trim: true },
  lastName: { type: String, trim: true },
  username: { type: String, trim: true },
  location: {
    state: String,
    country: String
  },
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
  primaryPlatform: String,
  features: [String],
  searchKeywords: [String],
  isActive: { type: Boolean, default: true },
  lastSyncedAt: { type: Date, default: Date.now },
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

// Pre-save hook to generate search keywords
creatorSearchingDataSchema.pre('save', function(next) {
  const keywords = new Set();
  
  if (this.firstName) keywords.add(this.firstName.toLowerCase());
  if (this.lastName) keywords.add(this.lastName.toLowerCase());
  if (this.username) keywords.add(this.username.toLowerCase());
  if (this.firstName && this.lastName) {
    keywords.add(`${this.firstName} ${this.lastName}`.toLowerCase());
  }
  
  if (this.title) {
    this.title.split(' ').forEach(word => keywords.add(word.toLowerCase()));
  }
  
  if (this.categories) {
    this.categories.forEach(cat => keywords.add(cat.toLowerCase()));
  }
  if (this.subcategories) {
    this.subcategories.forEach(subcat => keywords.add(subcat.toLowerCase()));
  }
  if (this.tags) {
    this.tags.forEach(tag => keywords.add(tag.toLowerCase()));
  }
  
  if (this.location?.state) keywords.add(this.location.state.toLowerCase());
  if (this.location?.country) keywords.add(this.location.country.toLowerCase());
  
  if (this.primaryPlatform) keywords.add(this.primaryPlatform.toLowerCase());
  
  if (this.features) {
    this.features.forEach(feature => {
      feature.split(' ').forEach(word => keywords.add(word.toLowerCase()));
    });
  }
  
  if (this.eventAvailability?.eventTypes) {
    this.eventAvailability.eventTypes.forEach(type => keywords.add(type.toLowerCase()));
  }
  
  this.searchKeywords = Array.from(keywords).filter(keyword => keyword.length > 2);
  next();
});

const CreatorSearchingData = mongoose.model('CreatorSearchingData', creatorSearchingDataSchema);

async function directSync() {
  try {
    // Connect to MongoDB
    const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/xond';
    console.log('Connecting to MongoDB...');
    await mongoose.connect(mongoURI);
    console.log('✅ MongoDB connected successfully');

    // Use the existing CreatorProfile model
    const CreatorProfile = mongoose.model('CreatorProfile');

    // Find published creator profiles
    const publishedProfiles = await CreatorProfile.find({
      status: 'published',
      'publishInfo.isPublished': true
    }).lean();
    
    console.log(`📊 Found ${publishedProfiles.length} published creator profiles`);
    
    if (publishedProfiles.length === 0) {
      console.log('❌ No published profiles found to sync');
      return;
    }

    // Check current search collection data
    const searchDataCount = await CreatorSearchingData.countDocuments();
    console.log(`📋 Current search collection has ${searchDataCount} documents`);

    // Sync each profile
    for (const profile of publishedProfiles) {
      try {
        console.log(`🔄 Syncing profile: ${profile._id} (${profile.personalInfo?.username || 'No username'})`);
        
        // Extract features from all pricing packages
        const features = [];
        if (profile.pricing?.basic?.features) {
          features.push(...profile.pricing.basic.features);
        }
        if (profile.pricing?.standard?.features) {
          features.push(...profile.pricing.standard.features);
        }
        if (profile.pricing?.premium?.features) {
          features.push(...profile.pricing.premium.features);
        }
        
        // Create search data object
        const searchData = {
          creatorProfileId: profile._id,
          userId: profile.userId,
          
          // Personal Info
          firstName: profile.personalInfo?.firstName,
          lastName: profile.personalInfo?.lastName,
          username: profile.personalInfo?.username,
          location: {
            state: profile.personalInfo?.location?.state,
            country: profile.personalInfo?.location?.country
          },
          
          // Professional Info
          title: profile.professionalInfo?.title,
          categories: profile.professionalInfo?.categories || [],
          subcategories: profile.professionalInfo?.subcategories || [],
          tags: profile.professionalInfo?.tags || [],
          eventAvailability: profile.professionalInfo?.eventAvailability ? {
            available: profile.professionalInfo.eventAvailability.available,
            eventTypes: profile.professionalInfo.eventAvailability.eventTypes || [],
            pricing: profile.professionalInfo.eventAvailability.pricing,
            requirements: profile.professionalInfo.eventAvailability.requirements,
            travelWillingness: profile.professionalInfo.eventAvailability.travelWillingness,
            preferredLocations: profile.professionalInfo.eventAvailability.preferredLocations || [],
            leadTime: profile.professionalInfo.eventAvailability.leadTime
          } : undefined,
          
          // Social Media
          primaryPlatform: profile.socialMedia?.primaryPlatform,
          
          // Pricing
          features: features,
          
          // Additional display data
          profileUrl: profile.profileUrl,
          profileImage: profile.personalInfo?.profileImage,
          bio: profile.personalInfo?.bio || profile.descriptionFaq?.briefDescription,
          ratings: {
            average: profile.metrics?.ratings?.average || 0,
            count: profile.metrics?.ratings?.count || 0
          },
          
          // Metadata
          isActive: true,
          lastSyncedAt: new Date()
        };
        
        // Upsert the search data
        const result = await CreatorSearchingData.findOneAndUpdate(
          { creatorProfileId: profile._id },
          searchData,
          { 
            upsert: true, 
            new: true,
            setDefaultsOnInsert: true 
          }
        );
        
        console.log(`✅ Synced: ${profile.personalInfo?.username || profile._id} -> ${result._id}`);
        
      } catch (error) {
        console.error(`❌ Error syncing profile ${profile._id}:`, error.message);
      }
    }

    // Final count
    const finalCount = await CreatorSearchingData.countDocuments();
    console.log(`🎉 Sync completed! Search collection now has ${finalCount} documents`);

  } catch (error) {
    console.error('❌ Error during direct sync:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Database connection closed');
  }
}

directSync().catch(console.error);
