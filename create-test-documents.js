// Test script to create verification documents for a specific creator
const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/test', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Define schemas (simplified versions)
const creatorVerificationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  pan: {
    documentUrl: String,
    status: { type: String, enum: ['pending', 'verified', 'rejected'], default: 'pending' }
  },
  identity: {
    documentUrl: String,
    status: { type: String, enum: ['pending', 'verified', 'rejected'], default: 'pending' }
  }
});

const CreatorVerification = mongoose.model('CreatorVerification', creatorVerificationSchema);

async function createTestDocuments() {
  try {
    const creatorId = '68bc25fecc2fb5711123f9a0'; // The creator we're testing with
    
    // Check if verification document already exists for this creator
    let verification = await CreatorVerification.findOne({ userId: creatorId });
    
    if (!verification) {
      // Create new verification document
      verification = new CreatorVerification({
        userId: creatorId,
        pan: {
          documentUrl: 'https://example.com/test-pan-document.pdf',
          status: 'pending'
        },
        identity: {
          documentUrl: 'https://example.com/test-identity-document.jpg',
          status: 'pending'
        }
      });
      
      await verification.save();
      console.log('✅ Created new verification document for creator:', creatorId);
    } else {
      // Update existing document with test URLs if they don't exist
      if (!verification.pan?.documentUrl) {
        verification.pan = {
          documentUrl: 'https://example.com/test-pan-document.pdf',
          status: 'pending'
        };
      }
      
      if (!verification.identity?.documentUrl) {
        verification.identity = {
          documentUrl: 'https://example.com/test-identity-document.jpg',
          status: 'pending'
        };
      }
      
      await verification.save();
      console.log('✅ Updated existing verification document for creator:', creatorId);
    }
    
    console.log('📄 Verification document details:');
    console.log('- PAN Document:', verification.pan?.documentUrl || 'Not uploaded');
    console.log('- Identity Document:', verification.identity?.documentUrl || 'Not uploaded');
    console.log('- PAN Status:', verification.pan?.status || 'Not set');
    console.log('- Identity Status:', verification.identity?.status || 'Not set');
    
  } catch (error) {
    console.error('❌ Error creating test documents:', error);
  } finally {
    mongoose.connection.close();
  }
}

createTestDocuments();
