import express from 'express';
import {
  createContactInfo,
  getAllContactInfo,
  getContactInfoById,
  updateContactInfoStatus,
  deleteContactInfo,
  getContactInfoStats
} from '../controllers/contactInfoController';
import {
  validateCreateContactInfo,
  validateUpdateContactInfo,
  validateGetContactInfo,
  validateContactInfoQuery
} from '../middleware/contactInfoValidation';
import { protect as authenticateToken } from '../middleware/auth';

const router = express.Router();

// Test route to verify this router is being loaded
router.get('/test', (req, res) => {
  res.json({ message: 'ContactInfo routes are working!' });
});

// Public routes (no authentication required)
router.post('/', validateCreateContactInfo, createContactInfo);

// Protected routes (authentication required)
router.get('/', authenticateToken, validateContactInfoQuery, getAllContactInfo);
router.get('/stats', authenticateToken, getContactInfoStats);
router.get('/:id', authenticateToken, validateGetContactInfo, getContactInfoById);
router.put('/:id', authenticateToken, validateUpdateContactInfo, updateContactInfoStatus);
router.delete('/:id', authenticateToken, validateGetContactInfo, deleteContactInfo);

export default router;
