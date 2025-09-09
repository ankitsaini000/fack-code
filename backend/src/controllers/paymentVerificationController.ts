import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import PaymentVerification from '../models/PaymentVerification';
import User from '../models/User';
import BrandVerification from '../models/BrandVerification';
import { verifyRazorpaySignature } from '../utils/razorpay';

// @desc    Store UPI verification data after successful payment
// @route   POST /api/payment-verification/upi
// @access  Private
export const storeUPIVerification = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user._id;
  const { 
    razorpay_order_id, 
    razorpay_payment_id, 
    razorpay_signature, 
    upiId, 
    name,
    amount = 100,
    currency = 'INR'
  } = req.body;

  console.log('Received UPI verification request:', {
    userId,
    razorpay_order_id,
    razorpay_payment_id,
    upiId,
    name
  });

  // Validate required fields
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !upiId || !name) {
    res.status(400);
    throw new Error('Missing required fields: razorpay_order_id, razorpay_payment_id, razorpay_signature, upiId, name');
  }

  // Verify Razorpay signature
  try {
    const isValid = verifyRazorpaySignature(razorpay_order_id, razorpay_payment_id, razorpay_signature);
    if (!isValid) {
      res.status(400);
      throw new Error('Invalid payment signature');
    }
    console.log('✅ Razorpay signature verified successfully');
  } catch (error) {
    console.error('❌ Razorpay signature verification failed:', error);
    res.status(400);
    throw new Error('Payment signature verification failed');
  }

  // Check if user exists
  const user = await User.findById(userId);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  // Check if payment verification already exists for this payment
  const existingVerification = await PaymentVerification.findOne({ 
    razorpayPaymentId: razorpay_payment_id 
  });

  if (existingVerification) {
    console.log('⚠️ Payment verification already exists for payment ID:', razorpay_payment_id);
    res.status(400);
    throw new Error('Payment verification already exists for this payment');
  }

  // Create new payment verification record
  const paymentVerification = await PaymentVerification.create({
    user: userId,
    verificationType: 'upi',
    status: 'verified',
    upiData: {
      name,
      upiId,
      isDefault: false
    },
    razorpayOrderId: razorpay_order_id,
    razorpayPaymentId: razorpay_payment_id,
    razorpaySignature: razorpay_signature,
    amount,
    currency,
    verifiedAt: new Date(),
    verificationNotes: 'UPI verification completed successfully via Razorpay payment'
  });

  console.log('✅ UPI verification data stored successfully:', {
    verificationId: paymentVerification._id,
    userId,
    upiId,
    paymentId: razorpay_payment_id,
    orderId: razorpay_order_id
  });

  res.status(201).json({
    success: true,
    message: 'UPI verification data stored successfully',
    verification: paymentVerification
  });
});

// Helper function to update brand verification status
const updateBrandVerificationStatus = async (userId: string, bankData: any) => {
  try {
    const brandVerification = await BrandVerification.findOne({ userId });
    
    if (brandVerification) {
      // Update bank account verification status
      brandVerification.payment.bank = {
        status: 'verified',
        accountHolderName: bankData.accountHolderName,
        bankName: bankData.bankName,
        accountNumber: bankData.accountNumber,
        ifscOrSwift: bankData.ifscOrSwift,
        branch: bankData.branch,
        accountType: bankData.accountType,
        verifiedAt: new Date()
      };
      
      // Save the updated verification
      await brandVerification.save();
      console.log('✅ Brand verification status updated for user:', userId);
    } else {
      console.log('⚠️ Brand verification record not found for user:', userId);
    }
  } catch (error) {
    console.error('❌ Error updating brand verification status:', error);
  }
};

// @desc    Store bank account verification data after successful payment
// @route   POST /api/payment-verification/bank-account
// @access  Private
export const storeBankAccountVerification = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user._id;
  const { 
    razorpay_order_id, 
    razorpay_payment_id, 
    razorpay_signature, 
    bankData,
    amount = 100,
    currency = 'INR'
  } = req.body;

  console.log('Received bank account verification request:', {
    userId,
    razorpay_order_id,
    razorpay_payment_id,
    accountHolderName: bankData?.accountHolderName,
    bankName: bankData?.bankName,
    accountNumber: bankData?.accountNumber ? '****' + bankData.accountNumber.slice(-4) : 'N/A'
  });

  // Validate required fields
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !bankData) {
    res.status(400);
    throw new Error('Missing required fields: razorpay_order_id, razorpay_payment_id, razorpay_signature, bankData');
  }

  // Validate bank data fields
  const requiredBankFields = ['accountHolderName', 'bankName', 'accountNumber', 'ifscOrSwift', 'branch', 'accountType'];
  for (const field of requiredBankFields) {
    if (!bankData[field]) {
      res.status(400);
      throw new Error(`Missing required bank field: ${field}`);
    }
  }

  // Verify Razorpay signature
  try {
    const isValid = verifyRazorpaySignature(razorpay_order_id, razorpay_payment_id, razorpay_signature);
    if (!isValid) {
      res.status(400);
      throw new Error('Invalid payment signature');
    }
    console.log('✅ Razorpay signature verified successfully');
  } catch (error) {
    console.error('❌ Razorpay signature verification failed:', error);
    res.status(400);
    throw new Error('Payment signature verification failed');
  }

  // Check if user exists
  const user = await User.findById(userId);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  // Check if payment verification already exists for this payment
  const existingVerification = await PaymentVerification.findOne({ 
    razorpayPaymentId: razorpay_payment_id 
  });

  if (existingVerification) {
    console.log('⚠️ Payment verification already exists for payment ID:', razorpay_payment_id);
    res.status(400);
    throw new Error('Payment verification already exists for this payment');
  }

  // Create new payment verification record
  const paymentVerification = await PaymentVerification.create({
    user: userId,
    verificationType: 'bank_account',
    status: 'verified',
    bankData: {
      accountHolderName: bankData.accountHolderName,
      bankName: bankData.bankName,
      accountNumber: bankData.accountNumber,
      ifscOrSwift: bankData.ifscOrSwift,
      branch: bankData.branch,
      accountType: bankData.accountType,
      isDefault: bankData.isDefault || false
    },
    razorpayOrderId: razorpay_order_id,
    razorpayPaymentId: razorpay_payment_id,
    razorpaySignature: razorpay_signature,
    amount,
    currency,
    verifiedAt: new Date(),
    verificationNotes: 'Bank account verification completed successfully via Razorpay payment'
  });

  // Update brand verification status
  await updateBrandVerificationStatus(userId.toString(), bankData);

  console.log('✅ Bank account verification data stored successfully:', {
    verificationId: paymentVerification._id,
    userId,
    accountHolderName: bankData.accountHolderName,
    bankName: bankData.bankName,
    paymentId: razorpay_payment_id,
    orderId: razorpay_order_id
  });

  res.status(201).json({
    success: true,
    message: 'Bank account verification data stored successfully',
    verification: paymentVerification
  });
});

