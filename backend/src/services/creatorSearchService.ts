import { CreatorSearchingData, ICreatorSearchingData } from '../models/CreatorSearchingData';
import { CreatorProfile, ICreatorProfile } from '../models/CreatorProfile';
import mongoose from 'mongoose';

export class CreatorSearchService {
  /**
   * Sync creator profile data to search collection
   * @param creatorProfileId - The creator profile ID to sync
   */
  static async syncCreatorToSearchData(creatorProfileId: string | mongoose.Types.ObjectId): Promise<void> {
    try {
      console.log(`🔄 CreatorSearchService: Starting sync for creator profile: ${creatorProfileId}`);
      
      // Find the creator profile with all necessary data
      const creatorProfile = await CreatorProfile.findById(creatorProfileId).lean();
      
      if (!creatorProfile) {
        console.error(`❌ CreatorSearchService: Creator profile not found: ${creatorProfileId}`);
        throw new Error(`Creator profile not found: ${creatorProfileId}`);
      }
      
      console.log(`📋 CreatorSearchService: Found creator profile`, {
        id: creatorProfile._id,
        status: creatorProfile.status,
        isPublished: creatorProfile.publishInfo?.isPublished,
        username: creatorProfile.personalInfo?.username
      });
      
      // Only sync published profiles
      if (creatorProfile.status !== 'published' || !creatorProfile.publishInfo?.isPublished) {
        console.log(`⏭️ CreatorSearchService: Profile ${creatorProfileId} is not published (status: ${creatorProfile.status}, isPublished: ${creatorProfile.publishInfo?.isPublished}), skipping sync`);
        return;
      }
      
      // Extract features from all pricing packages
      const features: string[] = [];
      if (creatorProfile.pricing?.packages?.basic?.features) {
        features.push(...creatorProfile.pricing.packages.basic.features);
      }
      if (creatorProfile.pricing?.packages?.standard?.features) {
        features.push(...creatorProfile.pricing.packages.standard.features);
      }
      if (creatorProfile.pricing?.packages?.premium?.features) {
        features.push(...creatorProfile.pricing.packages.premium.features);
      }
      
      // Create search data object
      const searchData: Partial<ICreatorSearchingData> = {
        creatorProfileId: creatorProfile._id as any,
        userId: creatorProfile.userId,
        
        // Personal Info
        firstName: creatorProfile.personalInfo?.firstName,
        lastName: creatorProfile.personalInfo?.lastName,
        username: creatorProfile.personalInfo?.username,
        location: {
          state: creatorProfile.personalInfo?.location?.state,
          country: creatorProfile.personalInfo?.location?.country
        },
        
        // Professional Info
        title: creatorProfile.professionalInfo?.title,
        categories: creatorProfile.professionalInfo?.categories || [],
        subcategories: creatorProfile.professionalInfo?.subcategories || [],
        tags: creatorProfile.professionalInfo?.tags || [],
        eventAvailability: creatorProfile.professionalInfo?.eventAvailability ? {
          available: creatorProfile.professionalInfo.eventAvailability.available,
          eventTypes: creatorProfile.professionalInfo.eventAvailability.eventTypes || [],
          pricing: creatorProfile.professionalInfo.eventAvailability.pricing,
          requirements: creatorProfile.professionalInfo.eventAvailability.requirements,
          travelWillingness: creatorProfile.professionalInfo.eventAvailability.travelWillingness,
          preferredLocations: creatorProfile.professionalInfo.eventAvailability.preferredLocations || [],
          leadTime: creatorProfile.professionalInfo.eventAvailability.leadTime
        } : undefined,
        
        // Social Media
        primaryPlatform: creatorProfile.socialMedia?.primaryPlatform,
        
        // Pricing
        features: features,
        
        // Additional display data
        profileUrl: creatorProfile.profileUrl,
        profileImage: creatorProfile.personalInfo?.profileImage,
        bio: creatorProfile.personalInfo?.bio || creatorProfile.descriptionFaq?.briefDescription,
        ratings: {
          average: creatorProfile.metrics?.ratings?.average || 0,
          count: creatorProfile.metrics?.ratings?.count || 0
        },
        
        // Metadata
        isActive: true,
        lastSyncedAt: new Date()
      };
      
      console.log(`💾 CreatorSearchService: About to upsert search data:`, {
        creatorProfileId: creatorProfile._id,
        username: searchData.username,
        firstName: searchData.firstName,
        lastName: searchData.lastName,
        categories: searchData.categories,
        tags: searchData.tags,
        primaryPlatform: searchData.primaryPlatform,
        featuresCount: searchData.features?.length || 0
      });
      
      // Upsert the search data
      const result = await CreatorSearchingData.findOneAndUpdate(
        { creatorProfileId: creatorProfile._id },
        searchData,
        { 
          upsert: true, 
          new: true,
          setDefaultsOnInsert: true 
        }
      );
      
      console.log(`✅ CreatorSearchService: Successfully synced creator profile ${creatorProfileId} to search data`);
      console.log(`🎯 CreatorSearchService: Upsert result:`, {
        id: result._id,
        creatorProfileId: result.creatorProfileId,
        username: result.username,
        categories: result.categories,
        tags: result.tags,
        isActive: result.isActive,
        lastSyncedAt: result.lastSyncedAt
      });
      
    } catch (error) {
      console.error(`Error syncing creator profile ${creatorProfileId} to search data:`, error);
      throw error;
    }
  }
  
