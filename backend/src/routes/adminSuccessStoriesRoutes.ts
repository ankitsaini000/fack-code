import express from 'express';
// @ts-ignore
import * as adminSuccessStoriesController from '../controllers/adminSuccessStoriesController';

const {
  getAllSuccessStories, 
  getSuccessStoryById, 
  createSuccessStory, 
  updateSuccessStory, 
  updateSuccessStoryStatus, 
  updateSuccessStoryFeatured, 
  deleteSuccessStory, 
  getSuccessStoryStats,
  getPublishedSuccessStories,
  getFeaturedSuccessStories
} = adminSuccessStoriesController as any;
import { protect } from '../middleware/auth';

const router = express.Router();

// Get all success stories (admin only)
router.get('/', protect, getAllSuccessStories);

// Get success story statistics (admin only)
router.get('/stats', protect, getSuccessStoryStats);

// Get published success stories (public)
router.get('/published', getPublishedSuccessStories);

// Get featured success stories (public)
router.get('/featured', getFeaturedSuccessStories);

// Get single success story by ID (admin only)
router.get('/:id', protect, getSuccessStoryById);

// Create new success story (admin only)
router.post('/', protect, createSuccessStory);

// Update success story (admin only)
router.put('/:id', protect, updateSuccessStory);

// Update success story status (admin only)
router.patch('/:id/status', protect, updateSuccessStoryStatus);

// Update success story featured status (admin only)
router.patch('/:id/featured', protect, updateSuccessStoryFeatured);

// Delete success story (admin only)
router.delete('/:id', protect, deleteSuccessStory);

export default router;