// @desc    Get payment verification history for user
// @route   GET /api/payment-verification/history
// @access  Private
export const getPaymentVerificationHistory = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user._id;
  const { verificationType, status, page = 1, limit = 10 } = req.query;

  const filter: any = { user: userId };
  if (verificationType) filter.verificationType = verificationType;
  if (status) filter.status = status;

  const skip = (parseInt(page as string) - 1) * parseInt(limit as string);

  const verifications = await PaymentVerification.find(filter)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(parseInt(limit as string));

  const total = await PaymentVerification.countDocuments(filter);

  res.status(200).json({
    success: true,
    count: verifications.length,
    total,
    page: parseInt(page as string),
    pages: Math.ceil(total / parseInt(limit as string)),
    verifications
  });
});

// @desc    Get specific payment verification by ID
// @route   GET /api/payment-verification/:id
// @access  Private
export const getPaymentVerificationById = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user._id;
  const verificationId = req.params.id;

  const verification = await PaymentVerification.findOne({
    _id: verificationId,
    user: userId
  });

  if (!verification) {
    res.status(404);
    throw new Error('Payment verification not found');
  }

  res.status(200).json({
    success: true,
    verification
  });
});

// @desc    Update payment verification status (Admin only)
// @route   PUT /api/payment-verification/admin/:id/status
// @access  Private (Admin only)
export const updatePaymentVerificationStatus = asyncHandler(async (req: Request, res: Response) => {
  const { status, verificationNotes } = req.body;
  const verificationId = req.params.id;

  // Check if user is admin
  if (req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Access denied. Admin privileges required.');
  }

  if (!['pending', 'verified', 'failed'].includes(status)) {
    res.status(400);
    throw new Error('Invalid status. Must be pending, verified, or failed.');
  }

  const verification = await PaymentVerification.findById(verificationId);
  if (!verification) {
    res.status(404);
    throw new Error('Payment verification not found');
  }

  verification.status = status;
  verification.verificationNotes = verificationNotes;
  
  if (status === 'verified') {
    verification.verifiedAt = new Date();
  }

  await verification.save();

  console.log('✅ Payment verification status updated:', {
    verificationId,
    status,
    updatedBy: req.user._id
  });

  res.status(200).json({
    success: true,
    message: 'Payment verification status updated successfully',
    verification
  });
});

// @desc    Get all payment verifications (Admin only)
// @route   GET /api/payment-verification/admin/all
// @access  Private (Admin only)
export const getAllPaymentVerifications = asyncHandler(async (req: Request, res: Response) => {
  // Check if user is admin
  if (req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Access denied. Admin privileges required.');
  }

  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const status = req.query.status as string;
  const verificationType = req.query.verificationType as string;

  const filter: any = {};
  if (status) filter.status = status;
  if (verificationType) filter.verificationType = verificationType;

  const skip = (page - 1) * limit;

  const verifications = await PaymentVerification.find(filter)
    .populate('user', 'username email fullName')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await PaymentVerification.countDocuments(filter);

  res.status(200).json({
    success: true,
    count: verifications.length,
    total,
    page,
    pages: Math.ceil(total / limit),
    verifications
  });
});

// @desc    Get payment verification statistics (Admin only)
// @route   GET /api/payment-verification/admin/stats
// @access  Private (Admin only)
export const getPaymentVerificationStats = asyncHandler(async (req: Request, res: Response) => {
  // Check if user is admin
  if (req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Access denied. Admin privileges required.');
  }

  const stats = await PaymentVerification.aggregate([
    {
      $group: {
        _id: {
          verificationType: '$verificationType',
          status: '$status'
        },
        count: { $sum: 1 }
      }
    }
  ]);

  const totalVerifications = await PaymentVerification.countDocuments();
  const totalUPI = await PaymentVerification.countDocuments({ verificationType: 'upi' });
  const totalBankAccount = await PaymentVerification.countDocuments({ verificationType: 'bank_account' });
  const totalVerified = await PaymentVerification.countDocuments({ status: 'verified' });
  const totalPending = await PaymentVerification.countDocuments({ status: 'pending' });
  const totalFailed = await PaymentVerification.countDocuments({ status: 'failed' });

  res.status(200).json({
    success: true,
    stats: {
      total: totalVerifications,
      byType: {
        upi: totalUPI,
        bank_account: totalBankAccount
      },
      byStatus: {
        verified: totalVerified,
        pending: totalPending,
        failed: totalFailed
      },
      detailed: stats
    }
  });
});
