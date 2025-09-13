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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
// @ts-ignore
const adminSuccessStoriesController = __importStar(require("../controllers/adminSuccessStoriesController"));
const { getAllSuccessStories, getSuccessStoryById, createSuccessStory, updateSuccessStory, updateSuccessStoryStatus, updateSuccessStoryFeatured, deleteSuccessStory, getSuccessStoryStats, getPublishedSuccessStories, getFeaturedSuccessStories } = adminSuccessStoriesController;
const auth_1 = require("../middleware/auth");
const router = express_1.default.Router();
// Get all success stories (admin only)
router.get('/', auth_1.protect, getAllSuccessStories);
// Get success story statistics (admin only)
router.get('/stats', auth_1.protect, getSuccessStoryStats);
// Get published success stories (public)
router.get('/published', getPublishedSuccessStories);
// Get featured success stories (public)
router.get('/featured', getFeaturedSuccessStories);
// Get single success story by ID (admin only)
router.get('/:id', auth_1.protect, getSuccessStoryById);
// Create new success story (admin only)
router.post('/', auth_1.protect, createSuccessStory);
// Update success story (admin only)
router.put('/:id', auth_1.protect, updateSuccessStory);
// Update success story status (admin only)
router.patch('/:id/status', auth_1.protect, updateSuccessStoryStatus);
// Update success story featured status (admin only)
router.patch('/:id/featured', auth_1.protect, updateSuccessStoryFeatured);
// Delete success story (admin only)
router.delete('/:id', auth_1.protect, deleteSuccessStory);
exports.default = router;
