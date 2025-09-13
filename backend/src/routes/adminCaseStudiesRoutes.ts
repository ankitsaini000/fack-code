import express from 'express';
// @ts-ignore
import * as adminCaseStudiesController from '../controllers/adminCaseStudiesController';

const {
  getAllCaseStudies, 
  getCaseStudyById, 
  createCaseStudy, 
  updateCaseStudy, 
  updateCaseStudyStatus, 
  updateCaseStudyFeatured, 
  deleteCaseStudy, 
  getCaseStudyStats,
  getPublishedCaseStudies
} = adminCaseStudiesController as any;
import { protect } from '../middleware/auth';

const router = express.Router();

// Get all case studies (admin only)
router.get('/', protect, getAllCaseStudies);

// Get case study statistics (admin only)
router.get('/stats', protect, getCaseStudyStats);

// Get published case studies (public)
router.get('/published', getPublishedCaseStudies);

// Get single case study by ID (admin only)
router.get('/:id', protect, getCaseStudyById);

// Create new case study (admin only)
router.post('/', protect, createCaseStudy);

// Update case study (admin only)
router.put('/:id', protect, updateCaseStudy);

// Update case study status (admin only)
router.patch('/:id/status', protect, updateCaseStudyStatus);

// Update case study featured status (admin only)
router.patch('/:id/featured', protect, updateCaseStudyFeatured);

// Delete case study (admin only)
router.delete('/:id', protect, deleteCaseStudy);

export default router;
