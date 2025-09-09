"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importStar(require("mongoose"));
const creatorSearchSchema = new mongoose_1.Schema({
    userId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    },
    creatorProfileId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'CreatorProfile',
        required: true,
        unique: true,
        index: true
    },
    // Basic Info
    username: {
        type: String,
        trim: true,
        index: true
    },
    firstName: {
        type: String,
        trim: true,
        index: true
    },
    lastName: {
        type: String,
        trim: true,
        index: true
    },
    fullName: {
        type: String,
        trim: true,
        index: true
    },
    // Location
    location: {
        state: {
            type: String,
            trim: true,
            index: true
        },
        country: {
            type: String,
            trim: true,
            index: true
        },
        fullLocation: {
            type: String,
            trim: true,
            index: true
        }
    },
    // Professional Data
    categories: [{
            type: String,
            trim: true,
            index: true
        }],
    subcategories: [{
            type: String,
            trim: true,
            index: true
        }],
    tags: [{
            type: String,
            trim: true,
            index: true
        }],
    // Event Availability
    eventAvailability: {
        available: {
            type: Boolean,
            default: false,
            index: true
        },
        eventTypes: [{
                type: String,
                trim: true,
                index: true
            }],
        pricing: String,
        requirements: String,
        travelWillingness: {
            type: Boolean,
            default: false,
            index: true
        },
        preferredLocations: [{
                type: String,
                trim: true,
                index: true
            }],
        leadTime: Number
    },
    // Social Media
    socialMedia: {
        instagram: {
            handle: {
                type: String,
                trim: true,
                index: true
            },
            followers: {
                type: Number,
                index: true
            }
        },
        youtube: {
            handle: {
                type: String,
                trim: true,
                index: true
            },
            subscribers: {
                type: Number,
                index: true
            }
        },
        tiktok: {
            handle: {
                type: String,
                trim: true,
                index: true
            },
            followers: {
                type: Number,
                index: true
            }
        },
        twitter: {
            handle: {
                type: String,
                trim: true,
                index: true
            },
            followers: {
                type: Number,
                index: true
            }
        },
        facebook: {
            handle: {
                type: String,
                trim: true,
                index: true
            },
            followers: {
                type: Number,
                index: true
            }
        },
        linkedin: {
            handle: {
                type: String,
                trim: true,
                index: true
            },
            connections: {
                type: Number,
                index: true
            }
        },
        website: {
            url: {
                type: String,
                trim: true
            }
        },
        totalReach: {
            type: Number,
            index: true
        },
        primaryPlatform: {
            type: String,
            trim: true,
            index: true
        }
    },
    // Search Optimization
    searchText: {
        type: String,
        index: 'text' // Text index for full-text search
    },
    isActive: {
        type: Boolean,
        default: true,
        index: true
    },
    lastUpdated: {
        type: Date,
        default: Date.now,
        index: true
    }
}, {
    timestamps: true,
    collection: 'creatorsearches'
});
// Compound indexes for complex queries
creatorSearchSchema.index({
    categories: 1,
    'location.country': 1,
    'eventAvailability.available': 1
});
creatorSearchSchema.index({
    subcategories: 1,
    'location.state': 1,
    isActive: 1
});
creatorSearchSchema.index({
    tags: 1,
    'socialMedia.totalReach': -1,
    isActive: 1
});
creatorSearchSchema.index({
    'eventAvailability.eventTypes': 1,
    'eventAvailability.travelWillingness': 1,
    isActive: 1
});
// Text index for full-text search
creatorSearchSchema.index({
    searchText: 'text',
    fullName: 'text',
    username: 'text'
});
// Pre-save middleware to update computed fields
creatorSearchSchema.pre('save', function (next) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v;
    // Update fullName
    if (this.firstName || this.lastName) {
        this.fullName = `${this.firstName || ''} ${this.lastName || ''}`.trim();
    }
    // Update fullLocation
    if (((_a = this.location) === null || _a === void 0 ? void 0 : _a.state) || ((_b = this.location) === null || _b === void 0 ? void 0 : _b.country)) {
        this.location.fullLocation = `${this.location.state || ''} ${this.location.country || ''}`.trim();
    }
    // Update searchText for full-text search
    const searchFields = [
        this.username,
        this.firstName,
        this.lastName,
        this.fullName,
        (_c = this.location) === null || _c === void 0 ? void 0 : _c.state,
        (_d = this.location) === null || _d === void 0 ? void 0 : _d.country,
        (_e = this.location) === null || _e === void 0 ? void 0 : _e.fullLocation,
        ...(this.categories || []),
        ...(this.subcategories || []),
        ...(this.tags || []),
        ...(((_f = this.eventAvailability) === null || _f === void 0 ? void 0 : _f.eventTypes) || []),
        ...(((_g = this.eventAvailability) === null || _g === void 0 ? void 0 : _g.preferredLocations) || []),
        (_j = (_h = this.socialMedia) === null || _h === void 0 ? void 0 : _h.instagram) === null || _j === void 0 ? void 0 : _j.handle,
        (_l = (_k = this.socialMedia) === null || _k === void 0 ? void 0 : _k.youtube) === null || _l === void 0 ? void 0 : _l.handle,
        (_o = (_m = this.socialMedia) === null || _m === void 0 ? void 0 : _m.tiktok) === null || _o === void 0 ? void 0 : _o.handle,
        (_q = (_p = this.socialMedia) === null || _p === void 0 ? void 0 : _p.twitter) === null || _q === void 0 ? void 0 : _q.handle,
        (_s = (_r = this.socialMedia) === null || _r === void 0 ? void 0 : _r.facebook) === null || _s === void 0 ? void 0 : _s.handle,
        (_u = (_t = this.socialMedia) === null || _t === void 0 ? void 0 : _t.linkedin) === null || _u === void 0 ? void 0 : _u.handle,
        (_v = this.socialMedia) === null || _v === void 0 ? void 0 : _v.primaryPlatform
    ].filter(Boolean);
    this.searchText = searchFields.join(' ');
    // Update lastUpdated
    this.lastUpdated = new Date();
    next();
});
// Static method to sync from CreatorProfile
creatorSearchSchema.statics.syncFromCreatorProfile = async function (creatorProfile) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    try {
        const searchData = {
            userId: creatorProfile.userId,
            creatorProfileId: creatorProfile._id,
            username: (_a = creatorProfile.personalInfo) === null || _a === void 0 ? void 0 : _a.username,
            firstName: (_b = creatorProfile.personalInfo) === null || _b === void 0 ? void 0 : _b.firstName,
            lastName: (_c = creatorProfile.personalInfo) === null || _c === void 0 ? void 0 : _c.lastName,
            location: (_d = creatorProfile.personalInfo) === null || _d === void 0 ? void 0 : _d.location,
            categories: (_e = creatorProfile.professionalInfo) === null || _e === void 0 ? void 0 : _e.categories,
            subcategories: (_f = creatorProfile.professionalInfo) === null || _f === void 0 ? void 0 : _f.subcategories,
            tags: (_g = creatorProfile.professionalInfo) === null || _g === void 0 ? void 0 : _g.tags,
            eventAvailability: (_h = creatorProfile.professionalInfo) === null || _h === void 0 ? void 0 : _h.eventAvailability,
            socialMedia: creatorProfile.socialMedia
        };
        // Use upsert to create or update
        const result = await this.findOneAndUpdate({ creatorProfileId: creatorProfile._id }, { $set: searchData }, {
            upsert: true,
            new: true,
            runValidators: true
        });
        return result;
    }
    catch (error) {
        console.error('Error syncing creator profile to search collection:', error);
        throw error;
    }
};
// Static method to remove from search collection
creatorSearchSchema.statics.removeFromSearch = async function (creatorProfileId) {
    try {
        const result = await this.findOneAndUpdate({ creatorProfileId }, { $set: { isActive: false } }, { new: true });
        return result;
    }
    catch (error) {
        console.error('Error removing creator from search collection:', error);
        throw error;
    }
};
const CreatorSearch = mongoose_1.default.model('CreatorSearch', creatorSearchSchema);
exports.default = CreatorSearch;
