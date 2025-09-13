import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import { CreatorSearchService } from '../services/creatorSearchService';
import { CreatorProfile } from '../models/CreatorProfile';

/**
 * @desc    Test endpoint to check search functionality with CreatorProfile directly
 * @route   GET /api/test/search-test
 * @access  Public (for testing only)
 */
export const testSearchFunctionality = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  try {
    console.log('🧪 Testing direct CreatorProfile search functionality');
    
    // Get counts of published creators
    const publishedCount = await CreatorProfile.countDocuments({
      status: 'published',
      'publishInfo.isPublished': true
    });
    
    console.log(`📊 Found ${publishedCount} published creators`);
    
    if (publishedCount === 0) {
      res.status(200).json({
        success: true,
        message: 'No published creators found',
        data: {
          publishedCreators: 0,
          searchTest: 'No creators to test search with'
        }
      });
      return;
    }
    
    // Get a sample of published creators
    const sampleCreators = await CreatorProfile.find({
      status: 'published',
      'publishInfo.isPublished': true
    }).select('_id personalInfo.username personalInfo.firstName personalInfo.lastName professionalInfo.categories').limit(5).lean();
    
    console.log('📝 Sample published creators:');
    sampleCreators.forEach((creator, index) => {
      console.log(`${index + 1}. ID: ${creator._id}, Username: ${creator.personalInfo?.username || 'No username'}, Name: ${creator.personalInfo?.firstName} ${creator.personalInfo?.lastName}, Categories: ${creator.professionalInfo?.categories?.join(', ') || 'None'}`);
    });
    
    // Test search functionality
    try {
      const searchResult = await CreatorSearchService.searchCreators({
        search: '', // Empty search to get all
        limit: 5,
        skip: 0,
        sortBy: 'relevance'
      });
      
      console.log(`✅ Search test successful - found ${searchResult.creators.length} creators`);
        
        res.status(200).json({
          success: true,
        message: 'Direct search test completed successfully',
          data: {
            publishedCreators: publishedCount,
          searchResults: {
            found: searchResult.creators.length,
            total: searchResult.totalCount,
            hasMore: searchResult.hasMore
          },
          sampleCreators: sampleCreators.map(creator => ({
            id: creator._id,
            username: creator.personalInfo?.username,
            name: `${creator.personalInfo?.firstName || ''} ${creator.personalInfo?.lastName || ''}`.trim(),
            categories: creator.professionalInfo?.categories || []
          })),
          searchSample: searchResult.creators.slice(0, 3).map((creator: any) => ({
            id: creator._id,
            username: creator.personalInfo?.username,
            categories: creator.professionalInfo?.categories || []
          }))
          }
        });
        return;
        
    } catch (searchError) {
      console.error('❌ Search test failed:', searchError);
        res.status(500).json({
          success: false,
        message: 'Search test failed',
        error: searchError instanceof Error ? searchError.message : 'Unknown search error',
          data: {
          publishedCreators: publishedCount
          }
        });
        return;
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
 * @desc    Test endpoint to verify all published creators can be found
 * @route   GET /api/test/all-published-creators
 * @access  Public (for testing only)
 */
export const testAllPublishedCreators = asyncHandler(async (req: Request, res: Response) => {
  try {
    console.log('🧪 Testing all published creators search');
    
    // Test the getAllPublishedCreators method
    const allCreators = await CreatorSearchService.getAllPublishedCreators(100, 0);
    
    // Test search with empty query (should return all)
    const emptySearch = await CreatorSearchService.searchCreators({
      search: '',
      limit: 100,
      skip: 0
    });
    
    // Test search with a common term
    const commonSearch = await CreatorSearchService.searchCreators({
      search: 'creator',
      limit: 100,
      skip: 0
    });
    
    res.status(200).json({
      success: true,
      data: {
        allPublishedCreators: {
          count: allCreators.totalCount,
          returned: allCreators.creators.length,
          hasMore: allCreators.hasMore
        },
        emptySearch: {
          count: emptySearch.totalCount,
          returned: emptySearch.creators.length,
          hasMore: emptySearch.hasMore
        },
        commonSearch: {
          count: commonSearch.totalCount,
          returned: commonSearch.creators.length,
          hasMore: commonSearch.hasMore
        },
        sampleCreators: allCreators.creators.slice(0, 5).map((creator: any) => ({
          id: creator._id,
          username: creator.personalInfo?.username,
          name: `${creator.personalInfo?.firstName || ''} ${creator.personalInfo?.lastName || ''}`.trim(),
          title: creator.professionalInfo?.title,
          categories: creator.professionalInfo?.categories || [],
          status: creator.status,
          isPublished: creator.publishInfo?.isPublished
        }))
      }
    });
    
  } catch (error) {
    console.error('❌ Test all published creators error:', error);
    res.status(500).json({
      success: false,
      message: 'Test failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

/**
 * @desc    Test endpoint for basic search functionality
 * @route   GET /api/test/basic-search
 * @access  Public (for testing only)
 */
export const testBasicSearch = asyncHandler(async (req: Request, res: Response) => {
  try {
    console.log('🧪 Testing basic search functionality');
    
    const basicResults = await CreatorSearchService.testBasicSearch();
    
    res.status(200).json({
      success: true,
      data: {
        basicResults,
        message: 'Basic search test completed - check console for detailed logs'
      }
    });
    
  } catch (error) {
    console.error('❌ Basic search test error:', error);
    res.status(500).json({
      success: false,
      message: 'Basic search test failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

/**
 * @desc    Test endpoint to debug search filters
 * @route   GET /api/test/debug-search
 * @access  Public (for testing only)
 */
export const testDebugSearch = asyncHandler(async (req: Request, res: Response) => {
  try {
    const { searchTerm = 'mohit' } = req.query;
    
    console.log('🧪 Testing debug search functionality');
    
    const debugResults = await CreatorSearchService.debugSearch(searchTerm as string);
    
    res.status(200).json({
      success: true,
      data: {
        searchTerm,
        debugResults,
        message: 'Debug search completed - check console for detailed logs'
      }
    });
    
  } catch (error) {
    console.error('❌ Debug search test error:', error);
    res.status(500).json({
      success: false,
      message: 'Debug search test failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

/**
 * @desc    Test endpoint to check creator profile status  
 * @route   GET /api/test/creator-status
 * @access  Public (for testing only)
 */
export const testCreatorStatus = asyncHandler(async (req: Request, res: Response) => {
  try {
    console.log('🔍 Checking creator profile status');
    
    const publishedCount = await CreatorProfile.countDocuments({
      status: 'published',
      'publishInfo.isPublished': true
    });
    
    const draftCount = await CreatorProfile.countDocuments({
      status: 'draft'
    });
    
    const totalCount = await CreatorProfile.countDocuments();
    
    // Get some sample data
    const samplePublishedData = await CreatorProfile.find({
      status: 'published',
      'publishInfo.isPublished': true
    })
    .select('_id personalInfo.username personalInfo.firstName personalInfo.lastName professionalInfo.categories')
    .limit(5)
    .lean();
    
    res.status(200).json({
      success: true,
      data: {
        creatorProfiles: {
          total: totalCount,
          published: publishedCount,
          draft: draftCount,
          publishedPercentage: totalCount > 0 ? `${((publishedCount / totalCount) * 100).toFixed(1)}%` : '0%'
        },
        samplePublishedCreators: samplePublishedData.map(creator => ({
          id: creator._id,
          username: creator.personalInfo?.username,
          name: `${creator.personalInfo?.firstName || ''} ${creator.personalInfo?.lastName || ''}`.trim(),
          categories: creator.professionalInfo?.categories || []
        })),
        searchMessage: 'Search now works directly with CreatorProfile collection - no separate search collection needed'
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
