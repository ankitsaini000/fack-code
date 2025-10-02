import express from 'express';
import { protect, authorize } from '../middleware/auth';
import {
  updateSubmissionStatus,
  getBrandSubmissions,
  releasePayment,
  getAllWorkSubmissionsAdmin,
  getWorkSubmissionById,
  getWorkSubmissionsByBrandId
} from '../controllers/workSubmissionController';

const router = express.Router();

// Protect all routes
router.use(protect);

// Brand routes
router.get('/brand', authorize('brand'), getBrandSubmissions);
router.put('/:submissionId/status', authorize('brand'), updateSubmissionStatus);
router.post('/:submissionId/release-payment', authorize('brand'), releasePayment);

// Admin routes
router.get('/admin/all', protect, getAllWorkSubmissionsAdmin);
router.get('/admin/brand/:brandId', protect, getWorkSubmissionsByBrandId);
// Single work submission by ID
router.get('/:id', protect, getWorkSubmissionById);

export default router; 