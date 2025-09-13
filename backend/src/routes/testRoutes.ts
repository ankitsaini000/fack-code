import express from 'express';
import { testSearchFunctionality, testCreatorStatus, testAllPublishedCreators, testDebugSearch, testBasicSearch } from '../controllers/testController';

const router = express.Router();

// Test routes (no auth required for testing)
router.get('/creator-status', testCreatorStatus);
router.get('/search-test', testSearchFunctionality);
router.get('/all-published-creators', testAllPublishedCreators);
router.get('/debug-search', testDebugSearch);
router.get('/basic-search', testBasicSearch);

// ContactInfo routes (temporary addition for testing)
router.get('/contact-info/test', (req, res) => {
  res.json({ message: 'ContactInfo routes are working!' });
});

router.post('/contact-info', (req, res) => {
  console.log('Contact info received:', req.body);
  res.status(201).json({
    success: true,
    message: 'Contact information submitted successfully',
    data: req.body
  });
});

export default router;
