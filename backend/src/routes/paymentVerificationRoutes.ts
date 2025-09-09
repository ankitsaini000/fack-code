import express from 'express';
import { protect } from '../middleware/authMiddleware';
import {
  storeUPIVerification,
  storeBankAccountVerification,
  getPaymentVerificationHistory,
  getPaymentVerificationById,
  updatePaymentVerificationStatus,
  getAllPaymentVerifications,
  getPaymentVerificationStats
} from '../controllers/paymentVerificationController';

const router = express.Router();

// All routes are protected
router.use(protect);

// @route   POST /api/payment-verification/upi
// @desc    Store UPI verification data after successful payment
// @access  Private
router.post('/upi', storeUPIVerification);

// @route   POST /api/payment-verification/bank-account
// @desc    Store bank account verification data after successful payment
// @access  Private
router.post('/bank-account', storeBankAccountVerification);

// @route   GET /api/payment-verification/history
// @desc    Get payment verification history for user
// @access  Private
router.get('/history', getPaymentVerificationHistory);

// @route   GET /api/payment-verification/:id
// @desc    Get specific payment verification by ID
// @access  Private
router.get('/:id', getPaymentVerificationById);

// Admin routes
// @route   PUT /api/payment-verification/admin/:id/status
// @desc    Update payment verification status (Admin only)
// @access  Private (Admin only)
router.put('/admin/:id/status', updatePaymentVerificationStatus);

// @route   GET /api/payment-verification/admin/all
// @desc    Get all payment verifications (Admin only)
// @access  Private (Admin only)
router.get('/admin/all', getAllPaymentVerifications);

// @route   GET /api/payment-verification/admin/stats
// @desc    Get payment verification statistics (Admin only)
// @access  Private (Admin only)
router.get('/admin/stats', getPaymentVerificationStats);

export default router;
