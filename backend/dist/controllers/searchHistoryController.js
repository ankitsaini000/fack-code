"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSearchInsights = exports.getSimilarSearches = exports.getSearchRecommendations = exports.clearSearchHistory = exports.updateSearchClick = exports.getSearchAnalytics = exports.getRecentSearches = exports.getSearchHistory = exports.saveDashboardInteraction = exports.saveSearchHistory = void 0;
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const SearchHistory_1 = __importDefault(require("../models/SearchHistory"));
const User_1 = __importDefault(require("../models/User"));
const CreatorProfile_1 = require("../models/CreatorProfile");
// Helper function to detect device type from user agent
const detectDeviceType = (userAgent) => {
    if (!userAgent)
        return 'desktop';
    const mobileRegex = /Mobile|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
    const tabletRegex = /iPad|Android(?=.*\bMobile\b)(?=.*\bSafari\b)/i;
    if (tabletRegex.test(userAgent))
        return 'tablet';
    if (mobileRegex.test(userAgent))
        return 'mobile';
    return 'desktop';
};
/**
 * @desc    Save search to history with enhanced analytics
 * @route   POST /api/search-history
 * @access  Private
 */
exports.saveSearchHistory = (0, express_async_handler_1.default)(async (req, res) => {
    const { query, searchType, filters, resultsCount, searchDuration, scrollDepth, filtersApplied, searchSuccess, searchContext, 
    // Dashboard interaction fields
    interactionType, section, data } = req.body;
    const userId = req.user._id;
    // For dashboard interactions, query and searchType are not required
    if (searchType === 'dashboard_interaction') {
        if (!interactionType || !section) {
            res.status(400);
            throw new Error('interactionType and section are required for dashboard interactions');
        }
    }
    else {
        if (!query || !searchType) {
            res.status(400);
            throw new Error('Query and searchType are required');
        }
    }
    // Get user agent and IP address
    const userAgent = req.get('User-Agent');
    const ipAddress = req.ip || req.connection.remoteAddress || req.socket.remoteAddress;
    const deviceType = detectDeviceType(userAgent || '');
    // Check if user is a brand
    const user = await User_1.default.findById(userId);
    const brandId = (user === null || user === void 0 ? void 0 : user.role) === 'brand' ? userId : undefined;
    // Get previous searches for context (only for regular searches)
    let previousSearches = [];
    if (searchType !== 'dashboard_interaction') {
        previousSearches = await SearchHistory_1.default.find({ userId })
            .sort({ createdAt: -1 })
            .limit(5)
            .select('query searchType');
    }
    // Create search history entry
    const searchHistoryData = {
        userId,
        brandId,
        searchType,
        sessionId: req.sessionID,
        userAgent,
        ipAddress,
        deviceType
    };
    // Add fields based on search type
    if (searchType === 'dashboard_interaction') {
        searchHistoryData.query = interactionType; // Use interactionType as query for dashboard interactions
        searchHistoryData.filters = {
            interactionType,
            section,
            data
        };
        searchHistoryData.resultsCount = (data === null || data === void 0 ? void 0 : data.resultsCount) || 0;
        searchHistoryData.searchContext = {
            section,
            interactionType,
            data
        };
    }
    else {
        searchHistoryData.query = query.trim();
        searchHistoryData.filters = filters;
        searchHistoryData.resultsCount = resultsCount;
        searchHistoryData.searchDuration = searchDuration;
        searchHistoryData.scrollDepth = scrollDepth;
        searchHistoryData.filtersApplied = filtersApplied;
        searchHistoryData.searchSuccess = searchSuccess;
        searchHistoryData.searchContext = Object.assign(Object.assign({}, searchContext), { previousSearches: previousSearches.map(s => s.query) });
    }
    const searchHistory = await SearchHistory_1.default.create(searchHistoryData);
    res.status(201).json({
        success: true,
        data: searchHistory
    });
});
/**
 * @desc    Save dashboard interaction to history
 * @route   POST /api/search-history/dashboard-interaction
 * @access  Private
 */
