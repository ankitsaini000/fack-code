"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const authMiddleware_1 = require("../middleware/authMiddleware");
const creatorPaymentVerificationController_1 = require("../controllers/creatorPaymentVerificationController");
const router = express_1.default.Router();
// All routes are protected
router.use(authMiddleware_1.protect);
// @route   POST /api/creator-payment-verification/upi
// @desc    Store UPI verification data after successful payment
// @access  Private
router.post('/upi', creatorPaymentVerificationController_1.storeUPIVerification);
// @route   POST /api/creator-payment-verification/card
// @desc    Store card verification data after successful payment
// @access  Private
router.post('/card', creatorPaymentVerificationController_1.storeCardVerification);
// @route   GET /api/creator-payment-verification/history
// @desc    Get payment verification history for creator
// @access  Private
router.get('/history', creatorPaymentVerificationController_1.getPaymentVerificationHistory);
// @route   GET /api/creator-payment-verification/:id
// @desc    Get specific payment verification by ID
// @access  Private
router.get('/:id', creatorPaymentVerificationController_1.getPaymentVerificationById);
exports.default = router;
