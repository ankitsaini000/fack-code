"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.IntelligentSearchService = void 0;
const CreatorProfile_1 = require("../models/CreatorProfile");
const SearchHistory_1 = __importDefault(require("../models/SearchHistory"));
const mongoose_1 = __importDefault(require("mongoose"));
class IntelligentSearchService {
    /**
     * Get intelligent recommendations based on search history and current query
     */
    static async getIntelligentRecommendations(userId, currentQuery, currentFilters, limit = 10) {
        try {
            // Get user's search history
            const userHistory = await SearchHistory_1.default.find({ userId })
                .sort({ createdAt: -1 })
                .limit(50)
                .populate('clickedCreators', 'personalInfo professionalInfo socialMedia rating');
            // Analyze user preferences
            const preferences = this.analyzeUserPreferences(userHistory);
            // Get creators that match current search
            const matchingCreators = await this.getMatchingCreators(currentQuery, currentFilters, limit * 2);
            // Score and rank creators based on relevance
            const scoredCreators = matchingCreators.map(creator => {
                const relevanceScore = this.calculateRelevanceScore(creator, currentQuery, currentFilters, preferences);
                const matchReason = this.getMatchReason(creator, currentQuery, currentFilters);
                const similarityFactors = this.getSimilarityFactors(creator, preferences);
                return {
                    creator,
                    relevanceScore,
                    matchReason,
                    similarityFactors
                };
            });
            // Sort by relevance score and return top results
            return scoredCreators
                .sort((a, b) => b.relevanceScore - a.relevanceScore)
                .slice(0, limit);
        }
        catch (error) {
            console.error('Error getting intelligent recommendations:', error);
            return [];
        }
    }
    /**
     * Get similar creators based on current search
     */
    static async getSimilarCreators(query, filters, limit = 10) {
        try {
            // Find similar searches in history
            const similarSearches = await SearchHistory_1.default.find({
                $or: [
                    { query: { $regex: query, $options: 'i' } },
                    { 'filters.category': filters.category },
                    { 'filters.tags': { $in: filters.tags || [] } },
                    { 'filters.platform': filters.platform }
                ]
            })
                .sort({ createdAt: -1 })
                .limit(20)
                .populate('clickedCreators', 'personalInfo professionalInfo socialMedia rating');
            // Extract creator IDs from similar searches
            const creatorIds = similarSearches
                .flatMap(search => search.clickedCreators)
                .map(creator => creator._id);
            // Remove duplicates
            const uniqueCreatorIds = [...new Set(creatorIds.map(id => id.toString()))];
            // Get creator details
            const similarCreators = await CreatorProfile_1.CreatorProfile.find({
                _id: { $in: uniqueCreatorIds }
            })
                .select('personalInfo professionalInfo socialMedia rating socialMedia')
                .limit(limit)
                .lean();
            return similarCreators;
        }
        catch (error) {
            console.error('Error getting similar creators:', error);
            return [];
        }
    }
    /**
     * Get trending searches and popular content
     */
    static async getTrendingContent(days = 7) {
        try {
            const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
            // Get trending searches
            const trendingSearches = await SearchHistory_1.default.aggregate([
                {
                    $match: {
                        createdAt: { $gte: startDate }
                    }
                },
                {
                    $group: {
                        _id: '$query',
                        count: { $sum: 1 },
                        searchTypes: { $addToSet: '$searchType' },
                        categories: { $addToSet: '$filters.category' },
                        avgResults: { $avg: '$resultsCount' }
                    }
                },
                {
                    $sort: { count: -1 }
                },
                {
                    $limit: 10
                }
            ]);
            // Get popular categories
            const popularCategories = await SearchHistory_1.default.aggregate([
                {
                    $match: {
                        createdAt: { $gte: startDate },
                        'filters.category': { $exists: true, $ne: null }
                    }
                },
                {
                    $group: {
                        _id: '$filters.category',
                        count: { $sum: 1 },
                        avgSatisfaction: { $avg: '$searchSatisfaction' },
                        totalClicks: { $sum: { $size: '$clickedCreators' } }
                    }
                },
                {
                    $sort: { count: -1 }
                },
                {
                    $limit: 10
                }
            ]);
            // Get trending tags
            const trendingTags = await SearchHistory_1.default.aggregate([
                {
                    $match: {
                        createdAt: { $gte: startDate },
                        'filters.tags': { $exists: true, $ne: [] }
                    }
                },
                {
                    $unwind: '$filters.tags'
                },
                {
                    $group: {
                        _id: '$filters.tags',
                        count: { $sum: 1 },
                        searchQueries: { $addToSet: '$query' }
                    }
                },
                {
                    $sort: { count: -1 }
                },
                {
                    $limit: 15
                }
            ]);
            return {
                trendingSearches,
                popularCategories,
                trendingTags
            };
        }
        catch (error) {
            console.error('Error getting trending content:', error);
            return {};
        }
    }
    /**
     * Get search insights and analytics
     */
    static async getSearchInsights(userId, days = 30) {
        var _a;
        try {
            const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
            const matchStage = { createdAt: { $gte: startDate } };
            if (userId) {
                matchStage.userId = new mongoose_1.default.Types.ObjectId(userId);
            }
            const insights = await SearchHistory_1.default.aggregate([
                { $match: matchStage },
                {
                    $facet: {
                        totalSearches: [{ $count: 'count' }],
                        popularCategories: [
                            {
                                $match: { 'filters.category': { $exists: true, $ne: null } }
                            },
                            {
                                $group: {
                                    _id: '$filters.category',
                                    count: { $sum: 1 },
                                    satisfaction: { $avg: '$searchSatisfaction' }
                                }
                            },
                            {
                                $sort: { count: -1 }
                            },
                            {
                                $limit: 10
                            }
                        ],
                        trendingTags: [
                            {
                                $match: { 'filters.tags': { $exists: true, $ne: [] } }
                            },
                            {
                                $unwind: '$filters.tags'
                            },
                            {
                                $group: {
                                    _id: '$filters.tags',
                                    count: { $sum: 1 }
                                }
                            },
                            {
                                $sort: { count: -1 }
                            },
                            {
                                $limit: 15
                            }
                        ],
                        searchPatterns: [
                            {
                                $group: {
                                    _id: {
                                        type: '$searchType',
                                        complexity: '$searchComplexity',
                                        context: '$searchContext'
                                    },
                                    frequency: { $sum: 1 },
                                    success: { $avg: '$resultRelevance' }
                                }
                            },
                            {
                                $sort: { frequency: -1 }
                            }
                        ]
                    }
                }
            ]);
            const result = insights[0];
            return {
                totalSearches: ((_a = result.totalSearches[0]) === null || _a === void 0 ? void 0 : _a.count) || 0,
                popularCategories: result.popularCategories.map((cat) => ({
                    category: cat._id,
                    count: cat.count,
                    satisfaction: Math.round(cat.satisfaction * 100) / 100 || 0
                })),
                trendingTags: result.trendingTags.map((tag) => ({
                    tag: tag._id,
                    count: tag.count,
                    growth: 0 // Could be calculated by comparing with previous period
                })),
                searchPatterns: result.searchPatterns.map((pattern) => ({
                    pattern: `${pattern._id.type} (${pattern._id.complexity}) in ${pattern._id.context}`,
                    frequency: pattern.frequency,
                    success: Math.round(pattern.success * 100) / 100 || 0
                }))
            };
        }
        catch (error) {
            console.error('Error getting search insights:', error);
            return {
                totalSearches: 0,
                popularCategories: [],
                trendingTags: [],
                searchPatterns: []
            };
        }
    }
    /**
     * Analyze user preferences from search history
     */
    static analyzeUserPreferences(searchHistory) {
        const preferences = {
            categories: new Map(),
            tags: new Map(),
            platforms: new Map(),
            priceRange: { min: Infinity, max: 0 },
            followerRange: { min: Infinity, max: 0 },
            searchTypes: new Map()
        };
        searchHistory.forEach(search => {
            // Weight recent searches more heavily
            const daysAgo = (Date.now() - search.createdAt.getTime()) / (1000 * 60 * 60 * 24);
            const weight = Math.max(0.1, 1 - (daysAgo / 30));
            // Category preferences
            if (search.filters.category) {
                const current = preferences.categories.get(search.filters.category) || 0;
                preferences.categories.set(search.filters.category, current + weight);
            }
            // Tag preferences
            if (search.filters.tags) {
                search.filters.tags.forEach((tag) => {
                    const current = preferences.tags.get(tag) || 0;
                    preferences.tags.set(tag, current + weight);
                });
            }
            // Platform preferences
            if (search.filters.platform) {
                const current = preferences.platforms.get(search.filters.platform) || 0;
                preferences.platforms.set(search.filters.platform, current + weight);
            }
            // Search type preferences
            const currentType = preferences.searchTypes.get(search.searchType) || 0;
            preferences.searchTypes.set(search.searchType, currentType + weight);
            // Price and follower ranges
            if (search.filters.priceMin) {
                preferences.priceRange.min = Math.min(preferences.priceRange.min, search.filters.priceMin);
            }
            if (search.filters.priceMax) {
                preferences.priceRange.max = Math.max(preferences.priceRange.max, search.filters.priceMax);
            }
            if (search.filters.followersMin) {
                preferences.followerRange.min = Math.min(preferences.followerRange.min, search.filters.followersMin);
            }
            if (search.filters.followersMax) {
                preferences.followerRange.max = Math.max(preferences.followerRange.max, search.filters.followersMax);
            }
        });
        return preferences;
    }
    /**
     * Get creators that match current search criteria
     */
    static async getMatchingCreators(query, filters, limit) {
        try {
            const searchQuery = {};
            // Text search
            if (query) {
                searchQuery.$or = [
                    { 'personalInfo.fullName': { $regex: query, $options: 'i' } },
                    { 'personalInfo.username': { $regex: query, $options: 'i' } },
                    { 'descriptionFaq.briefDescription': { $regex: query, $options: 'i' } },
                    { 'professionalInfo.categories': { $in: [new RegExp(query, 'i')] } },
                    { 'professionalInfo.tags': { $in: [new RegExp(query, 'i')] } }
                ];
            }
            // Apply filters
            if (filters.category && filters.category !== 'All Categories') {
                searchQuery['professionalInfo.categories'] = { $in: [filters.category] };
            }
            if (filters.platform && filters.platform !== 'All Platforms') {
                searchQuery['socialMedia.platforms'] = { $in: [filters.platform] };
            }
            if (filters.tags && filters.tags.length > 0) {
                searchQuery['professionalInfo.tags'] = { $in: filters.tags };
            }
            if (filters.priceMin || filters.priceMax) {
                searchQuery['pricing.standard.price'] = {};
                if (filters.priceMin)
                    searchQuery['pricing.standard.price'].$gte = filters.priceMin;
                if (filters.priceMax)
                    searchQuery['pricing.standard.price'].$lte = filters.priceMax;
            }
            if (filters.followersMin || filters.followersMax) {
                searchQuery['socialMedia.totalReach'] = {};
                if (filters.followersMin)
                    searchQuery['socialMedia.totalReach'].$gte = filters.followersMin;
                if (filters.followersMax)
                    searchQuery['socialMedia.totalReach'].$lte = filters.followersMax;
            }
            const creators = await CreatorProfile_1.CreatorProfile.find(searchQuery)
                .select('personalInfo professionalInfo socialMedia rating pricing descriptionFaq')
                .limit(limit)
                .lean();
            return creators;
        }
        catch (error) {
            console.error('Error getting matching creators:', error);
            return [];
        }
    }
    /**
     * Calculate relevance score for a creator
     */
    static calculateRelevanceScore(creator, query, filters, preferences) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o;
        let score = 0;
        // Text relevance (0-40 points)
        if (query) {
            const queryLower = query.toLowerCase();
            const nameMatch = ((_b = (_a = creator.personalInfo) === null || _a === void 0 ? void 0 : _a.fullName) === null || _b === void 0 ? void 0 : _b.toLowerCase().includes(queryLower)) ? 20 : 0;
            const usernameMatch = ((_d = (_c = creator.personalInfo) === null || _c === void 0 ? void 0 : _c.username) === null || _d === void 0 ? void 0 : _d.toLowerCase().includes(queryLower)) ? 15 : 0;
            const bioMatch = ((_f = (_e = creator.descriptionFaq) === null || _e === void 0 ? void 0 : _e.briefDescription) === null || _f === void 0 ? void 0 : _f.toLowerCase().includes(queryLower)) ? 10 : 0;
            score += nameMatch + usernameMatch + bioMatch;
        }
        // Category relevance (0-25 points)
        if (filters.category && ((_h = (_g = creator.professionalInfo) === null || _g === void 0 ? void 0 : _g.categories) === null || _h === void 0 ? void 0 : _h.includes(filters.category))) {
            score += 25;
        }
        // Tag relevance (0-20 points)
        if (filters.tags && filters.tags.length > 0) {
            const matchingTags = filters.tags.filter((tag) => { var _a, _b; return (_b = (_a = creator.professionalInfo) === null || _a === void 0 ? void 0 : _a.tags) === null || _b === void 0 ? void 0 : _b.includes(tag); });
            score += (matchingTags.length / filters.tags.length) * 20;
        }
        // Platform relevance (0-15 points)
        if (filters.platform && ((_k = (_j = creator.socialMedia) === null || _j === void 0 ? void 0 : _j.platforms) === null || _k === void 0 ? void 0 : _k.includes(filters.platform))) {
            score += 15;
        }
        // User preference bonus (0-20 points)
        const userCategoryPreference = preferences.categories.get((_l = creator.professionalInfo) === null || _l === void 0 ? void 0 : _l.category) || 0;
        const userTagPreference = preferences.tags.get((_o = (_m = creator.professionalInfo) === null || _m === void 0 ? void 0 : _m.tags) === null || _o === void 0 ? void 0 : _o[0]) || 0;
        score += Math.min(20, (userCategoryPreference + userTagPreference) * 2);
        return Math.min(100, score);
    }
    /**
     * Get match reason for a creator
     */
    static getMatchReason(creator, query, filters) {
        var _a, _b, _c, _d, _e, _f;
        const reasons = [];
        if (query && ((_b = (_a = creator.personalInfo) === null || _a === void 0 ? void 0 : _a.fullName) === null || _b === void 0 ? void 0 : _b.toLowerCase().includes(query.toLowerCase()))) {
            reasons.push('Name matches search');
        }
        if (filters.category && ((_d = (_c = creator.professionalInfo) === null || _c === void 0 ? void 0 : _c.categories) === null || _d === void 0 ? void 0 : _d.includes(filters.category))) {
            reasons.push('Category matches');
        }
        if (filters.tags && filters.tags.some((tag) => { var _a, _b; return (_b = (_a = creator.professionalInfo) === null || _a === void 0 ? void 0 : _a.tags) === null || _b === void 0 ? void 0 : _b.includes(tag); })) {
            reasons.push('Tags match');
        }
        if (filters.platform && ((_f = (_e = creator.socialMedia) === null || _e === void 0 ? void 0 : _e.platforms) === null || _f === void 0 ? void 0 : _f.includes(filters.platform))) {
            reasons.push('Platform matches');
        }
        return reasons.length > 0 ? reasons.join(', ') : 'General relevance';
    }
    /**
     * Get similarity factors for a creator
     */
    static getSimilarityFactors(creator, preferences) {
        var _a, _b, _c, _d;
        const factors = [];
        const categoryPreference = preferences.categories.get((_a = creator.professionalInfo) === null || _a === void 0 ? void 0 : _a.category);
        if (categoryPreference && categoryPreference > 0.5) {
            factors.push('Matches your category preferences');
        }
        const tagPreference = preferences.tags.get((_c = (_b = creator.professionalInfo) === null || _b === void 0 ? void 0 : _b.tags) === null || _c === void 0 ? void 0 : _c[0]);
        if (tagPreference && tagPreference > 0.3) {
            factors.push('Matches your tag preferences');
        }
        if (creator.rating && creator.rating >= 4.5) {
            factors.push('High-rated creator');
        }
        if (((_d = creator.socialMedia) === null || _d === void 0 ? void 0 : _d.totalReach) && creator.socialMedia.totalReach > 100000) {
            factors.push('High reach');
        }
        return factors;
    }
}
exports.IntelligentSearchService = IntelligentSearchService;
exports.default = IntelligentSearchService;