exports.saveDashboardInteraction = (0, express_async_handler_1.default)(async (req, res) => {
    const { interactionType, section, data } = req.body;
    const userId = req.user._id;
    if (!interactionType || !section) {
        res.status(400);
        throw new Error('interactionType and section are required');
    }
    // Get user agent and IP address
    const userAgent = req.get('User-Agent');
    const ipAddress = req.ip || req.connection.remoteAddress || req.socket.remoteAddress;
    const deviceType = detectDeviceType(userAgent || '');
    // Check if user is a brand
    const user = await User_1.default.findById(userId);
    const brandId = (user === null || user === void 0 ? void 0 : user.role) === 'brand' ? userId : undefined;
    // Create dashboard interaction entry
    const searchHistory = await SearchHistory_1.default.create({
        userId,
        brandId,
        query: interactionType, // Use interactionType as query
        searchType: 'dashboard_interaction',
        filters: {
            interactionType,
            section,
            data
        },
        resultsCount: (data === null || data === void 0 ? void 0 : data.resultsCount) || 0,
        sessionId: req.sessionID,
        userAgent,
        ipAddress,
        deviceType,
        searchContext: {
            section,
            interactionType,
            data,
            timestamp: new Date().toISOString()
        }
    });
    res.status(201).json({
        success: true,
        data: searchHistory,
        message: 'Dashboard interaction saved successfully'
    });
});
/**
 * @desc    Get user's search history
 * @route   GET /api/search-history
 * @access  Private
 */
exports.getSearchHistory = (0, express_async_handler_1.default)(async (req, res) => {
    const userId = req.user._id;
    const { limit = 20, page = 1, searchType } = req.query;
    const skip = (Number(page) - 1) * Number(limit);
    // Build query
    const query = { userId };
    if (searchType) {
        query.searchType = searchType;
    }
    const searchHistory = await SearchHistory_1.default.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .select('-userAgent -ipAddress -sessionId');
    const total = await SearchHistory_1.default.countDocuments(query);
    res.json({
        success: true,
        data: searchHistory,
        pagination: {
            page: Number(page),
            limit: Number(limit),
            total,
            pages: Math.ceil(total / Number(limit))
        }
    });
});
/**
 * @desc    Get recent searches for recommendations
 * @route   GET /api/search-history/recent
 * @access  Private
 */
exports.getRecentSearches = (0, express_async_handler_1.default)(async (req, res) => {
    const userId = req.user._id;
    const { limit = 10 } = req.query;
    // Get unique queries with their latest timestamp
    const uniqueSearches = await SearchHistory_1.default.aggregate([
        { $match: { userId: userId } },
        { $sort: { createdAt: -1 } },
        {
            $group: {
                _id: '$query',
                query: { $first: '$query' },
                searchType: { $first: '$searchType' },
                createdAt: { $first: '$createdAt' },
                resultsCount: { $first: '$resultsCount' },
                searchSuccess: { $first: '$searchSuccess' }
            }
        },
        { $sort: { createdAt: -1 } },
        { $limit: Number(limit) }
    ]);
    res.json({
        success: true,
        data: uniqueSearches
    });
});
/**
 * @desc    Get search analytics for brand
 * @route   GET /api/search-history/analytics
 * @access  Private
 */
