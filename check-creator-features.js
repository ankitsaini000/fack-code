// Script to check if creator profiles have features in the database
const mongoose = require('mongoose');

// Connect to MongoDB (adjust connection string as needed)
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/your-database-name';

async function checkCreatorFeatures() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');
    
    // Import the CreatorProfile model
    const { CreatorProfile } = require('./backend/src/models/CreatorProfile');
    
    // Find creators with pricing data
    const creators = await CreatorProfile.find({
      'pricing.basic.features': { $exists: true, $ne: [] }
    }).select('personalInfo.username pricing');
    
    console.log(`Found ${creators.length} creators with features in basic package`);
    
    creators.forEach((creator, index) => {
      console.log(`\n--- Creator ${index + 1} ---`);
      console.log('Username:', creator.personalInfo?.username);
      console.log('Basic Features:', creator.pricing?.basic?.features);
      console.log('Standard Features:', creator.pricing?.standard?.features);
      console.log('Premium Features:', creator.pricing?.premium?.features);
    });
    
    // Also check for creators without features
    const creatorsWithoutFeatures = await CreatorProfile.find({
      $or: [
        { 'pricing.basic.features': { $exists: false } },
        { 'pricing.basic.features': { $size: 0 } }
      ]
    }).select('personalInfo.username pricing');
    
    console.log(`\nFound ${creatorsWithoutFeatures.length} creators without features in basic package`);
    
    if (creatorsWithoutFeatures.length > 0) {
      console.log('\n--- Creators without features ---');
      creatorsWithoutFeatures.slice(0, 5).forEach((creator, index) => {
        console.log(`${index + 1}. Username: ${creator.personalInfo?.username}`);
        console.log(`   Basic package exists: ${!!creator.pricing?.basic}`);
        console.log(`   Basic features: ${creator.pricing?.basic?.features || 'none'}`);
      });
    }
    
  } catch (error) {
    console.error('Error checking creator features:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

// Run the check
checkCreatorFeatures();

