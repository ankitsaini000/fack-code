"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreatorSearchService = void 0;
const CreatorSearchingData_1 = require("../models/CreatorSearchingData");
const CreatorProfile_1 = require("../models/CreatorProfile");
class CreatorSearchService {
    /**
     * Sync creator profile data to search collection
     * @param creatorProfileId - The creator profile ID to sync
     */
    static async syncCreatorToSearchData(creatorProfileId) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _0, _1, _2, _3, _4, _5, _6, _7, _8, _9;
        try {
            console.log(`🔄 CreatorSearchService: Starting sync for creator profile: ${creatorProfileId}`);
            // Find the creator profile with all necessary data
            const creatorProfile = await CreatorProfile_1.CreatorProfile.findById(creatorProfileId).lean();
            if (!creatorProfile) {
                console.error(`❌ CreatorSearchService: Creator profile not found: ${creatorProfileId}`);
                throw new Error(`Creator profile not found: ${creatorProfileId}`);
            }
            console.log(`📋 CreatorSearchService: Found creator profile`, {
                id: creatorProfile._id,
                status: creatorProfile.status,
                isPublished: (_a = creatorProfile.publishInfo) === null || _a === void 0 ? void 0 : _a.isPublished,
                username: (_b = creatorProfile.personalInfo) === null || _b === void 0 ? void 0 : _b.username
            });
            // Only sync published profiles
            if (creatorProfile.status !== 'published' || !((_c = creatorProfile.publishInfo) === null || _c === void 0 ? void 0 : _c.isPublished)) {
                console.log(`⏭️ CreatorSearchService: Profile ${creatorProfileId} is not published (status: ${creatorProfile.status}, isPublished: ${(_d = creatorProfile.publishInfo) === null || _d === void 0 ? void 0 : _d.isPublished}), skipping sync`);
                return;
            }
            // Extract features from all pricing packages
            const features = [];
            if ((_g = (_f = (_e = creatorProfile.pricing) === null || _e === void 0 ? void 0 : _e.packages) === null || _f === void 0 ? void 0 : _f.basic) === null || _g === void 0 ? void 0 : _g.features) {
                features.push(...creatorProfile.pricing.packages.basic.features);
            }
            if ((_k = (_j = (_h = creatorProfile.pricing) === null || _h === void 0 ? void 0 : _h.packages) === null || _j === void 0 ? void 0 : _j.standard) === null || _k === void 0 ? void 0 : _k.features) {
                features.push(...creatorProfile.pricing.packages.standard.features);
            }
            if ((_o = (_m = (_l = creatorProfile.pricing) === null || _l === void 0 ? void 0 : _l.packages) === null || _m === void 0 ? void 0 : _m.premium) === null || _o === void 0 ? void 0 : _o.features) {
                features.push(...creatorProfile.pricing.packages.premium.features);
            }
            // Create search data object
            const searchData = {
                creatorProfileId: creatorProfile._id,
                userId: creatorProfile.userId,
                // Personal Info
                firstName: (_p = creatorProfile.personalInfo) === null || _p === void 0 ? void 0 : _p.firstName,
                lastName: (_q = creatorProfile.personalInfo) === null || _q === void 0 ? void 0 : _q.lastName,
                username: (_r = creatorProfile.personalInfo) === null || _r === void 0 ? void 0 : _r.username,
                location: {
                    state: (_t = (_s = creatorProfile.personalInfo) === null || _s === void 0 ? void 0 : _s.location) === null || _t === void 0 ? void 0 : _t.state,
                    country: (_v = (_u = creatorProfile.personalInfo) === null || _u === void 0 ? void 0 : _u.location) === null || _v === void 0 ? void 0 : _v.country
                },
                // Professional Info
                title: (_w = creatorProfile.professionalInfo) === null || _w === void 0 ? void 0 : _w.title,
                categories: ((_x = creatorProfile.professionalInfo) === null || _x === void 0 ? void 0 : _x.categories) || [],
                subcategories: ((_y = creatorProfile.professionalInfo) === null || _y === void 0 ? void 0 : _y.subcategories) || [],
                tags: ((_z = creatorProfile.professionalInfo) === null || _z === void 0 ? void 0 : _z.tags) || [],
                eventAvailability: ((_0 = creatorProfile.professionalInfo) === null || _0 === void 0 ? void 0 : _0.eventAvailability) ? {
                    available: creatorProfile.professionalInfo.eventAvailability.available,
                    eventTypes: creatorProfile.professionalInfo.eventAvailability.eventTypes || [],
                    pricing: creatorProfile.professionalInfo.eventAvailability.pricing,
                    requirements: creatorProfile.professionalInfo.eventAvailability.requirements,
                    travelWillingness: creatorProfile.professionalInfo.eventAvailability.travelWillingness,
                    preferredLocations: creatorProfile.professionalInfo.eventAvailability.preferredLocations || [],
                    leadTime: creatorProfile.professionalInfo.eventAvailability.leadTime
                } : undefined,
                // Social Media
                primaryPlatform: (_1 = creatorProfile.socialMedia) === null || _1 === void 0 ? void 0 : _1.primaryPlatform,
                // Pricing
                features: features,
                // Additional display data
                profileUrl: creatorProfile.profileUrl,
                profileImage: (_2 = creatorProfile.personalInfo) === null || _2 === void 0 ? void 0 : _2.profileImage,
                bio: ((_3 = creatorProfile.personalInfo) === null || _3 === void 0 ? void 0 : _3.bio) || ((_4 = creatorProfile.descriptionFaq) === null || _4 === void 0 ? void 0 : _4.briefDescription),
                ratings: {
                    average: ((_6 = (_5 = creatorProfile.metrics) === null || _5 === void 0 ? void 0 : _5.ratings) === null || _6 === void 0 ? void 0 : _6.average) || 0,
                    count: ((_8 = (_7 = creatorProfile.metrics) === null || _7 === void 0 ? void 0 : _7.ratings) === null || _8 === void 0 ? void 0 : _8.count) || 0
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
                featuresCount: ((_9 = searchData.features) === null || _9 === void 0 ? void 0 : _9.length) || 0
            });
            // Upsert the search data
            const result = await CreatorSearchingData_1.CreatorSearchingData.findOneAndUpdate({ creatorProfileId: creatorProfile._id }, searchData, {
                upsert: true,
                new: true,
                setDefaultsOnInsert: true
            });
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
        }
        catch (error) {
            console.error(`Error syncing creator profile ${creatorProfileId} to search data:`, error);
            throw error;
        }
    }
    /**
     * Remove creator from search data when unpublished or deleted
     * @param creatorProfileId - The creator profile ID to remove
     */
    static async removeCreatorFromSearchData(creatorProfileId) {
        try {
            console.log(`Removing creator profile ${creatorProfileId} from search data`);
            await CreatorSearchingData_1.CreatorSearchingData.findOneAndUpdate({ creatorProfileId }, { isActive: false }, { new: true });
            console.log(`Successfully deactivated creator profile ${creatorProfileId} in search data`);
        }
        catch (error) {
            console.error(`Error removing creator profile ${creatorProfileId} from search data:`, error);
            throw error;
        }
    }
    /**
     * Sync all published creator profiles to search data (for initial setup or bulk updates)
     */
    static async syncAllPublishedCreators() {
        try {
            console.log('Starting bulk sync of all published creator profiles');
            const publishedProfiles = await CreatorProfile_1.CreatorProfile.find({
                status: 'published',
                'publishInfo.isPublished': true
            }).select('_id').lean();
            console.log(`Found ${publishedProfiles.length} published profiles to sync`);
            // Sync in batches to avoid overwhelming the database
            const batchSize = 10;
            for (let i = 0; i < publishedProfiles.length; i += batchSize) {
                const batch = publishedProfiles.slice(i, i + batchSize);
                await Promise.all(batch.map(profile => this.syncCreatorToSearchData(profile._id.toString())
                    .catch(error => console.error(`Failed to sync profile ${profile._id}:`, error))));
                console.log(`Synced batch ${Math.floor(i / batchSize) + 1} of ${Math.ceil(publishedProfiles.length / batchSize)}`);
            }
            console.log('Completed bulk sync of all published creator profiles');
        }
        catch (error) {
            console.error('Error during bulk sync of creator profiles:', error);
            throw error;
        }
    }
    /**
     * Search creators using the optimized search collection
     * @param searchQuery - Search parameters
     * @returns Search results
     */
    static async searchCreators(searchQuery) {
        try {
            const { search, categories, tags, platform, location, limit = 20, skip = 0, sortBy = 'ratings.average' } = searchQuery;
            // Build the search filter
            const filter = {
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
            let sortOptions = {};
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
                    }
                    else {
                        sortOptions = { 'ratings.average': -1 };
                    }
                    break;
                default:
                    sortOptions = { 'ratings.average': -1 };
            }
            // Execute search
            let query = CreatorSearchingData_1.CreatorSearchingData.find(filter);
            if (search && sortBy === 'relevance') {
                query = query.select({ score: { $meta: 'textScore' } });
            }
            const results = await query
                .sort(sortOptions)
                .skip(skip)
                .limit(limit)
                .lean();
            // Get total count for pagination
            const totalCount = await CreatorSearchingData_1.CreatorSearchingData.countDocuments(filter);
            return {
                creators: results,
                totalCount,
                hasMore: skip + limit < totalCount
            };
        }
        catch (error) {
            console.error('Error searching creators:', error);
            throw error;
        }
    }
}
exports.CreatorSearchService = CreatorSearchService;
exports.default = CreatorSearchService;
