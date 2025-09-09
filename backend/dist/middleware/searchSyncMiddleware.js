"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.syncAllPublishedCreators = exports.syncCreatorProfile = exports.syncAfterUpdate = exports.removeCreatorFromSearch = exports.syncCreatorToSearch = void 0;
const CreatorSearch_1 = __importDefault(require("../models/CreatorSearch"));
const CreatorProfile_1 = require("../models/CreatorProfile");
/**
 * Middleware to sync creator profile data to search collection
 * This should be called after successful creator profile create/update operations
 */
const syncCreatorToSearch = async (req, res, next) => {
    try {
        // Only sync if the profile is published
        if (req.body.status === 'published' || (res.locals.creatorProfile && res.locals.creatorProfile.status === 'published')) {
            const profile = res.locals.creatorProfile || req.body;
            if (profile && profile._id) {
                await CreatorSearch_1.default.syncFromCreatorProfile(profile);
                console.log(`✅ Synced creator profile ${profile._id} to search collection`);
            }
        }
        next();
    }
    catch (error) {
        console.error('Error syncing creator to search collection:', error);
        // Don't fail the request if sync fails, just log the error
        next();
    }
};
exports.syncCreatorToSearch = syncCreatorToSearch;
/**
 * Middleware to remove creator from search collection
 * This should be called when a creator profile is deleted or suspended
 */
const removeCreatorFromSearch = async (req, res, next) => {
    var _a;
    try {
        const profileId = req.params.id || req.body._id || ((_a = res.locals.creatorProfile) === null || _a === void 0 ? void 0 : _a._id);
        if (profileId) {
            await CreatorSearch_1.default.removeFromSearch(profileId);
            console.log(`✅ Removed creator profile ${profileId} from search collection`);
        }
        next();
    }
    catch (error) {
        console.error('Error removing creator from search collection:', error);
        // Don't fail the request if removal fails, just log the error
        next();
    }
};
exports.removeCreatorFromSearch = removeCreatorFromSearch;
/**
 * Middleware to sync creator profile after successful update
 * This middleware should be placed after the main update operation
 */
const syncAfterUpdate = async (req, res, next) => {
    try {
        // Get the updated profile from the response
        const updatedProfile = res.locals.updatedProfile || res.locals.creatorProfile;
        if (updatedProfile && updatedProfile.status === 'published') {
            await CreatorSearch_1.default.syncFromCreatorProfile(updatedProfile);
            console.log(`✅ Synced updated creator profile ${updatedProfile._id} to search collection`);
        }
        next();
    }
    catch (error) {
        console.error('Error syncing updated creator to search collection:', error);
        next();
    }
};
exports.syncAfterUpdate = syncAfterUpdate;
/**
 * Utility function to sync a specific creator profile
 * Can be called from controllers or other services
 */
const syncCreatorProfile = async (creatorProfileId) => {
    try {
        const profile = await CreatorProfile_1.CreatorProfile.findById(creatorProfileId);
        if (profile && profile.status === 'published') {
            await CreatorSearch_1.default.syncFromCreatorProfile(profile);
            console.log(`✅ Synced creator profile ${creatorProfileId} to search collection`);
            return true;
        }
        return false;
    }
    catch (error) {
        console.error(`Error syncing creator profile ${creatorProfileId}:`, error);
        return false;
    }
};
exports.syncCreatorProfile = syncCreatorProfile;
/**
 * Utility function to sync all published creator profiles
 * Useful for initial setup or bulk operations
 */
const syncAllPublishedCreators = async () => {
    try {
        const publishedProfiles = await CreatorProfile_1.CreatorProfile.find({ status: 'published' });
        let syncedCount = 0;
        let errorCount = 0;
        for (const profile of publishedProfiles) {
            try {
                await CreatorSearch_1.default.syncFromCreatorProfile(profile);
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
