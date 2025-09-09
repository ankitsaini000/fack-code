import express from 'express';
import {
  verifyPhoneToken,
  linkPhoneToUser,
  getPhoneAuthStatus,
  unlinkPhoneFromUser
} from '../controllers/phoneAuthController';
import { protect } from '../middleware/auth';

const router = express.Router();

// @route   POST /api/auth/phone/verify
// @desc    Verify Firebase phone token and authenticate/register user
// @access  Public
router.post('/verify', verifyPhoneToken);

// @route   POST /api/auth/phone/link
// @desc    Link phone number to existing authenticated user
// @access  Private
router.post('/link', protect, linkPhoneToUser);

// @route   GET /api/auth/phone/status
// @desc    Get phone authentication status for current user
// @access  Private
router.get('/status', protect, getPhoneAuthStatus);

// @route   DELETE /api/auth/phone/unlink
// @desc    Remove phone authentication from user account
// @access  Private
router.delete('/unlink', protect, unlinkPhoneFromUser);

export default router;
