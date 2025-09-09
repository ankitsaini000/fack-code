"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const blogController_1 = require("../controllers/blogController");
const auth_1 = require("../middleware/auth");
const router = express_1.default.Router();
// Public routes (no authentication required)
router.get('/public', blogController_1.getPublishedBlogPosts); // Get published posts for public viewing
router.get('/public/:id', blogController_1.getPublishedBlogPost); // Get single published post by ID or slug
router.get('/public/category/:category', blogController_1.getBlogPostsByCategory); // Get posts by category
router.get('/public/tag/:tag', blogController_1.getBlogPostsByTag); // Get posts by tag
router.post('/public/:id/like', blogController_1.likeBlogPost); // Like a post
// Admin routes (authentication required)
router.get('/', auth_1.protect, blogController_1.getAllBlogPosts); // Get all posts (including drafts) for admin
router.get('/stats', auth_1.protect, blogController_1.getBlogStats); // Get blog statistics
router.get('/:id', auth_1.protect, blogController_1.getBlogPost); // Get single post by ID
router.post('/', auth_1.protect, blogController_1.createBlogPost); // Create new post
router.put('/:id', auth_1.protect, blogController_1.updateBlogPost); // Update post
router.delete('/:id', auth_1.protect, blogController_1.deleteBlogPost); // Delete post
exports.default = router;
