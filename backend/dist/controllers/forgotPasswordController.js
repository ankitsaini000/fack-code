"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.resendOTP = exports.resetPassword = exports.verifyForgotPasswordOTP = exports.sendForgotPasswordOTP = void 0;
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const User_1 = __importDefault(require("../models/User"));
const ForgotPassword_1 = __importDefault(require("../models/ForgotPassword"));
const sendEmail_1 = __importDefault(require("../utils/sendEmail"));
const bcrypt_1 = require("bcrypt");
const crypto_1 = __importDefault(require("crypto"));
// @desc    Send forgot password OTP
// @route   POST /api/forgot-password/send-otp
// @access  Public
exports.sendForgotPasswordOTP = (0, express_async_handler_1.default)(async (req, res) => {
    const { email } = req.body;
    if (!email) {
        res.status(400);
        throw new Error('Email is required');
    }
    // Check if user exists
    const user = await User_1.default.findOne({ email: email.toLowerCase() });
    if (!user) {
        res.status(404);
        throw new Error('User with this email does not exist');
    }
    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    // Set expiration time (10 minutes from now)
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
    // Delete any existing OTP for this email
    await ForgotPassword_1.default.deleteMany({ email: email.toLowerCase() });
    // Save new OTP
    await ForgotPassword_1.default.create({
        email: email.toLowerCase(),
        otp,
        expiresAt,
    });
    // Send email with OTP
    const emailMessage = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #4f46e5; text-align: center;">Password Reset Request</h2>
      <p>Hello ${user.fullName},</p>
      <p>You have requested to reset your password. Use the following OTP to proceed:</p>
      <div style="background-color: #f3f4f6; padding: 20px; text-align: center; border-radius: 8px; margin: 20px 0;">
        <h1 style="color: #4f46e5; font-size: 32px; margin: 0; letter-spacing: 4px;">${otp}</h1>
      </div>
      <p><strong>This OTP will expire in 10 minutes.</strong></p>
      <p>If you didn't request this password reset, please ignore this email.</p>
      <p>Best regards,<br>Your App Team</p>
    </div>
  `;
    try {
        await (0, sendEmail_1.default)({
            email: email.toLowerCase(),
            subject: 'Password Reset OTP',
            message: emailMessage,
        });
        res.status(200).json({
            success: true,
            message: 'OTP sent successfully to your email',
        });
    }
    catch (error) {
        // Delete the OTP if email sending fails
        await ForgotPassword_1.default.deleteMany({ email: email.toLowerCase() });
        console.error('Failed to send email:', error);
        res.status(500);
        throw new Error('Failed to send OTP email. Please try again.');
    }
});
// @desc    Verify forgot password OTP
// @route   POST /api/forgot-password/verify-otp
// @access  Public
exports.verifyForgotPasswordOTP = (0, express_async_handler_1.default)(async (req, res) => {
    const { email, otp } = req.body;
    if (!email || !otp) {
        res.status(400);
        throw new Error('Email and OTP are required');
    }
    // Find the OTP record
    const otpRecord = await ForgotPassword_1.default.findOne({
        email: email.toLowerCase(),
        otp,
        isUsed: false,
        expiresAt: { $gt: new Date() },
    });
    if (!otpRecord) {
        res.status(400);
        throw new Error('Invalid or expired OTP');
    }
    // Check if too many attempts
    if (otpRecord.attempts >= 3) {
        res.status(400);
        throw new Error('Too many failed attempts. Please request a new OTP.');
    }
    // Mark OTP as used
    otpRecord.isUsed = true;
    await otpRecord.save();
    // Generate a temporary reset token (valid for 15 minutes)
    const resetToken = crypto_1.default.randomBytes(32).toString('hex');
    const resetTokenExpires = new Date(Date.now() + 15 * 60 * 1000);
    // Update user with reset token
    await User_1.default.findOneAndUpdate({ email: email.toLowerCase() }, {
        resetPasswordToken: resetToken,
        resetPasswordExpires: resetTokenExpires,
    });
    res.status(200).json({
        success: true,
        message: 'OTP verified successfully',
        resetToken,
        resetTokenExpires,
    });
});
// @desc    Reset password with token
// @route   POST /api/forgot-password/reset-password
// @access  Public
exports.resetPassword = (0, express_async_handler_1.default)(async (req, res) => {
    const { email, resetToken, newPassword } = req.body;
    if (!email || !resetToken || !newPassword) {
        res.status(400);
        throw new Error('Email, reset token, and new password are required');
    }
    if (newPassword.length < 6) {
        res.status(400);
        throw new Error('Password must be at least 6 characters long');
    }
    // Find user with valid reset token
    const user = await User_1.default.findOne({
        email: email.toLowerCase(),
        resetPasswordToken: resetToken,
        resetPasswordExpires: { $gt: new Date() },
    });
    if (!user) {
        res.status(400);
        throw new Error('Invalid or expired reset token');
    }
    // Hash new password
    const hashedPassword = await (0, bcrypt_1.hash)(newPassword, 12);
    // Update user password and clear reset token
    user.passwordHash = hashedPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();
    // Delete all OTP records for this email
    await ForgotPassword_1.default.deleteMany({ email: email.toLowerCase() });
    res.status(200).json({
        success: true,
        message: 'Password reset successfully',
    });
});
// @desc    Resend OTP
// @route   POST /api/forgot-password/resend-otp
// @access  Public
exports.resendOTP = (0, express_async_handler_1.default)(async (req, res) => {
    const { email } = req.body;
    if (!email) {
        res.status(400);
        throw new Error('Email is required');
    }
    // Check if user exists
    const user = await User_1.default.findOne({ email: email.toLowerCase() });
    if (!user) {
        res.status(404);
        throw new Error('User with this email does not exist');
    }
    // Check if there's a recent OTP request (within 1 minute)
    const recentOTP = await ForgotPassword_1.default.findOne({
        email: email.toLowerCase(),
        createdAt: { $gt: new Date(Date.now() - 60 * 1000) },
    });
    if (recentOTP) {
        res.status(429);
        throw new Error('Please wait at least 1 minute before requesting another OTP');
    }
    // Generate new 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    // Set expiration time (10 minutes from now)
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
    // Delete any existing OTP for this email
    await ForgotPassword_1.default.deleteMany({ email: email.toLowerCase() });
    // Save new OTP
    await ForgotPassword_1.default.create({
        email: email.toLowerCase(),
        otp,
        expiresAt,
    });
    // Send email with new OTP
    const emailMessage = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #4f46e5; text-align: center;">New Password Reset OTP</h2>
      <p>Hello ${user.fullName},</p>
      <p>You have requested a new OTP for password reset. Use the following OTP to proceed:</p>
      <div style="background-color: #f3f4f6; padding: 20px; text-align: center; border-radius: 8px; margin: 20px 0;">
        <h1 style="color: #4f46e5; font-size: 32px; margin: 0; letter-spacing: 4px;">${otp}</h1>
      </div>
      <p><strong>This OTP will expire in 10 minutes.</strong></p>
      <p>If you didn't request this password reset, please ignore this email.</p>
      <p>Best regards,<br>Your App Team</p>
    </div>
  `;
    try {
        await (0, sendEmail_1.default)({
            email: email.toLowerCase(),
            subject: 'New Password Reset OTP',
            message: emailMessage,
        });
        res.status(200).json({
            success: true,
            message: 'New OTP sent successfully to your email',
        });
    }
    catch (error) {
        // Delete the OTP if email sending fails
        await ForgotPassword_1.default.deleteMany({ email: email.toLowerCase() });
        console.error('Failed to send email:', error);
        res.status(500);
        throw new Error('Failed to send OTP email. Please try again.');
    }
});
