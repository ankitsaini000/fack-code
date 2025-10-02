import express from 'express';
import { protect, adminOnly } from '../middleware/authMiddleware';
import { requestRefund, approveRefund, processRefund, listRefunds, listMyRefunds } from '../controllers/refundController';

const router = express.Router();

router.post('/', protect, requestRefund);
router.get('/', protect, adminOnly, listRefunds);
router.get('/me/list', protect, listMyRefunds);
router.patch('/:id/approve', protect, adminOnly, approveRefund);
router.patch('/:id/process', protect, adminOnly, processRefund);

export default router;


