"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSyncStatus = exports.syncSingleCreator = exports.syncAllCreators = void 0;
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const creatorSearchService_1 = require("../services/creatorSearchService");
const CreatorProfile_1 = require("../models/CreatorProfile");
const CreatorSearchingData_1 = require("../models/CreatorSearchingData");
/**
 * @desc    Manually sync all published creators to search collection
 * @route   POST /api/sync/creators
 * @access  Private (Admin only)
 */
exports.syncAllCreators = (0, express_async_handler_1.default)(async (req, res) => {
    var _a, _b;
    try {
        console.log('Starting manual sync of all published creators...');
        // Get count before sync
        const beforeCount = await CreatorSearchingData_1.CreatorSearchingData.countDocuments();
        console.log(`Search collection has ${beforeCount} documents before sync`);
        // Find all published creators
        const publishedCreators = await CreatorProfile_1.CreatorProfile.find({
            status: 'published',
            'publishInfo.isPublished': true
        }).select('_id personalInfo.username').lean();
        console.log(`Found ${publishedCreators.length} published creators to sync`);
        if (publishedCreators.length === 0) {
            res.status(200).json({
                success: true,
                message: 'No published creators found to sync',
                data: {
                    beforeCount,
                    afterCount: beforeCount,
                    synced: 0
                }
            });
            return;
        }
        let successCount = 0;
        let errorCount = 0;
        const errors = [];
        // Sync each creator
        for (const creator of publishedCreators) {
            try {
                await creatorSearchService_1.CreatorSearchService.syncCreatorToSearchData(creator._id.toString());
                successCount++;
                console.log(`✅ Synced creator: ${((_a = creator.personalInfo) === null || _a === void 0 ? void 0 : _a.username) || creator._id}`);
            }
            catch (error) {
                errorCount++;
                const errorMsg = error instanceof Error ? error.message : 'Unknown error';
                errors.push({
                    creatorId: creator._id,
                    username: (_b = creator.personalInfo) === null || _b === void 0 ? void 0 : _b.username,
                    error: errorMsg
                });
                console.error(`❌ Failed to sync creator ${creator._id}:`, errorMsg);
            }
        }
        // Get count after sync
        const afterCount = await CreatorSearchingData_1.CreatorSearchingData.countDocuments();
        console.log(`Search collection has ${afterCount} documents after sync`);
        // Send response
        res.status(200).json({
            success: true,
            message: `Sync completed: ${successCount} successful, ${errorCount} failed`,
            data: {
                beforeCount,
                afterCount,
                totalCreators: publishedCreators.length,
                successCount,
                errorCount,
                errors: errors.length > 0 ? errors : undefined
            }
        });
    }
    catch (error) {
        console.error('Error during manual sync:', error);
        res.status(500).json({
            success: false,
            message: 'Sync failed',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});
/**
 * @desc    Sync a specific creator to search collection
 * @route   POST /api/sync/creator/:id
 * @access  Private (Admin only)
 */
exports.syncSingleCreator = (0, express_async_handler_1.default)(async (req, res) => {
    var _a, _b;
    try {
        const { id } = req.params;
        console.log(`Starting sync for creator: ${id}`);
        // Check if creator exists and is published
        const creator = await CreatorProfile_1.CreatorProfile.findById(id).select('status publishInfo personalInfo.username').lean();
        if (!creator) {
            res.status(404).json({
                success: false,
                message: 'Creator not found'
            });
            return;
        }
        if (creator.status !== 'published' || !((_a = creator.publishInfo) === null || _a === void 0 ? void 0 : _a.isPublished)) {
            res.status(400).json({
                success: false,
                message: 'Creator profile is not published'
            });
            return;
        }
        // Sync the creator
        await creatorSearchService_1.CreatorSearchService.syncCreatorToSearchData(id);
        // Check if data was created/updated
        const searchData = await CreatorSearchingData_1.CreatorSearchingData.findOne({
            creatorProfileId: id
        }).lean();
        res.status(200).json({
            success: true,
            message: 'Creator synced successfully',
            data: {
                creatorId: id,
                username: (_b = creator.personalInfo) === null || _b === void 0 ? void 0 : _b.username,
                synced: !!searchData,
                searchData: searchData ? {
                    username: searchData.username,
                    firstName: searchData.firstName,
                    lastName: searchData.lastName,
                    categories: searchData.categories,
                    tags: searchData.tags,
                    primaryPlatform: searchData.primaryPlatform,
                    lastSyncedAt: searchData.lastSyncedAt
                } : null
            }
        });
    }
    catch (error) {
        console.error(`Error syncing creator ${req.params.id}:`, error);
        res.status(500).json({
            success: false,
            message: 'Sync failed',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});
/**
 * @desc    Get search collection status
 * @route   GET /api/sync/status
 * @access  Private (Admin only)
 */
exports.getSyncStatus = (0, express_async_handler_1.default)(async (req, res) => {
    try {
        // Count published creators
        const publishedCount = await CreatorProfile_1.CreatorProfile.countDocuments({
            status: 'published',
            'publishInfo.isPublished': true
        });
        // Count search collection documents
        const searchCount = await CreatorSearchingData_1.CreatorSearchingData.countDocuments();
        const activeSearchCount = await CreatorSearchingData_1.CreatorSearchingData.countDocuments({ isActive: true });
        // Get sample search data
        const sampleSearchData = await CreatorSearchingData_1.CreatorSearchingData.find()
            .select('username firstName lastName categories tags primaryPlatform lastSyncedAt')
            .limit(5)
            .lean();
        res.status(200).json({
            success: true,
            data: {
                publishedCreators: publishedCount,
                searchCollectionTotal: searchCount,
                searchCollectionActive: activeSearchCount,
                syncCoverage: publishedCount > 0 ? ((activeSearchCount / publishedCount) * 100).toFixed(1) + '%' : '0%',
                sampleData: sampleSearchData
            }
        });
    }
    catch (error) {
        console.error('Error getting sync status:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to get sync status',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});
