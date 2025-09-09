"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSearchStats = exports.syncAllCreators = exports.getTrendingSearches = exports.getSearchSuggestions = exports.searchCreators = void 0;
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const CreatorSearch_1 = __importDefault(require("../models/CreatorSearch"));
const searchSync_1 = require("../utils/searchSync");
/**
 * @desc    Search creators with advanced filtering
 * @route   GET /api/search/creators
 * @access  Public
 */
exports.searchCreators = (0, express_async_handler_1.default)(async (req, res) => {
    try {
        const { query, categories, subcategories, tags, location, country, state, eventTypes, travelWillingness, minFollowers, maxFollowers, socialPlatform, availableForEvents, sortBy = 'relevance', sortOrder = 'desc', page = 1, limit = 20 } = req.query;
        // Build search filter
        const filter = { isActive: true };
        // Text search
        if (query && typeof query === 'string') {
            filter.$text = { $search: query };
        }
        // Category filters
        if (categories) {
            const categoryArray = Array.isArray(categories) ? categories : [categories];
            filter.categories = { $in: categoryArray };
        }
        if (subcategories) {
            const subcategoryArray = Array.isArray(subcategories) ? subcategories : [subcategories];
            filter.subcategories = { $in: subcategoryArray };
        }
        if (tags) {
            const tagArray = Array.isArray(tags) ? tags : [tags];
            filter.tags = { $in: tagArray };
        }
        // Location filters
        if (location) {
            filter.$or = [
                { 'location.state': { $regex: location, $options: 'i' } },
                { 'location.country': { $regex: location, $options: 'i' } },
                { 'location.fullLocation': { $regex: location, $options: 'i' } }
            ];
        }
        if (country) {
            filter['location.country'] = { $regex: country, $options: 'i' };
        }
        if (state) {
            filter['location.state'] = { $regex: state, $options: 'i' };
        }
        // Event availability filters
        if (availableForEvents === 'true') {
            filter['eventAvailability.available'] = true;
        }
        if (eventTypes) {
            const eventTypeArray = Array.isArray(eventTypes) ? eventTypes : [eventTypes];
            filter['eventAvailability.eventTypes'] = { $in: eventTypeArray };
        }
        if (travelWillingness === 'true') {
            filter['eventAvailability.travelWillingness'] = true;
        }
        // Social media filters
        if (socialPlatform && minFollowers) {
            const platformField = `socialMedia.${socialPlatform}.${socialPlatform === 'youtube' ? 'subscribers' : 'followers'}`;
            filter[platformField] = { $gte: parseInt(minFollowers) };
        }
        if (socialPlatform && maxFollowers) {
            const platformField = `socialMedia.${socialPlatform}.${socialPlatform === 'youtube' ? 'subscribers' : 'followers'}`;
            filter[platformField] = Object.assign(Object.assign({}, filter[platformField]), { $lte: parseInt(maxFollowers) });
        }
        // Build sort object
        let sort = {};
        switch (sortBy) {
            case 'relevance':
                if (query) {
                    sort = { score: { $meta: 'textScore' } };
                }
                else {
                    sort = { lastUpdated: -1 };
                }
                break;
            case 'followers':
                sort = { 'socialMedia.totalReach': sortOrder === 'desc' ? -1 : 1 };
                break;
            case 'name':
                sort = { fullName: sortOrder === 'desc' ? -1 : 1 };
                break;
            case 'location':
                sort = { 'location.country': sortOrder === 'desc' ? -1 : 1, 'location.state': sortOrder === 'desc' ? -1 : 1 };
                break;
            case 'recent':
                sort = { lastUpdated: sortOrder === 'desc' ? -1 : 1 };
                break;
            default:
                sort = { lastUpdated: -1 };
        }
        // Pagination
        const pageNum = parseInt(page);
        const limitNum = parseInt(limit);
        const skip = (pageNum - 1) * limitNum;
        // Execute search
        const searchQuery = CreatorSearch_1.default.find(filter)
            .sort(sort)
            .skip(skip)
            .limit(limitNum)
            .populate('userId', 'email fullName avatar role')
            .lean();
        // If text search, add score projection
        if (query && typeof query === 'string') {
            searchQuery.select({ score: { $meta: 'textScore' } });
        }
        const results = await searchQuery;
        // Get total count for pagination
        const total = await CreatorSearch_1.default.countDocuments(filter);
        // Get aggregation data for filters
        const aggregationData = await CreatorSearch_1.default.aggregate([
            { $match: filter },
            {
                $group: {
                    _id: null,
                    categories: { $addToSet: '$categories' },
                    subcategories: { $addToSet: '$subcategories' },
                    tags: { $addToSet: '$tags' },
                    countries: { $addToSet: '$location.country' },
                    states: { $addToSet: '$location.state' },
                    eventTypes: { $addToSet: '$eventAvailability.eventTypes' }
                }
            }
        ]);
        const filters = aggregationData[0] || {
            categories: [],
            subcategories: [],
            tags: [],
            countries: [],
            states: [],
            eventTypes: []
        };
        res.status(200).json({
            success: true,
            data: {
                results,
                pagination: {
                    currentPage: pageNum,
                    totalPages: Math.ceil(total / limitNum),
                    totalResults: total,
                    hasNextPage: pageNum < Math.ceil(total / limitNum),
                    hasPrevPage: pageNum > 1
                },
                filters: {
                    categories: [...new Set(filters.categories.flat())],
                    subcategories: [...new Set(filters.subcategories.flat())],
                    tags: [...new Set(filters.tags.flat())],
                    countries: [...new Set(filters.countries.filter(Boolean))],
                    states: [...new Set(filters.states.filter(Boolean))],
                    eventTypes: [...new Set(filters.eventTypes.flat())]
                }
            }
        });
    }
    catch (error) {
        console.error('Error searching creators:', error);
        res.status(500).json({
            success: false,
            message: 'Error searching creators',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});
/**
 * @desc    Get search suggestions/autocomplete
 * @route   GET /api/search/suggestions
 * @access  Public
 */
exports.getSearchSuggestions = (0, express_async_handler_1.default)(async (req, res, next) => {
    try {
        const { q, type = 'all' } = req.query;
        if (!q || typeof q !== 'string' || q.length < 2) {
            res.status(200).json({
                success: true,
                data: { suggestions: [] }
            });
            return;
        }
        const searchTerm = q.toLowerCase();
        const suggestions = {};
        if (type === 'all' || type === 'creators') {
            // Creator name suggestions
            const creatorSuggestions = await CreatorSearch_1.default.find({
                isActive: true,
                $or: [
                    { fullName: { $regex: searchTerm, $options: 'i' } },
                    { username: { $regex: searchTerm, $options: 'i' } }
                ]
            })
                .select('fullName username')
                .limit(5)
                .lean();
            suggestions.creators = creatorSuggestions;
        }
        if (type === 'all' || type === 'categories') {
            // Category suggestions
            const categorySuggestions = await CreatorSearch_1.default.aggregate([
                { $match: { isActive: true } },
                { $unwind: '$categories' },
                { $match: { categories: { $regex: searchTerm, $options: 'i' } } },
                { $group: { _id: '$categories', count: { $sum: 1 } } },
                { $sort: { count: -1 } },
                { $limit: 5 },
                { $project: { _id: 0, name: '$_id', count: 1 } }
            ]);
            suggestions.categories = categorySuggestions;
        }
        if (type === 'all' || type === 'locations') {
            // Location suggestions
            const locationSuggestions = await CreatorSearch_1.default.aggregate([
                { $match: { isActive: true } },
                {
                    $project: {
                        location: {
                            $concat: [
                                { $ifNull: ['$location.state', ''] },
                                ', ',
                                { $ifNull: ['$location.country', ''] }
                            ]
                        }
                    }
                },
                { $match: { location: { $regex: searchTerm, $options: 'i' } } },
                { $group: { _id: '$location', count: { $sum: 1 } } },
                { $sort: { count: -1 } },
                { $limit: 5 },
                { $project: { _id: 0, name: '$_id', count: 1 } }
            ]);
            suggestions.locations = locationSuggestions;
        }
        res.status(200).json({
            success: true,
            data: { suggestions }
        });
    }
    catch (error) {
        console.error('Error getting search suggestions:', error);
        res.status(500).json({
            success: false,
            message: 'Error getting search suggestions',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});
/**
 * @desc    Get trending searches and popular filters
 * @route   GET /api/search/trending
 * @access  Public
 */
exports.getTrendingSearches = (0, express_async_handler_1.default)(async (req, res) => {
    try {
        // Get popular categories
        const popularCategories = await CreatorSearch_1.default.aggregate([
            { $match: { isActive: true } },
            { $unwind: '$categories' },
            { $group: { _id: '$categories', count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 10 },
            { $project: { _id: 0, name: '$_id', count: 1 } }
        ]);
        // Get popular locations
        const popularLocations = await CreatorSearch_1.default.aggregate([
            { $match: { isActive: true, 'location.country': { $exists: true } } },
            { $group: { _id: '$location.country', count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 10 },
            { $project: { _id: 0, name: '$_id', count: 1 } }
        ]);
        // Get popular tags
        const popularTags = await CreatorSearch_1.default.aggregate([
            { $match: { isActive: true } },
            { $unwind: '$tags' },
            { $group: { _id: '$tags', count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 15 },
            { $project: { _id: 0, name: '$_id', count: 1 } }
        ]);
        res.status(200).json({
            success: true,
            data: {
                popularCategories,
                popularLocations,
                popularTags
            }
        });
    }
    catch (error) {
        console.error('Error getting trending searches:', error);
        res.status(500).json({
            success: false,
            message: 'Error getting trending searches',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});
/**
 * @desc    Sync all creator profiles to search collection
 * @route   POST /api/search/sync-all
 * @access  Private (Admin only)
 */
exports.syncAllCreators = (0, express_async_handler_1.default)(async (req, res) => {
    try {
        // Check if user is admin
        if (req.user.role !== 'admin') {
            res.status(403);
            throw new Error('Access denied. Admin role required.');
        }
        const result = await (0, searchSync_1.syncAllPublishedCreators)();
        res.status(200).json({
            success: true,
            message: 'Sync completed',
            data: result
        });
    }
    catch (error) {
        console.error('Error syncing all creators:', error);
        res.status(500).json({
            success: false,
            message: 'Error syncing creators',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});
/**
 * @desc    Get search statistics
 * @route   GET /api/search/stats
 * @access  Private (Admin only)
 */
exports.getSearchStats = (0, express_async_handler_1.default)(async (req, res) => {
    try {
        // Check if user is admin
        if (req.user.role !== 'admin') {
            res.status(403);
            throw new Error('Access denied. Admin role required.');
        }
        const stats = await CreatorSearch_1.default.aggregate([
            {
                $group: {
                    _id: null,
                    totalCreators: { $sum: 1 },
                    activeCreators: {
                        $sum: { $cond: [{ $eq: ['$isActive', true] }, 1, 0] }
                    },
                    totalCategories: { $addToSet: '$categories' },
                    totalLocations: { $addToSet: '$location.country' },
                    avgFollowers: { $avg: '$socialMedia.totalReach' }
                }
            },
            {
                $project: {
                    _id: 0,
                    totalCreators: 1,
                    activeCreators: 1,
                    totalCategories: { $size: { $reduce: { input: '$totalCategories', initialValue: [], in: { $setUnion: ['$$value', '$$this'] } } } },
                    totalLocations: { $size: { $filter: { input: '$totalLocations', cond: { $ne: ['$$this', null] } } } },
                    avgFollowers: { $round: ['$avgFollowers', 0] }
                }
            }
        ]);
        res.status(200).json({
            success: true,
            data: stats[0] || {
                totalCreators: 0,
                activeCreators: 0,
                totalCategories: 0,
                totalLocations: 0,
                avgFollowers: 0
            }
        });
    }
    catch (error) {
        console.error('Error getting search stats:', error);
        res.status(500).json({
            success: false,
            message: 'Error getting search statistics',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});
