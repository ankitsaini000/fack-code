"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPaymentVerificationById = exports.getPaymentVerificationHistory = exports.storeCardVerification = exports.storeUPIVerification = void 0;
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const CreatorPaymentVerification_1 = __importDefault(require("../models/CreatorPaymentVerification"));
const CreatorBankAccount_1 = __importDefault(require("../models/CreatorBankAccount"));
const CreatorVerification_1 = __importDefault(require("../models/CreatorVerification"));
// Store UPI verification data
exports.storeUPIVerification = (0, express_async_handler_1.default)(async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature, name, upiId, bankName, accountNumber } = req.body;
        const creatorId = req.user.id;
        if (!creatorId) {
            res.status(401).json({
                success: false,
                message: 'User not authenticated'
            });
            return;
        }
        // Create payment verification record
        const paymentVerification = new CreatorPaymentVerification_1.default({
            creator: creatorId,
            verificationType: 'upi',
            status: 'verified',
            upiData: {
                name,
                upiId,
                bankName,
                accountNumber,
                isDefault: true
            },
            razorpayOrderId: razorpay_order_id,
            razorpayPaymentId: razorpay_payment_id,
            razorpaySignature: razorpay_signature,
            amount: 100,
            currency: 'INR',
            verifiedAt: new Date()
        });
        await paymentVerification.save();
        // Also store in creatorBankAccount collection
        const bankAccount = new CreatorBankAccount_1.default({
            creator: creatorId,
            accountHolderName: name,
            bankName,
            accountNumber,
            upiId,
            isDefault: true,
            accountType: 'savings'
        });
        await bankAccount.save();
        // Update CreatorVerification model to mark UPI payment as verified
        await CreatorVerification_1.default.findOneAndUpdate({ userId: creatorId }, {
            $set: {
                'payment.upi.status': 'verified',
                'payment.upi.verifiedAt': new Date(),
                'payment.upi.upiId': upiId
            }
        }, { new: true, upsert: true });
        res.status(201).json({
            success: true,
            message: 'UPI verification stored successfully',
            paymentVerification,
            bankAccount
        });
    }
    catch (error) {
        console.error('Error storing UPI verification:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to store UPI verification',
            error: error.message
        });
    }
});
// Store card verification data
exports.storeCardVerification = (0, express_async_handler_1.default)(async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature, accountHolderName, bankName, accountNumber, expiryDate, branch, ifscOrSwift, accountType } = req.body;
        const creatorId = req.user.id;
        if (!creatorId) {
            res.status(401).json({
                success: false,
                message: 'User not authenticated'
            });
            return;
        }
        // Create payment verification record
        const paymentVerification = new CreatorPaymentVerification_1.default({
            creator: creatorId,
            verificationType: 'card',
            status: 'verified',
            cardData: {
                accountHolderName,
                bankName,
                accountNumber,
                expiryDate,
                branch,
                ifscOrSwift,
                accountType,
                isDefault: true
            },
            razorpayOrderId: razorpay_order_id,
            razorpayPaymentId: razorpay_payment_id,
            razorpaySignature: razorpay_signature,
            amount: 100,
            currency: 'INR',
            verifiedAt: new Date()
        });
        await paymentVerification.save();
        // Also store in creatorBankAccount collection
        const bankAccount = new CreatorBankAccount_1.default({
            creator: creatorId,
            accountHolderName,
            bankName,
            accountNumber,
            expiryDate,
            branch,
            ifscOrSwift,
            accountType,
            isDefault: true
        });
        await bankAccount.save();
        // Update CreatorVerification model to mark card payment as verified
        await CreatorVerification_1.default.findOneAndUpdate({ userId: creatorId }, {
            $set: {
                'payment.card.status': 'verified',
                'payment.card.verifiedAt': new Date(),
                'payment.card.lastFourDigits': accountNumber.slice(-4),
                'payment.card.cardType': 'debit'
            }
        }, { new: true, upsert: true });
        res.status(201).json({
            success: true,
            message: 'Card verification stored successfully',
            paymentVerification,
            bankAccount
        });
    }
    catch (error) {
        console.error('Error storing card verification:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to store card verification',
            error: error.message
        });
    }
});
// Get payment verification history
exports.getPaymentVerificationHistory = (0, express_async_handler_1.default)(async (req, res) => {
    try {
        const creatorId = req.user.id;
        if (!creatorId) {
            res.status(401).json({
                success: false,
                message: 'User not authenticated'
            });
            return;
        }
        const verifications = await CreatorPaymentVerification_1.default.find({ creator: creatorId })
            .sort({ createdAt: -1 })
            .populate('creator', 'name email');
        res.status(200).json({
            success: true,
            verifications
        });
    }
    catch (error) {
        console.error('Error fetching payment verification history:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch payment verification history',
            error: error.message
        });
    }
});
// Get specific payment verification by ID
exports.getPaymentVerificationById = (0, express_async_handler_1.default)(async (req, res) => {
    try {
        const { id } = req.params;
        const creatorId = req.user.id;
        if (!creatorId) {
            res.status(401).json({
                success: false,
                message: 'User not authenticated'
            });
            return;
        }
        const verification = await CreatorPaymentVerification_1.default.findOne({
            _id: id,
            creator: creatorId
        }).populate('creator', 'name email');
        if (!verification) {
            res.status(404).json({
                success: false,
                message: 'Payment verification not found'
            });
            return;
        }
        res.status(200).json({
            success: true,
            verification
        });
    }
    catch (error) {
        console.error('Error fetching payment verification:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch payment verification',
            error: error.message
        });
    }
});
