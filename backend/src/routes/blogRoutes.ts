import express from 'express';
import {
  getAllBlogPosts,
  getPublishedBlogPosts,
  getBlogPost,
  getPublishedBlogPost,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
  getBlogStats,
  likeBlogPost,
  getBlogPostsByCategory,
  getBlogPostsByTag
} from '../controllers/blogController';
import { protect } from '../middleware/auth';

const router = express.Router();

// Public routes (no authentication required)
router.get('/public', getPublishedBlogPosts); // Get published posts for public viewing
router.get('/public/:id', getPublishedBlogPost); // Get single published post by ID or slug
router.get('/public/category/:category', getBlogPostsByCategory); // Get posts by category
router.get('/public/tag/:tag', getBlogPostsByTag); // Get posts by tag
router.post('/public/:id/like', likeBlogPost); // Like a post

// Admin routes (authentication required)
router.get('/', protect, getAllBlogPosts); // Get all posts (including drafts) for admin
router.get('/stats', protect, getBlogStats); // Get blog statistics
router.get('/:id', protect, getBlogPost); // Get single post by ID
router.post('/', protect, createBlogPost); // Create new post
router.put('/:id', protect, updateBlogPost); // Update post
router.delete('/:id', protect, deleteBlogPost); // Delete post

export default router;
