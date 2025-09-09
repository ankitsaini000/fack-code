import express from 'express';
import {
  sendForgotPasswordOTP,
  verifyForgotPasswordOTP,
  resetPassword,
  resendOTP,
} from '../controllers/forgotPasswordController';

const router = express.Router();

// @route   POST /api/forgot-password/send-otp
// @desc    Send forgot password OTP to user's email
// @access  Public
router.post('/send-otp', sendForgotPasswordOTP);

// @route   POST /api/forgot-password/verify-otp
// @desc    Verify the OTP sent to user's email
// @access  Public
router.post('/verify-otp', verifyForgotPasswordOTP);

// @route   POST /api/forgot-password/reset-password
// @desc    Reset password using the reset token
// @access  Public
router.post('/reset-password', resetPassword);

// @route   POST /api/forgot-password/resend-otp
// @desc    Resend OTP to user's email
// @access  Public
router.post('/resend-otp', resendOTP);

export default router;
