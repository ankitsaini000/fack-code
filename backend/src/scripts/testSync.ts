import mongoose from 'mongoose';
import { CreatorProfile } from '../models/CreatorProfile';
import { CreatorSearchingData } from '../models/CreatorSearchingData';
import { CreatorSearchService } from '../services/creatorSearchService';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

async function testSync() {
  try {
    // Connect to MongoDB
    const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/xond';
    console.log('Connecting to MongoDB...');
    await mongoose.connect(mongoURI);
    console.log('✅ MongoDB connected successfully');

    // Check for published creator profiles
    const publishedProfiles = await CreatorProfile.find({
      status: 'published',
      'publishInfo.isPublished': true
    }).select('_id personalInfo.username').lean();
    
    console.log(`📊 Found ${publishedProfiles.length} published creator profiles`);
    
    if (publishedProfiles.length === 0) {
      console.log('❌ No published profiles found to sync');
      return;
    }

    // Show some profile info
    publishedProfiles.forEach((profile, index) => {
      console.log(`${index + 1}. Profile ID: ${profile._id}, Username: ${profile.personalInfo?.username || 'No username'}`);
    });

    // Check current search collection data
    const searchDataCount = await CreatorSearchingData.countDocuments();
    console.log(`📋 Current search collection has ${searchDataCount} documents`);

    // Sync the first profile as a test
    if (publishedProfiles.length > 0) {
      const testProfile = publishedProfiles[0];
      console.log(`🔄 Testing sync for profile: ${testProfile._id}`);
      
      await CreatorSearchService.syncCreatorToSearchData(testProfile._id.toString());
      
      console.log('✅ Test sync completed successfully');
      
      // Check if data was added
      const searchDataAfter = await CreatorSearchingData.countDocuments();
      console.log(`📋 Search collection now has ${searchDataAfter} documents`);
      
      // Show the synced data
      const syncedData = await CreatorSearchingData.findOne({
        creatorProfileId: testProfile._id
      }).lean();
      
      if (syncedData) {
        console.log('🎯 Synced data preview:', {
          username: syncedData.username,
          firstName: syncedData.firstName,
          lastName: syncedData.lastName,
          categories: syncedData.categories,
          tags: syncedData.tags,
          primaryPlatform: syncedData.primaryPlatform
        });
      } else {
        console.log('❌ No synced data found');
      }
    }

  } catch (error) {
    console.error('❌ Error during test sync:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Database connection closed');
  }
}

testSync().catch(console.error);