exports.getSearchAnalytics = (0, express_async_handler_1.default)(async (req, res) => {
    const userId = req.user._id;
    const { days = 30 } = req.query;
    const user = await User_1.default.findById(userId);
    if ((user === null || user === void 0 ? void 0 : user.role) !== 'brand') {
        res.status(403);
        throw new Error('Only brands can access search analytics');
    }
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - Number(days));
    // Get search statistics
    const searchStats = await SearchHistory_1.default.aggregate([
        {
            $match: {
                brandId: userId,
                createdAt: { $gte: startDate }
            }
        },
        {
            $group: {
                _id: {
                    date: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
                    searchType: "$searchType"
                },
                count: { $sum: 1 },
                uniqueQueries: { $addToSet: "$query" },
                avgResultsCount: { $avg: "$resultsCount" },
                avgSatisfaction: { $avg: "$searchSuccess.satisfaction" }
            }
        },
        {
            $group: {
                _id: "$_id.date",
                totalSearches: { $sum: "$count" },
                searchTypes: {
                    $push: {
                        type: "$_id.searchType",
                        count: "$count",
                        uniqueQueries: { $size: "$uniqueQueries" },
                        avgResultsCount: { $round: ["$avgResultsCount", 1] },
                        avgSatisfaction: { $round: ["$avgSatisfaction", 1] }
                    }
                }
            }
        },
        { $sort: { _id: 1 } }
    ]);
    // Get popular search terms
    const popularSearches = await SearchHistory_1.default.aggregate([
        {
            $match: {
                brandId: userId,
                createdAt: { $gte: startDate }
            }
        },
        {
            $group: {
                _id: "$query",
                count: { $sum: 1 },
                lastSearched: { $max: "$createdAt" },
                avgSatisfaction: { $avg: "$searchSuccess.satisfaction" },
                searchTypes: { $addToSet: "$searchType" }
            }
        },
        { $sort: { count: -1 } },
        { $limit: 10 }
    ]);
    // Get search type distribution
    const searchTypeDistribution = await SearchHistory_1.default.aggregate([
        {
            $match: {
                brandId: userId,
                createdAt: { $gte: startDate }
            }
        },
        {
            $group: {
                _id: "$searchType",
                count: { $sum: 1 },
                avgSatisfaction: { $avg: "$searchSuccess.satisfaction" }
            }
        },
        { $sort: { count: -1 } }
    ]);
    // Get device usage statistics
    const deviceStats = await SearchHistory_1.default.aggregate([
        {
            $match: {
                brandId: userId,
                createdAt: { $gte: startDate }
            }
        },
        {
            $group: {
                _id: "$deviceType",
                count: { $sum: 1 },
                avgSatisfaction: { $avg: "$searchSuccess.satisfaction" }
            }
        },
        { $sort: { count: -1 } }
    ]);
    res.json({
        success: true,
        data: {
            searchStats,
            popularSearches,
            searchTypeDistribution,
            deviceStats,
            totalSearches: searchStats.reduce((sum, stat) => sum + stat.totalSearches, 0)
        }
    });
});
/**
 * @desc    Update search history with clicked creator
 * @route   PUT /api/search-history/:id/click
 * @access  Private
 */
exports.updateSearchClick = (0, express_async_handler_1.default)(async (req, res) => {
    const { id } = req.params;
    const { creatorId } = req.body;
    const userId = req.user._id;
    if (!creatorId) {
        res.status(400);
        throw new Error('Creator ID is required');
    }
    const searchHistory = await SearchHistory_1.default.findOneAndUpdate({ _id: id, userId }, {
        $addToSet: { clickedCreators: creatorId }
    }, { new: true });
    if (!searchHistory) {
        res.status(404);
        throw new Error('Search history not found');
    }
    res.json({
        success: true,
        data: searchHistory
    });
});
/**
 * @desc    Clear user's search history
 * @route   DELETE /api/search-history
 * @access  Private
 */
exports.clearSearchHistory = (0, express_async_handler_1.default)(async (req, res) => {
    const userId = req.user._id;
    await SearchHistory_1.default.deleteMany({ userId });
    res.json({
        success: true,
        message: 'Search history cleared successfully'
    });
});
/**
 * @desc    Get intelligent search recommendations based on history
 * @route   GET /api/search-history/recommendations
 * @access  Private
 */
exports.getSearchRecommendations = (0, express_async_handler_1.default)(async (req, res) => {
    const userId = req.user._id;
    const { limit = 6 } = req.query;
    try {
        // Get user's recent search patterns
        const recentSearches = await SearchHistory_1.default.find({ userId })
            .sort({ createdAt: -1 })
            .limit(20)
            .select('query searchType filters searchSuccess searchContext');
        if (recentSearches.length === 0) {
            // No search history - return trending creators
            const trendingCreators = await CreatorProfile_1.CreatorProfile.find({
                status: 'published',
                'publishInfo.isPublished': true,
                isActive: { $ne: false }
            })
                .populate('userId', 'fullName username avatar email')
                .select('personalInfo professionalInfo descriptionFaq socialMedia pricing metrics')
                .sort({ 'metrics.profileViews': -1, 'metrics.ratings.average': -1 })
                .limit(Number(limit))
                .lean();
            res.json({
                success: true,
                data: trendingCreators,
                message: 'Showing trending creators (no search history)'
            });
            return;
        }
        // Analyze search patterns
        const searchPatterns = analyzeSearchPatterns(recentSearches);
        // Get recommendations based on patterns
        const recommendations = await getRecommendationsFromPatterns(searchPatterns, Number(limit));
        res.json({
            success: true,
            data: recommendations,
            patterns: searchPatterns
        });
    }
    catch (error) {
        console.error('Error getting search recommendations:', error);
        res.status(500);
        throw new Error('Failed to get search recommendations');
    }
});
/**
 * @desc    Get similar searches based on current query
 * @route   GET /api/search-history/similar
 * @access  Private
 */
