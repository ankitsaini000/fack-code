import express from 'express';
import { syncAllCreators, syncSingleCreator, getSyncStatus } from '../controllers/syncController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

// All routes require authentication
router.use(protect);

// Get sync status
router.get('/status', getSyncStatus);

// Sync all creators
router.post('/creators', syncAllCreators);

// Sync single creator
router.post('/creator/:id', syncSingleCreator);

export default router;
