"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const forgotPasswordController_1 = require("../controllers/forgotPasswordController");
const router = express_1.default.Router();
// @route   POST /api/forgot-password/send-otp
// @desc    Send forgot password OTP to user's email
// @access  Public
router.post('/send-otp', forgotPasswordController_1.sendForgotPasswordOTP);
// @route   POST /api/forgot-password/verify-otp
// @desc    Verify the OTP sent to user's email
// @access  Public
router.post('/verify-otp', forgotPasswordController_1.verifyForgotPasswordOTP);
// @route   POST /api/forgot-password/reset-password
// @desc    Reset password using the reset token
// @access  Public
router.post('/reset-password', forgotPasswordController_1.resetPassword);
// @route   POST /api/forgot-password/resend-otp
// @desc    Resend OTP to user's email
// @access  Public
router.post('/resend-otp', forgotPasswordController_1.resendOTP);
exports.default = router;
