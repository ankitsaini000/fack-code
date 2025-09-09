"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyRazorpaySignature = exports.createRazorpayOrder = void 0;
const razorpay_1 = __importDefault(require("razorpay"));
const crypto_1 = __importDefault(require("crypto"));
// Initialize Razorpay only if environment variables are available
let razorpay = null;
if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
    razorpay = new razorpay_1.default({
        key_id: process.env.RAZORPAY_KEY_ID,
        key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
}
else {
    console.warn('Razorpay environment variables not configured. Payment features will be disabled.');
}
// Create a new Razorpay order (for payments/transactions)
const createRazorpayOrder = async (amount, currency = 'INR', receipt = '', notes = {}) => {
    if (!razorpay) {
        throw new Error('Razorpay not configured. Please set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET environment variables.');
    }
    const options = {
        amount: Math.round(amount * 100), // Amount in paise
        currency,
        receipt,
        payment_capture: 1,
        notes,
    };
    return await razorpay.orders.create(options);
};
exports.createRazorpayOrder = createRazorpayOrder;
// Verify Razorpay payment signature (for verification)
const verifyRazorpaySignature = (orderId, paymentId, signature) => {
    if (!process.env.RAZORPAY_KEY_SECRET) {
        throw new Error('Razorpay key secret not configured. Please set RAZORPAY_KEY_SECRET environment variable.');
    }
    const hmac = crypto_1.default.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET);
    hmac.update(orderId + '|' + paymentId);
    const generatedSignature = hmac.digest('hex');
    return generatedSignature === signature;
};
exports.verifyRazorpaySignature = verifyRazorpaySignature;
exports.default = razorpay;
