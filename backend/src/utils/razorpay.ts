import Razorpay from 'razorpay';
import crypto from 'crypto';

// Initialize Razorpay only if environment variables are available
let razorpay: Razorpay | null = null;

if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
  razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
} else {
  console.warn('Razorpay environment variables not configured. Payment features will be disabled.');
}

// Create a new Razorpay order (for payments/transactions)
export const createRazorpayOrder = async (amount: number, currency = 'INR', receipt = '', notes = {}) => {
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

// Verify Razorpay payment signature (for verification)
export const verifyRazorpaySignature = (orderId: string, paymentId: string, signature: string) => {
  if (!process.env.RAZORPAY_KEY_SECRET) {
    throw new Error('Razorpay key secret not configured. Please set RAZORPAY_KEY_SECRET environment variable.');
  }
  
  const hmac = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET);
  hmac.update(orderId + '|' + paymentId);
  const generatedSignature = hmac.digest('hex');
  return generatedSignature === signature;
};

export default razorpay; 