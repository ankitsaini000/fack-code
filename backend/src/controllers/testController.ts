import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import { CreatorSearchService } from '../services/creatorSearchService';
import { CreatorProfile } from '../models/CreatorProfile';
import { CreatorSearchingData } from '../models/CreatorSearchingData';

/**
 * @desc    Test endpoint to sync creators to search collection (no auth required for testing)
 * @route   POST /api/test/sync-creators
 * @access  Public (for testing only)
 */
export const testSyncCreators = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  try {
    console.log('🧪 Test sync endpoint called');
    
    // Get counts before sync
    const publishedCount = await CreatorProfile.countDocuments({
      status: 'published',
      'publishInfo.isPublished': true
    });
    
    const beforeSyncCount = await CreatorSearchingData.countDocuments();
    
    console.log(`📊 Found ${publishedCount} published creators`);
    console.log(`📋 Search collection has ${beforeSyncCount} documents before sync`);
    
    if (publishedCount === 0) {
      res.status(200).json({
        success: true,
        message: 'No published creators found',
        data: {
          publishedCreators: 0,
          searchCollectionBefore: beforeSyncCount,
          searchCollectionAfter: beforeSyncCount
        }
      });
      return;
    }
    
    // Get a sample of published creators
    const sampleCreators = await CreatorProfile.find({
      status: 'published',
      'publishInfo.isPublished': true
    }).select('_id personalInfo.username personalInfo.firstName personalInfo.lastName').limit(5).lean();
    
    console.log('📝 Sample published creators:');
    sampleCreators.forEach((creator, index) => {
      console.log(`${index + 1}. ID: ${creator._id}, Username: ${creator.personalInfo?.username || 'No username'}, Name: ${creator.personalInfo?.firstName} ${creator.personalInfo?.lastName}`);
    });
    
    // Try to sync the first creator as a test
    if (sampleCreators.length > 0) {
      const testCreator = sampleCreators[0];
      console.log(`🔄 Testing sync for: ${testCreator._id}`);
      
      try {
        await CreatorSearchService.syncCreatorToSearchData(testCreator._id.toString());
        console.log('✅ Test sync successful');
        
        // Check if it was actually synced
        const syncedData = await CreatorSearchingData.findOne({
          creatorProfileId: testCreator._id
        }).lean();
        
        if (syncedData) {
          console.log('🎯 Found synced data:', {
            username: syncedData.username,
            firstName: syncedData.firstName,
            lastName: syncedData.lastName,
            categories: syncedData.categories,
            tags: syncedData.tags
          });
        } else {
          console.log('❌ No synced data found after sync attempt');
        }
        
        const afterSyncCount = await CreatorSearchingData.countDocuments();
        
        res.status(200).json({
          success: true,
          message: 'Test sync completed successfully',
          data: {
            publishedCreators: publishedCount,
            searchCollectionBefore: beforeSyncCount,
            searchCollectionAfter: afterSyncCount,
            testCreator: {
              id: testCreator._id,
              username: testCreator.personalInfo?.username,
              synced: !!syncedData
            },
            syncedData: syncedData ? {
              username: syncedData.username,
              firstName: syncedData.firstName,
              lastName: syncedData.lastName,
              categories: syncedData.categories?.length || 0,
              tags: syncedData.tags?.length || 0,
              lastSyncedAt: syncedData.lastSyncedAt
            } : null
          }
        });
        return;
        
      } catch (syncError) {
        console.error('❌ Sync failed:', syncError);
        res.status(500).json({
          success: false,
          message: 'Sync failed',
          error: syncError instanceof Error ? syncError.message : 'Unknown sync error',
          data: {
            publishedCreators: publishedCount,
            searchCollectionBefore: beforeSyncCount
          }
        });
        return;
      }
    }
    
  } catch (error) {
    console.error('❌ Test endpoint error:', error);
    res.status(500).json({
      success: false,
      message: 'Test failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

/**
 * @desc    Test endpoint to check search collection status
 * @route   GET /api/test/search-status
 * @access  Public (for testing only)
 */
export const testSearchStatus = asyncHandler(async (req: Request, res: Response) => {
  try {
    console.log('🔍 Checking search collection status');
    
    const publishedCount = await CreatorProfile.countDocuments({
      status: 'published',
      'publishInfo.isPublished': true
    });
    
    const searchCount = await CreatorSearchingData.countDocuments();
    const activeSearchCount = await CreatorSearchingData.countDocuments({ isActive: true });
    
    // Get some sample data
    const sampleSearchData = await CreatorSearchingData.find()
      .select('username firstName lastName categories tags primaryPlatform lastSyncedAt creatorProfileId')
      .limit(3)
      .lean();
    
    const samplePublishedData = await CreatorProfile.find({
      status: 'published',
      'publishInfo.isPublished': true
    })
    .select('_id personalInfo.username personalInfo.firstName personalInfo.lastName professionalInfo.categories')
    .limit(3)
    .lean();
    
    res.status(200).json({
      success: true,
      data: {
        publishedCreators: publishedCount,
        searchCollection: {
          total: searchCount,
          active: activeSearchCount,
          inactive: searchCount - activeSearchCount
        },
        syncCoverage: publishedCount > 0 ? `${((activeSearchCount / publishedCount) * 100).toFixed(1)}%` : '0%',
        sampleSearchData,
        samplePublishedData
      }
    });
    
  } catch (error) {
    console.error('❌ Status check error:', error);
    res.status(500).json({
      success: false,
      message: 'Status check failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});
