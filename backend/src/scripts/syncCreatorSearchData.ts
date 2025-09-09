#!/usr/bin/env node

/**
 * Script to sync all published creator profiles to the search collection
 * This should be run after deploying the new search functionality
 */

import mongoose from 'mongoose';
import { CreatorSearchService } from '../services/creatorSearchService';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

async function connectDB() {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/xond';
    await mongoose.connect(mongoURI);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
}

async function syncAllCreators() {
  try {
    console.log('Starting sync of all published creator profiles to search collection...');
    
    await CreatorSearchService.syncAllPublishedCreators();
    
    console.log('Successfully completed sync of all published creator profiles!');
  } catch (error) {
    console.error('Error during sync:', error);
    throw error;
  }
}

async function main() {
  try {
    await connectDB();
    await syncAllCreators();
    console.log('Sync script completed successfully');
  } catch (error) {
    console.error('Script failed:', error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log('Database connection closed');
  }
}

// Run the script if called directly
if (require.main === module) {
  main().catch(error => {
    console.error('Unhandled error:', error);
    process.exit(1);
  });
}

export { main as syncCreatorSearchData };
