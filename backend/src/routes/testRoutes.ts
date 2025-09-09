import express from 'express';
import { testSearchFunctionality, testCreatorStatus, testAllPublishedCreators, testDebugSearch, testBasicSearch } from '../controllers/testController';

const router = express.Router();

// Test routes (no auth required for testing)
router.get('/creator-status', testCreatorStatus);
router.get('/search-test', testSearchFunctionality);
router.get('/all-published-creators', testAllPublishedCreators);
router.get('/debug-search', testDebugSearch);
router.get('/basic-search', testBasicSearch);

export default router;