  /**
   * Remove creator from search data when unpublished or deleted
   * @param creatorProfileId - The creator profile ID to remove
   */
  static async removeCreatorFromSearchData(creatorProfileId: string | mongoose.Types.ObjectId): Promise<void> {
    try {
      console.log(`Removing creator profile ${creatorProfileId} from search data`);
      
      await CreatorSearchingData.findOneAndUpdate(
        { creatorProfileId },
        { isActive: false },
        { new: true }
      );
      
      console.log(`Successfully deactivated creator profile ${creatorProfileId} in search data`);
      
    } catch (error) {
      console.error(`Error removing creator profile ${creatorProfileId} from search data:`, error);
      throw error;
    }
  }
  
  /**
   * Sync all published creator profiles to search data (for initial setup or bulk updates)
   */
  static async syncAllPublishedCreators(): Promise<void> {
    try {
      console.log('Starting bulk sync of all published creator profiles');
      
      const publishedProfiles = await CreatorProfile.find({
        status: 'published',
        'publishInfo.isPublished': true
      }).select('_id').lean();
      
      console.log(`Found ${publishedProfiles.length} published profiles to sync`);
      
      // Sync in batches to avoid overwhelming the database
      const batchSize = 10;
      for (let i = 0; i < publishedProfiles.length; i += batchSize) {
        const batch = publishedProfiles.slice(i, i + batchSize);
        
        await Promise.all(
          batch.map(profile => 
            this.syncCreatorToSearchData(profile._id.toString())
              .catch(error => console.error(`Failed to sync profile ${profile._id}:`, error))
          )
        );
        
        console.log(`Synced batch ${Math.floor(i / batchSize) + 1} of ${Math.ceil(publishedProfiles.length / batchSize)}`);
      }
      
      console.log('Completed bulk sync of all published creator profiles');
      
    } catch (error) {
      console.error('Error during bulk sync of creator profiles:', error);
      throw error;
    }
  }
  
  /**
   * Search creators using the optimized search collection
   * @param searchQuery - Search parameters
   * @returns Search results
   */
  static async searchCreators(searchQuery: {
    search?: string;
    categories?: string[];
    tags?: string[];
    platform?: string;
    location?: { state?: string; country?: string };
    limit?: number;
    skip?: number;
    sortBy?: string;
  }) {
    try {
      const {
        search,
        categories,
        tags,
        platform,
        location,
        limit = 20,
        skip = 0,
        sortBy = 'ratings.average'
      } = searchQuery;
      
      // Build the search filter
      const filter: any = {
        isActive: true
      };
      
      // Text search across multiple fields
      if (search && search.trim()) {
        filter.$text = { $search: search.trim() };
      }
      
      // Category filter
      if (categories && categories.length > 0) {
        filter.categories = { $in: categories };
      }
      
      // Tags filter
      if (tags && tags.length > 0) {
        filter.tags = { $in: tags };
      }
      
      // Platform filter
      if (platform) {
        filter.primaryPlatform = platform;
      }
      
      // Location filter
      if (location) {
        if (location.state) {
          filter['location.state'] = new RegExp(location.state, 'i');
        }
        if (location.country) {
          filter['location.country'] = new RegExp(location.country, 'i');
        }
      }
      
      // Build sort options
      let sortOptions: any = {};
      switch (sortBy) {
        case 'ratings.average':
          sortOptions = { 'ratings.average': -1, 'ratings.count': -1 };
          break;
        case 'createdAt':
          sortOptions = { createdAt: -1 };
          break;
        case 'relevance':
          if (search) {
            sortOptions = { score: { $meta: 'textScore' } };
          } else {
            sortOptions = { 'ratings.average': -1 };
          }
          break;
        default:
          sortOptions = { 'ratings.average': -1 };
      }
      
      // Execute search
      let query = CreatorSearchingData.find(filter);
      
      if (search && sortBy === 'relevance') {
        query = query.select({ score: { $meta: 'textScore' } });
      }
      
      const results = await query
        .sort(sortOptions)
        .skip(skip)
        .limit(limit)
        .lean();
      
      // Get total count for pagination
      const totalCount = await CreatorSearchingData.countDocuments(filter);
      
      return {
        creators: results,
        totalCount,
        hasMore: skip + limit < totalCount
      };
      
    } catch (error) {
      console.error('Error searching creators:', error);
      throw error;
    }
  }
}

export default CreatorSearchService;
