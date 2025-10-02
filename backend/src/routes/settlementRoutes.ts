import express from 'express';
import { protect, adminOnly } from '../middleware/authMiddleware';
import { createSettlement, listSettlements, getSettlementById, markSettlementProcessed, listMySettlements, backfillSettlements } from '../controllers/settlementController';

const router = express.Router();

router.post('/', protect, adminOnly, createSettlement);
router.get('/me/list', protect, listMySettlements);
router.post('/backfill', protect, adminOnly, backfillSettlements);
router.get('/', protect, adminOnly, listSettlements);
router.get('/:id', protect, adminOnly, getSettlementById);
router.patch('/:id/status', protect, adminOnly, markSettlementProcessed);

export default router;



