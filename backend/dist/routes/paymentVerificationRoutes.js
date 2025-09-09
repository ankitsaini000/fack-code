"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const authMiddleware_1 = require("../middleware/authMiddleware");
const paymentVerificationController_1 = require("../controllers/paymentVerificationController");
const router = express_1.default.Router();
// All routes are protected
router.use(authMiddleware_1.protect);
// @route   POST /api/payment-verification/upi
// @desc    Store UPI verification data after successful payment
// @access  Private
router.post('/upi', paymentVerificationController_1.storeUPIVerification);
// @route   POST /api/payment-verification/bank-account
// @desc    Store bank account verification data after successful payment
// @access  Private
router.post('/bank-account', paymentVerificationController_1.storeBankAccountVerification);
// @route   GET /api/payment-verification/history
// @desc    Get payment verification history for user
// @access  Private
router.get('/history', paymentVerificationController_1.getPaymentVerificationHistory);
// @route   GET /api/payment-verification/:id
// @desc    Get specific payment verification by ID
// @access  Private
router.get('/:id', paymentVerificationController_1.getPaymentVerificationById);
// Admin routes
// @route   PUT /api/payment-verification/admin/:id/status
// @desc    Update payment verification status (Admin only)
// @access  Private (Admin only)
router.put('/admin/:id/status', paymentVerificationController_1.updatePaymentVerificationStatus);
// @route   GET /api/payment-verification/admin/all
// @desc    Get all payment verifications (Admin only)
// @access  Private (Admin only)
router.get('/admin/all', paymentVerificationController_1.getAllPaymentVerifications);
// @route   GET /api/payment-verification/admin/stats
// @desc    Get payment verification statistics (Admin only)
// @access  Private (Admin only)
router.get('/admin/stats', paymentVerificationController_1.getPaymentVerificationStats);
exports.default = router;
