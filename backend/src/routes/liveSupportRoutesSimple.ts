import { Router } from 'express';
import {
  createSupportMessage,
  getAllSupportMessages,
  getSupportMessageById,
  updateSupportMessage,
  markMessageAsRead,
  getSupportStats,
  getUserSupportMessages,
  deleteSupportMessage,
  validateLiveSupportMessage,
} from '../controllers/liveSupportControllerSimple';
import { protect } from '../middleware/auth';

const router = Router();

// Public routes (for users to submit support messages)
router.post('/submit', validateLiveSupportMessage, createSupportMessage);

// Protected routes (require authentication)
router.get('/user/:userId', protect, getUserSupportMessages);

// Admin routes (require admin authentication)
router.get('/admin/all', protect, getAllSupportMessages);
router.get('/admin/stats', protect, getSupportStats);
router.get('/admin/:id', protect, getSupportMessageById);
router.put('/admin/:id', protect, updateSupportMessage);
router.patch('/admin/:id/read', protect, markMessageAsRead);
router.delete('/admin/:id', protect, deleteSupportMessage);

export default router;