exports.getSimilarSearches = (0, express_async_handler_1.default)(async (req, res) => {
    const userId = req.user._id;
    const { query, limit = 5 } = req.query;
    if (!query) {
        res.status(400);
        throw new Error('Query parameter is required');
    }
    // Find similar searches from user's history
    const similarSearches = await SearchHistory_1.default.find({
        userId,
        query: { $regex: query, $options: 'i' }
    })
        .sort({ createdAt: -1 })
        .limit(Number(limit))
        .select('query searchType createdAt resultsCount');
    // Also find searches with similar filters
    const searchesWithSimilarFilters = await SearchHistory_1.default.find({
        userId,
        'filters.category': { $exists: true, $ne: null }
    })
        .sort({ createdAt: -1 })
        .limit(Number(limit))
        .select('query searchType filters createdAt');
    res.json({
        success: true,
        data: {
            similarQueries: similarSearches,
            similarFilters: searchesWithSimilarFilters
        }
    });
});
/**
 * @desc    Get search insights and trends
 * @route   GET /api/search-history/insights
 * @access  Private
 */
exports.getSearchInsights = (0, express_async_handler_1.default)(async (req, res) => {
    const userId = req.user._id;
    const { days = 30 } = req.query;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - Number(days));
    // Get search insights
    const insights = await SearchHistory_1.default.aggregate([
        {
            $match: {
                userId: userId,
                createdAt: { $gte: startDate }
            }
        },
        {
            $group: {
                _id: null,
                totalSearches: { $sum: 1 },
                uniqueQueries: { $addToSet: "$query" },
                avgResultsCount: { $avg: "$resultsCount" },
                avgSatisfaction: { $avg: "$searchSuccess.satisfaction" },
                searchTypes: { $addToSet: "$searchType" },
                categories: { $addToSet: "$filters.category" },
                tags: { $addToSet: "$filters.tags" },
                contentTypes: { $addToSet: "$filters.contentTypes" }
            }
        }
    ]);
    // Get trending searches
    const trendingSearches = await SearchHistory_1.default.aggregate([
        {
            $match: {
                userId: userId,
                createdAt: { $gte: startDate }
            }
        },
        {
            $group: {
                _id: "$query",
                count: { $sum: 1 },
                lastSearched: { $max: "$createdAt" },
                searchTypes: { $addToSet: "$searchType" }
            }
        },
        { $sort: { count: -1 } },
        { $limit: 10 }
    ]);
    // Get search success trends
    const successTrends = await SearchHistory_1.default.aggregate([
        {
            $match: {
                userId: userId,
                createdAt: { $gte: startDate }
            }
        },
        {
            $group: {
                _id: {
                    date: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }
                },
                searches: { $sum: 1 },
                avgSatisfaction: { $avg: "$searchSuccess.satisfaction" },
                successfulSearches: {
                    $sum: {
                        $cond: [
                            { $gte: ["$searchSuccess.satisfaction", 4] },
                            1,
                            0
                        ]
                    }
                }
            }
        },
        { $sort: { _id: 1 } }
    ]);
    res.json({
        success: true,
        data: {
            overview: insights[0] || {},
            trendingSearches,
            successTrends
        }
    });
});
// Helper function to analyze search patterns
const analyzeSearchPatterns = (searches) => {
    const patterns = {
        categories: new Map(),
        tags: new Map(),
        contentTypes: new Map(),
        searchTypes: new Map(),
        successfulQueries: new Map(),
        failedQueries: new Map()
    };
    searches.forEach(search => {
        var _a, _b, _c, _d, _e;
        // Count search types
        const searchType = search.searchType;
        patterns.searchTypes.set(searchType, (patterns.searchTypes.get(searchType) || 0) + 1);
        // Count categories
        if ((_a = search.filters) === null || _a === void 0 ? void 0 : _a.category) {
            patterns.categories.set(search.filters.category, (patterns.categories.get(search.filters.category) || 0) + 1);
        }
        // Count tags
        if ((_b = search.filters) === null || _b === void 0 ? void 0 : _b.tags) {
            search.filters.tags.forEach((tag) => {
                patterns.tags.set(tag, (patterns.tags.get(tag) || 0) + 1);
            });
        }
        // Count content types
        if ((_c = search.filters) === null || _c === void 0 ? void 0 : _c.contentTypes) {
            search.filters.contentTypes.forEach((contentType) => {
                patterns.contentTypes.set(contentType, (patterns.contentTypes.get(contentType) || 0) + 1);
            });
        }
        // Analyze success patterns
        if (((_d = search.searchSuccess) === null || _d === void 0 ? void 0 : _d.satisfaction) >= 4) {
            patterns.successfulQueries.set(search.query, (patterns.successfulQueries.get(search.query) || 0) + 1);
        }
        else if (((_e = search.searchSuccess) === null || _e === void 0 ? void 0 : _e.satisfaction) <= 2) {
            patterns.failedQueries.set(search.query, (patterns.failedQueries.get(search.query) || 0) + 1);
        }
    });
    return {
        topCategories: Array.from(patterns.categories.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([category, count]) => ({ category, count })),
        topTags: Array.from(patterns.tags.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, 10)
            .map(([tag, count]) => ({ tag, count })),
        topContentTypes: Array.from(patterns.contentTypes.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([contentType, count]) => ({ contentType, count })),
        searchTypeDistribution: Array.from(patterns.searchTypes.entries())
            .map(([type, count]) => ({ type, count })),
        successfulQueries: Array.from(patterns.successfulQueries.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([query, count]) => ({ query, count })),
        failedQueries: Array.from(patterns.failedQueries.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([query, count]) => ({ query, count }))
    };
};
// Helper function to get recommendations based on patterns
const getRecommendationsFromPatterns = async (patterns, limit) => {
    let recommendations = [];
    // Try to get recommendations based on top categories
    if (patterns.topCategories.length > 0) {
        const topCategory = patterns.topCategories[0].category;
        const categoryCreators = await CreatorProfile_1.CreatorProfile.find({
            status: 'published',
            'publishInfo.isPublished': true,
            isActive: { $ne: false },
            'professionalInfo.categories': topCategory
        })
            .populate('userId', 'fullName username avatar email')
            .select('personalInfo professionalInfo descriptionFaq socialMedia pricing metrics')
            .sort({ 'metrics.profileViews': -1, 'metrics.ratings.average': -1 })
            .limit(limit)
            .lean();
        if (categoryCreators.length > 0) {
            recommendations = categoryCreators;
        }
    }
    // If no category-based recommendations, try tag-based
    if (recommendations.length === 0 && patterns.topTags.length > 0) {
        const topTags = patterns.topTags.slice(0, 3).map((t) => t.tag);
        const tagCreators = await CreatorProfile_1.CreatorProfile.find({
            status: 'published',
            'publishInfo.isPublished': true,
            isActive: { $ne: false },
            'professionalInfo.tags': { $in: topTags }
        })
            .populate('userId', 'fullName username avatar email')
            .select('personalInfo professionalInfo descriptionFaq socialMedia pricing metrics')
            .sort({ 'metrics.profileViews': -1, 'metrics.ratings.average': -1 })
            .limit(limit)
            .lean();
        if (tagCreators.length > 0) {
            recommendations = tagCreators;
        }
    }
    // If still no recommendations, get trending creators
    if (recommendations.length === 0) {
        const trendingCreators = await CreatorProfile_1.CreatorProfile.find({
            status: 'published',
            'publishInfo.isPublished': true,
            isActive: { $ne: false }
        })
            .populate('userId', 'fullName username avatar email')
            .select('personalInfo professionalInfo descriptionFaq socialMedia pricing metrics')
            .sort({ 'metrics.profileViews': -1, 'metrics.ratings.average': -1 })
            .limit(limit)
            .lean();
        recommendations = trendingCreators;
    }
    return recommendations;
};
