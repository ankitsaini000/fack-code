"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreatorSearchService = void 0;
const CreatorProfile_1 = require("../models/CreatorProfile");
class CreatorSearchService {
    /**
     * Search creators using CreatorProfile collection directly
     * @param searchQuery - Search parameters
     * @returns Search results
     */
    static async searchCreators(searchQuery) {
        try {
            const { search, categories, tags, platform, location, limit = 20, skip = 0, sortBy = 'ratings.average' } = searchQuery;
            console.log('🔍 SIMPLIFIED SEARCH - Searching creators directly in CreatorProfile collection');
            console.log('📋 SIMPLIFIED SEARCH - Search parameters:', { search, categories, tags, platform, location, limit, skip, sortBy });
            // SIMPLIFIED TEST: Just search by status published and search term
            let filter = {
                status: 'published'
            };
            // If there's a search term, add simple text search
            if (search && search.trim()) {
                const searchTerm = search.trim();
                const searchRegex = new RegExp(searchTerm, 'i');
                console.log(`🔍 SIMPLIFIED SEARCH - Searching for: "${searchTerm}"`);
                // Simple search - just username, firstName, lastName
                filter.$or = [
                    { 'personalInfo.username': searchRegex },
                    { 'personalInfo.firstName': searchRegex },
                    { 'personalInfo.lastName': searchRegex }
                ];
                console.log('🔧 SIMPLIFIED SEARCH - Filter:', JSON.stringify(filter, null, 2));
                // Count all creators first
                const allCreatorsCount = await CreatorProfile_1.CreatorProfile.countDocuments({});
                console.log(`📊 SIMPLIFIED SEARCH - Total creators in database: ${allCreatorsCount}`);
                // Count published creators
                const publishedCount = await CreatorProfile_1.CreatorProfile.countDocuments({ status: 'published' });
                console.log(`📊 SIMPLIFIED SEARCH - Published creators: ${publishedCount}`);
                // Test the search filter
                const searchCount = await CreatorProfile_1.CreatorProfile.countDocuments(filter);
                console.log(`📊 SIMPLIFIED SEARCH - Creators matching search: ${searchCount}`);
                // Get sample creators matching search
                const sampleResults = await CreatorProfile_1.CreatorProfile.find(filter)
                    .select('personalInfo.username personalInfo.firstName personalInfo.lastName status')
                    .limit(5)
                    .lean();
                console.log('📋 SIMPLIFIED SEARCH - Sample results:', sampleResults.map(c => {
                    var _a, _b, _c;
                    return ({
                        username: (_a = c.personalInfo) === null || _a === void 0 ? void 0 : _a.username,
                        firstName: (_b = c.personalInfo) === null || _b === void 0 ? void 0 : _b.firstName,
                        lastName: (_c = c.personalInfo) === null || _c === void 0 ? void 0 : _c.lastName,
                        status: c.status
                    });
                }));
            }
            else {
                console.log('🔧 SIMPLIFIED SEARCH - No search term, getting all published');
            }
            // Enhanced text search across multiple fields
            if (search && search.trim()) {
                const searchTerm = search.trim();
                const searchRegex = new RegExp(searchTerm, 'i');
                // Create comprehensive search conditions
                const searchConditions = [
                    // Personal info fields
                    { 'personalInfo.username': searchRegex },
                    { 'personalInfo.firstName': searchRegex },
                    { 'personalInfo.lastName': searchRegex },
                    { 'personalInfo.bio': searchRegex },
                    { 'personalInfo.fullName': searchRegex },
                    // Professional info fields
                    { 'professionalInfo.title': searchRegex },
                    { 'professionalInfo.categories': searchRegex },
                    { 'professionalInfo.subcategories': searchRegex },
                    { 'professionalInfo.tags': searchRegex },
                    { 'professionalInfo.contentTypes': searchRegex },
                    { 'professionalInfo.expertise': searchRegex },
                    { 'professionalInfo.skills.skill': searchRegex },
                    // Description and FAQ fields
                    { 'descriptionFaq.briefDescription': searchRegex },
                    { 'descriptionFaq.longDescription': searchRegex },
                    { 'descriptionFaq.specialties': searchRegex },
                    { 'descriptionFaq.workProcess': searchRegex },
                    // Location fields
                    { 'personalInfo.location.city': searchRegex },
                    { 'personalInfo.location.state': searchRegex },
                    { 'personalInfo.location.country': searchRegex },
                    // Social media fields
                    { 'socialMedia.socialProfiles.instagram.handle': searchRegex },
                    { 'socialMedia.socialProfiles.youtube.handle': searchRegex },
                    { 'socialMedia.socialProfiles.twitter.handle': searchRegex },
                    { 'socialMedia.socialProfiles.facebook.handle': searchRegex },
                    { 'socialMedia.socialProfiles.linkedin.handle': searchRegex },
                    // Portfolio and gallery fields
                    { 'galleryPortfolio.images.title': searchRegex },
                    { 'galleryPortfolio.images.description': searchRegex },
                    { 'galleryPortfolio.videos.title': searchRegex },
                    { 'galleryPortfolio.videos.description': searchRegex },
                    { 'portfolio.title': searchRegex },
                    { 'portfolio.description': searchRegex },
                    { 'portfolio.client': searchRegex },
                    { 'portfolio.category': searchRegex }
                ];
                // Combine all conditions using $and
                filter = {
                    status: 'published',
                    $and: [
                        {
                            $or: [
                                { 'publishInfo.isPublished': true },
                                { 'publishInfo.isPublished': { $exists: false } },
                                { 'publishInfo': { $exists: false } }
                            ]
                        },
                        {
                            $or: [
                                { isActive: { $ne: false } },
                                { isActive: { $exists: false } }
                            ]
                        },
                        { $or: searchConditions }
                    ]
                };
                console.log(`🔍 Searching for: "${searchTerm}" across ${searchConditions.length} fields`);
                console.log('🔧 Final search filter with text search:', JSON.stringify(filter, null, 2));
            }
            else {
                // No search term, just add publishInfo and isActive filters
                filter = {
                    status: 'published',
                    $and: [
                        {
                            $or: [
                                { 'publishInfo.isPublished': true },
                                { 'publishInfo.isPublished': { $exists: false } },
                                { 'publishInfo': { $exists: false } }
                            ]
                        },
                        {
                            $or: [
                                { isActive: { $ne: false } },
                                { isActive: { $exists: false } }
                            ]
                        }
                    ]
                };
                console.log('🔧 Final filter without text search:', JSON.stringify(filter, null, 2));
            }
            // Category filter
            if (categories && categories.length > 0) {
                filter['professionalInfo.categories'] = { $in: categories };
            }
            // Tags filter
            if (tags && tags.length > 0) {
                filter['professionalInfo.tags'] = { $in: tags };
            }
            // Platform filter - check both primaryPlatform and social profiles
            if (platform && platform !== 'All Platforms') {
                const platformKey = platform.toLowerCase();
                filter.$or = filter.$or ? [
                    ...filter.$or,
                    { 'socialMedia.primaryPlatform': platform },
                    { [`socialMedia.socialProfiles.${platformKey}.url`]: { $exists: true, $ne: '' } }
                ] : [
                    { 'socialMedia.primaryPlatform': platform },
                    { [`socialMedia.socialProfiles.${platformKey}.url`]: { $exists: true, $ne: '' } }
                ];
            }
            // Location filter
            if (location) {
                if (location.state) {
                    filter['personalInfo.location.state'] = new RegExp(location.state, 'i');
                }
                if (location.country) {
                    filter['personalInfo.location.country'] = new RegExp(location.country, 'i');
                }
            }
            // Build sort options
            let sortOptions = {};
            switch (sortBy) {
                case 'ratings.average':
                    sortOptions = { 'metrics.ratings.average': -1, 'metrics.ratings.count': -1 };
                    break;
                case 'createdAt':
                    sortOptions = { createdAt: -1 };
                    break;
                case 'relevance':
                    sortOptions = { 'metrics.ratings.average': -1 };
                    break;
                default:
                    sortOptions = { 'metrics.ratings.average': -1 };
            }
            // Execute search
            console.log('🚀 Executing MongoDB query...');
            console.log('🔧 Final filter before query:', JSON.stringify(filter, null, 2));
            const results = await CreatorProfile_1.CreatorProfile.find(filter)
                .populate('userId', 'fullName username avatar email')
                .select('personalInfo professionalInfo descriptionFaq socialMedia pricing metrics verification')
                .sort(sortOptions)
                .skip(skip)
                .limit(limit)
                .lean();
            // Get total count for pagination
            const totalCount = await CreatorProfile_1.CreatorProfile.countDocuments(filter);
            console.log(`📊 Found ${results.length} creators out of ${totalCount} total`);
            console.log('📋 Sample results:', results.slice(0, 3).map(r => {
                var _a, _b, _c, _d;
                return ({
                    id: r._id,
                    username: (_a = r.personalInfo) === null || _a === void 0 ? void 0 : _a.username,
                    firstName: (_b = r.personalInfo) === null || _b === void 0 ? void 0 : _b.firstName,
                    lastName: (_c = r.personalInfo) === null || _c === void 0 ? void 0 : _c.lastName,
                    status: r.status,
                    hasPublishInfo: !!r.publishInfo,
                    isPublished: (_d = r.publishInfo) === null || _d === void 0 ? void 0 : _d.isPublished
                });
            }));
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
    /**
     * Get all published creators without any filters
     * @param limit - Maximum number of results
     * @param skip - Number of results to skip
     * @returns All published creators
     */
    static async getAllPublishedCreators(limit = 50, skip = 0) {
        try {
            console.log('📋 Getting all published creators');
            const filter = {
                status: 'published',
                $and: [
                    {
                        $or: [
                            { 'publishInfo.isPublished': true },
                            { 'publishInfo.isPublished': { $exists: false } },
                            { 'publishInfo': { $exists: false } }
                        ]
                    },
                    {
                        $or: [
                            { isActive: { $ne: false } },
                            { isActive: { $exists: false } }
                        ]
                    }
                ]
            };
            const results = await CreatorProfile_1.CreatorProfile.find(filter)
                .populate('userId', 'fullName username avatar email')
                .select('personalInfo professionalInfo descriptionFaq socialMedia pricing metrics verification')
                .sort({ 'metrics.ratings.average': -1, createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .lean();
            const totalCount = await CreatorProfile_1.CreatorProfile.countDocuments(filter);
            console.log(`📊 Found ${results.length} published creators out of ${totalCount} total`);
            return {
                creators: results,
                totalCount,
                hasMore: skip + limit < totalCount
            };
        }
        catch (error) {
            console.error('Error getting all published creators:', error);
            throw error;
        }
    }
    /**
     * Search creators with fallback to show all if no results
     * @param searchQuery - Search parameters
     * @returns Search results with fallback
     */
    static async searchCreatorsWithFallback(searchQuery) {
        try {
            console.log('🔄 Starting search with fallback mechanism...');
            console.log('📋 Fallback search query:', searchQuery);
            // First try the normal search
            const searchResult = await this.searchCreators(searchQuery);
            console.log(`🔍 Initial search found ${searchResult.creators.length} creators`);
            // If no results found and there's a search term, try with fallback
            if (searchResult.creators.length === 0 && searchQuery.search && searchQuery.search.trim()) {
                console.log('🔍 No results found, trying fallback search...');
                // Try a broader search without some filters
                const fallbackQuery = Object.assign(Object.assign({}, searchQuery), { categories: undefined, tags: undefined, platform: undefined // Remove platform filter
                 });
                console.log('🔧 Fallback query (removed filters):', fallbackQuery);
                const fallbackResult = await this.searchCreators(fallbackQuery);
                console.log(`🔍 Fallback search found ${fallbackResult.creators.length} creators`);
                if (fallbackResult.creators.length > 0) {
                    console.log(`✅ Fallback search found ${fallbackResult.creators.length} creators`);
                    return fallbackResult;
                }
                // If still no results, return all published creators
                console.log('🔍 Still no results, returning all published creators...');
                const allCreatorsResult = await this.getAllPublishedCreators(searchQuery.limit || 20, searchQuery.skip || 0);
                console.log(`📋 All published creators: ${allCreatorsResult.creators.length} found`);
                return allCreatorsResult;
            }
            console.log(`✅ Returning initial search result: ${searchResult.creators.length} creators`);
            return searchResult;
        }
        catch (error) {
            console.error('Error in search with fallback:', error);
            throw error;
        }
    }
    /**
     * Simple test method to check if creators exist
     * @returns Basic creator count information
     */
    static async testBasicSearch() {
        try {
            console.log('🧪 Testing basic creator search...');
            // Test 1: Count all creators
            const allCreators = await CreatorProfile_1.CreatorProfile.countDocuments({});
            console.log(`📊 Total creators in database: ${allCreators}`);
            // Test 2: Count published creators with old filter
            const oldFilter = {
                status: 'published',
                'publishInfo.isPublished': true,
                isActive: { $ne: false }
            };
            const oldFilterCount = await CreatorProfile_1.CreatorProfile.countDocuments(oldFilter);
            console.log(`📊 Published creators (old filter): ${oldFilterCount}`);
            // Test 3: Count published creators with new flexible filter
            const newFilter = {
                status: 'published',
                $or: [
                    { 'publishInfo.isPublished': true },
                    { 'publishInfo.isPublished': { $exists: false } },
                    { 'publishInfo': { $exists: false } }
                ],
                isActive: { $ne: false }
            };
            const newFilterCount = await CreatorProfile_1.CreatorProfile.countDocuments(newFilter);
            console.log(`📊 Published creators (new filter): ${newFilterCount}`);
            // Test 4: Search for "mohit" with new filter
            const mohitFilter = Object.assign(Object.assign({}, newFilter), { $and: [
                    { $or: [
                            { 'personalInfo.username': new RegExp('mohit', 'i') },
                            { 'personalInfo.firstName': new RegExp('mohit', 'i') },
                            { 'personalInfo.lastName': new RegExp('mohit', 'i') }
                        ] }
                ] });
            const mohitCount = await CreatorProfile_1.CreatorProfile.countDocuments(mohitFilter);
            console.log(`🔍 Creators matching "mohit": ${mohitCount}`);
            // Test 5: Get sample creators
            const sampleCreators = await CreatorProfile_1.CreatorProfile.find(newFilter)
                .select('personalInfo.username personalInfo.firstName personalInfo.lastName status publishInfo')
                .limit(5)
                .lean();
            console.log('📋 Sample published creators:', sampleCreators.map(c => {
                var _a, _b, _c, _d;
                return ({
                    username: (_a = c.personalInfo) === null || _a === void 0 ? void 0 : _a.username,
                    firstName: (_b = c.personalInfo) === null || _b === void 0 ? void 0 : _b.firstName,
                    lastName: (_c = c.personalInfo) === null || _c === void 0 ? void 0 : _c.lastName,
                    status: c.status,
                    hasPublishInfo: !!c.publishInfo,
                    isPublished: (_d = c.publishInfo) === null || _d === void 0 ? void 0 : _d.isPublished
                });
            }));
            return {
                allCreators,
                oldFilterCount,
                newFilterCount,
                mohitCount,
                sampleCreators: sampleCreators.length
            };
        }
        catch (error) {
            console.error('Error in basic search test:', error);
            throw error;
        }
    }
    /**
     * Debug method to test search filters
     * @param searchTerm - Search term to test
     * @returns Debug information about the search
     */
    static async debugSearch(searchTerm = 'mohit') {
        try {
            console.log(`🔍 Debug search for: "${searchTerm}"`);
            // Test the flexible filter
            const flexibleFilter = {
                status: 'published',
                $or: [
                    { 'publishInfo.isPublished': true },
                    { 'publishInfo.isPublished': { $exists: false } },
                    { 'publishInfo': { $exists: false } }
                ],
                isActive: { $ne: false }
            };
            // Test the old restrictive filter
            const restrictiveFilter = {
                status: 'published',
                'publishInfo.isPublished': true,
                isActive: { $ne: false }
            };
            const flexibleResults = await CreatorProfile_1.CreatorProfile.find(flexibleFilter).countDocuments();
            const restrictiveResults = await CreatorProfile_1.CreatorProfile.find(restrictiveFilter).countDocuments();
            console.log(`📊 Flexible filter found: ${flexibleResults} creators`);
            console.log(`📊 Restrictive filter found: ${restrictiveResults} creators`);
            // Test with search term
            if (searchTerm) {
                const searchRegex = new RegExp(searchTerm, 'i');
                const searchFilter = Object.assign(Object.assign({}, flexibleFilter), { $and: [
                        { $or: flexibleFilter.$or },
                        { $or: [
                                { 'personalInfo.username': searchRegex },
                                { 'personalInfo.firstName': searchRegex },
                                { 'personalInfo.lastName': searchRegex }
                            ] }
                    ] });
                const searchResults = await CreatorProfile_1.CreatorProfile.find(searchFilter).countDocuments();
                console.log(`🔍 Search for "${searchTerm}" found: ${searchResults} creators`);
                // Get sample results
                const sampleResults = await CreatorProfile_1.CreatorProfile.find(searchFilter)
                    .select('personalInfo.username personalInfo.firstName personalInfo.lastName status publishInfo')
                    .limit(3)
                    .lean();
                console.log(`📋 Sample results:`, sampleResults.map(r => {
                    var _a, _b, _c, _d;
                    return ({
                        username: (_a = r.personalInfo) === null || _a === void 0 ? void 0 : _a.username,
                        firstName: (_b = r.personalInfo) === null || _b === void 0 ? void 0 : _b.firstName,
                        lastName: (_c = r.personalInfo) === null || _c === void 0 ? void 0 : _c.lastName,
                        status: r.status,
                        hasPublishInfo: !!r.publishInfo,
                        isPublished: (_d = r.publishInfo) === null || _d === void 0 ? void 0 : _d.isPublished
                    });
                }));
            }
            return {
                flexibleFilter: flexibleResults,
                restrictiveFilter: restrictiveResults,
                searchResults: searchTerm ? await CreatorProfile_1.CreatorProfile.find(Object.assign(Object.assign({}, flexibleFilter), { $and: [
                        { $or: flexibleFilter.$or },
                        { $or: [
                                { 'personalInfo.username': new RegExp(searchTerm, 'i') },
                                { 'personalInfo.firstName': new RegExp(searchTerm, 'i') },
                                { 'personalInfo.lastName': new RegExp(searchTerm, 'i') }
                            ] }
                    ] })).countDocuments() : 0
            };
        }
        catch (error) {
            console.error('Error in debug search:', error);
            throw error;
        }
    }
}
exports.CreatorSearchService = CreatorSearchService;
exports.default = CreatorSearchService;
