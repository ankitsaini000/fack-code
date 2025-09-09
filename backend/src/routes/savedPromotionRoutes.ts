import express from 'express';
import { 
  savePromotion, 
  unsavePromotion, 
  getSavedPromotions, 
  checkIfSaved 
} from '../controllers/savedPromotionController';
import { isAuthenticated } from '../middleware/auth';

const router = express.Router();

// All routes require authentication
router.use(isAuthenticated);

// Save a promotion
router.post('/save', savePromotion);

// Unsave a promotion
router.delete('/unsave/:promotionId', unsavePromotion);

// Get all saved promotions for the authenticated user
router.get('/', getSavedPromotions);

// Check if a specific promotion is saved by the user
router.get('/check/:promotionId', checkIfSaved);

export default router;
