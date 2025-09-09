"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.syncAllPublishedCreators = exports.removeCreatorFromSearch = exports.syncCreatorToSearch = void 0;
const CreatorSearch_1 = __importDefault(require("../models/CreatorSearch"));
const CreatorProfile_1 = require("../models/CreatorProfile");
/**
 * Utility functions for syncing creator profiles to search collection
 */
/**
 * Sync a creator profile to the search collection
 */
const syncCreatorToSearch = async (creatorProfile) => {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j;
    try {
        console.log('🔄 Starting sync process for creator profile:', {
            profileId: creatorProfile._id,
            userId: creatorProfile.userId,
            status: creatorProfile.status,
            username: (_a = creatorProfile.personalInfo) === null || _a === void 0 ? void 0 : _a.username
        });
        const searchData = {
            userId: creatorProfile.userId,
            creatorProfileId: creatorProfile._id,
            username: (_b = creatorProfile.personalInfo) === null || _b === void 0 ? void 0 : _b.username,
            firstName: (_c = creatorProfile.personalInfo) === null || _c === void 0 ? void 0 : _c.firstName,
            lastName: (_d = creatorProfile.personalInfo) === null || _d === void 0 ? void 0 : _d.lastName,
            location: (_e = creatorProfile.personalInfo) === null || _e === void 0 ? void 0 : _e.location,
            categories: (_f = creatorProfile.professionalInfo) === null || _f === void 0 ? void 0 : _f.categories,
            subcategories: (_g = creatorProfile.professionalInfo) === null || _g === void 0 ? void 0 : _g.subcategories,
            tags: (_h = creatorProfile.professionalInfo) === null || _h === void 0 ? void 0 : _h.tags,
            eventAvailability: (_j = creatorProfile.professionalInfo) === null || _j === void 0 ? void 0 : _j.eventAvailability,
            socialMedia: creatorProfile.socialMedia
        };
        console.log('📊 Search data to be synced:', searchData);
        // Use upsert to create or update
        const result = await CreatorSearch_1.default.findOneAndUpdate({ creatorProfileId: creatorProfile._id }, { $set: searchData }, {
            upsert: true,
            new: true,
            runValidators: true
        });
        console.log('✅ Sync completed successfully:', {
            searchRecordId: result._id,
            username: result.username,
            isActive: result.isActive
        });
        return result;
    }
    catch (error) {
        console.error('❌ Error syncing creator profile to search collection:', error);
        console.error('Error details:', {
            message: error instanceof Error ? error.message : 'Unknown error',
            stack: error instanceof Error ? error.stack : undefined
        });
        throw error;
    }
};
exports.syncCreatorToSearch = syncCreatorToSearch;
/**
 * Remove a creator from the search collection (soft delete)
 */
const removeCreatorFromSearch = async (creatorProfileId) => {
    try {
        const result = await CreatorSearch_1.default.findOneAndUpdate({ creatorProfileId }, { $set: { isActive: false } }, { new: true });
        return result;
    }
    catch (error) {
        console.error('Error removing creator from search collection:', error);
        throw error;
    }
};
exports.removeCreatorFromSearch = removeCreatorFromSearch;
/**
 * Sync all published creator profiles to search collection
 */
const syncAllPublishedCreators = async () => {
    try {
        const publishedProfiles = await CreatorProfile_1.CreatorProfile.find({ status: 'published' });
        let syncedCount = 0;
        let errorCount = 0;
        for (const profile of publishedProfiles) {
            try {
                await (0, exports.syncCreatorToSearch)(profile);
                syncedCount++;
            }
            catch (error) {
                console.error(`Error syncing profile ${profile._id}:`, error);
                errorCount++;
            }
        }
        console.log(`✅ Sync completed: ${syncedCount} synced, ${errorCount} errors`);
        return { syncedCount, errorCount, total: publishedProfiles.length };
    }
    catch (error) {
        console.error('Error in bulk sync operation:', error);
        throw error;
    }
};
exports.syncAllPublishedCreators = syncAllPublishedCreators;
