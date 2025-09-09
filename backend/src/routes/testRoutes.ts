import express from 'express';
import { testSyncCreators, testSearchStatus } from '../controllers/testController';

const router = express.Router();

// Test routes (no auth required for testing)
router.get('/search-status', testSearchStatus);
router.post('/sync-creators', testSyncCreators);

export default router;
