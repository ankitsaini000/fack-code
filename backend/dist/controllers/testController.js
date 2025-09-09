"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.testSearchStatus = exports.testSyncCreators = void 0;
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const creatorSearchService_1 = require("../services/creatorSearchService");
const CreatorProfile_1 = require("../models/CreatorProfile");
const CreatorSearchingData_1 = require("../models/CreatorSearchingData");
/**
 * @desc    Test endpoint to sync creators to search collection (no auth required for testing)
 * @route   POST /api/test/sync-creators
 * @access  Public (for testing only)
 */
exports.testSyncCreators = (0, express_async_handler_1.default)(async (req, res) => {
    var _a, _b, _c;
    try {
        console.log('🧪 Test sync endpoint called');
        // Get counts before sync
        const publishedCount = await CreatorProfile_1.CreatorProfile.countDocuments({
            status: 'published',
            'publishInfo.isPublished': true
        });
        const beforeSyncCount = await CreatorSearchingData_1.CreatorSearchingData.countDocuments();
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
        const sampleCreators = await CreatorProfile_1.CreatorProfile.find({
            status: 'published',
            'publishInfo.isPublished': true
        }).select('_id personalInfo.username personalInfo.firstName personalInfo.lastName').limit(5).lean();
        console.log('📝 Sample published creators:');
        sampleCreators.forEach((creator, index) => {
            var _a, _b, _c;
            console.log(`${index + 1}. ID: ${creator._id}, Username: ${((_a = creator.personalInfo) === null || _a === void 0 ? void 0 : _a.username) || 'No username'}, Name: ${(_b = creator.personalInfo) === null || _b === void 0 ? void 0 : _b.firstName} ${(_c = creator.personalInfo) === null || _c === void 0 ? void 0 : _c.lastName}`);
        });
        // Try to sync the first creator as a test
        if (sampleCreators.length > 0) {
            const testCreator = sampleCreators[0];
            console.log(`🔄 Testing sync for: ${testCreator._id}`);
            try {
                await creatorSearchService_1.CreatorSearchService.syncCreatorToSearchData(testCreator._id.toString());
                console.log('✅ Test sync successful');
                // Check if it was actually synced
                const syncedData = await CreatorSearchingData_1.CreatorSearchingData.findOne({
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
                }
                else {
                    console.log('❌ No synced data found after sync attempt');
                }
                const afterSyncCount = await CreatorSearchingData_1.CreatorSearchingData.countDocuments();
                res.status(200).json({
                    success: true,
                    message: 'Test sync completed successfully',
                    data: {
                        publishedCreators: publishedCount,
                        searchCollectionBefore: beforeSyncCount,
                        searchCollectionAfter: afterSyncCount,
                        testCreator: {
                            id: testCreator._id,
                            username: (_a = testCreator.personalInfo) === null || _a === void 0 ? void 0 : _a.username,
                            synced: !!syncedData
                        },
                        syncedData: syncedData ? {
                            username: syncedData.username,
                            firstName: syncedData.firstName,
                            lastName: syncedData.lastName,
                            categories: ((_b = syncedData.categories) === null || _b === void 0 ? void 0 : _b.length) || 0,
                            tags: ((_c = syncedData.tags) === null || _c === void 0 ? void 0 : _c.length) || 0,
                            lastSyncedAt: syncedData.lastSyncedAt
                        } : null
                    }
                });
                return;
            }
            catch (syncError) {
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
    }
    catch (error) {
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
exports.testSearchStatus = (0, express_async_handler_1.default)(async (req, res) => {
    try {
        console.log('🔍 Checking search collection status');
        const publishedCount = await CreatorProfile_1.CreatorProfile.countDocuments({
            status: 'published',
            'publishInfo.isPublished': true
        });
        const searchCount = await CreatorSearchingData_1.CreatorSearchingData.countDocuments();
        const activeSearchCount = await CreatorSearchingData_1.CreatorSearchingData.countDocuments({ isActive: true });
        // Get some sample data
        const sampleSearchData = await CreatorSearchingData_1.CreatorSearchingData.find()
            .select('username firstName lastName categories tags primaryPlatform lastSyncedAt creatorProfileId')
            .limit(3)
            .lean();
        const samplePublishedData = await CreatorProfile_1.CreatorProfile.find({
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
    }
    catch (error) {
        console.error('❌ Status check error:', error);
        res.status(500).json({
            success: false,
            message: 'Status check failed',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});
