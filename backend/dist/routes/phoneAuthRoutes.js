"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const phoneAuthController_1 = require("../controllers/phoneAuthController");
const auth_1 = require("../middleware/auth");
const router = express_1.default.Router();
// @route   POST /api/auth/phone/verify
// @desc    Verify Firebase phone token and authenticate/register user
// @access  Public
router.post('/verify', phoneAuthController_1.verifyPhoneToken);
// @route   POST /api/auth/phone/link
// @desc    Link phone number to existing authenticated user
// @access  Private
router.post('/link', auth_1.protect, phoneAuthController_1.linkPhoneToUser);
// @route   GET /api/auth/phone/status
// @desc    Get phone authentication status for current user
// @access  Private
router.get('/status', auth_1.protect, phoneAuthController_1.getPhoneAuthStatus);
// @route   DELETE /api/auth/phone/unlink
// @desc    Remove phone authentication from user account
// @access  Private
router.delete('/unlink', auth_1.protect, phoneAuthController_1.unlinkPhoneFromUser);
exports.default = router;
