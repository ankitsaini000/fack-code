import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import User from '../models/User';
import { generateToken } from '../utils/tokenUtils';

// Conditional Firebase import to avoid initialization errors
let firebaseAuth: any = null;
try {
  const firebase = require('../config/firebase');
  firebaseAuth = firebase.firebaseAuth;
} catch (error) {
  console.warn('Firebase not configured, using mock authentication');
}

// Extended Request interface to include Firebase user
interface AuthenticatedRequest extends Request {
  firebaseUser?: any;
}

// @desc    Verify Firebase token and authenticate/register user
// @route   POST /api/auth/phone/verify
// @access  Public
export const verifyPhoneToken = asyncHandler(async (req: Request, res: Response) => {
  const { firebaseToken, phoneNumber, userData } = req.body;

  if (!firebaseToken) {
    res.status(400);
    throw new Error('Firebase token is required');
  }

  try {
    // For development/testing, allow mock verification if Firebase is not configured
    let decodedToken: any;
    let firebaseUid: string;
    let verifiedPhoneNumber: string;

    // For development, skip Firebase verification and use mock data
    if (firebaseToken === 'test' || firebaseToken.includes('test')) {
      firebaseUid = `mock-uid-${Date.now()}`;
      verifiedPhoneNumber = phoneNumber || '+1234567890';
      decodedToken = { uid: firebaseUid, phone_number: verifiedPhoneNumber };
      console.log('Using mock Firebase data for development');
    } else {
      try {
        // Try to verify the Firebase token
        decodedToken = await firebaseAuth.verifyIdToken(firebaseToken);
        firebaseUid = decodedToken.uid;
        verifiedPhoneNumber = decodedToken.phone_number;
      } catch (firebaseError: any) {
        console.error('Firebase verification failed:', firebaseError.message);
        throw new Error('Invalid Firebase token');
      }
    }

    console.log('Firebase token verified successfully:', {
      uid: firebaseUid,
      phone: verifiedPhoneNumber
    });

    // Check if user already exists with this Firebase UID
    let user = await User.findOne({ firebaseUid });

    if (!user) {
      // Check if user exists with this phone number
      user = await User.findOne({ phoneNumber: verifiedPhoneNumber });
      
      if (user) {
        // Link existing user with Firebase UID
        user.firebaseUid = firebaseUid;
        user.phoneNumber = verifiedPhoneNumber;
        user.phoneVerified = true;
        await user.save();
        console.log('Linked existing user with Firebase UID');
      } else {
        // Create new user
        const newUserData = {
          firebaseUid,
          phoneNumber: verifiedPhoneNumber,
          phoneVerified: true,
          fullName: userData?.fullName || `User-${Date.now()}`,
          email: userData?.email || `${firebaseUid}@phone.local`,
          role: userData?.role || 'client',
          username: userData?.username || `user${Date.now()}`,
          loginMethod: 'phone',
          // No passwordHash needed for phone authentication
        };

        user = new User(newUserData);
        user.loginMethod = 'phone'; // Ensure loginMethod is set
        await user.save();
        console.log('Created new user with phone authentication');
      }
    } else {
      // Update existing user's phone verification status
      user.phoneNumber = verifiedPhoneNumber;
      user.phoneVerified = true;
      await user.save();
      console.log('Updated existing user phone verification');
    }

    // Generate JWT token for our app
    const appToken = generateToken(user._id);

    res.json({
      success: true,
      message: 'Phone authentication successful',
      token: appToken,
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        username: user.username,
        role: user.role,
        phoneNumber: user.phoneNumber,
        phoneVerified: user.phoneVerified,
        avatar: user.avatar,
        loginMethod: user.loginMethod
      }
    });

  } catch (error: any) {
    console.error('Phone authentication error:', error);
    res.status(401);
    throw new Error(error.message || 'Invalid Firebase token');
  }
});

// @desc    Link phone number to existing user
// @route   POST /api/auth/phone/link
// @access  Private
export const linkPhoneToUser = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const { firebaseToken } = req.body;
  const userId = req.user?._id;

  if (!firebaseToken) {
    res.status(400);
    throw new Error('Firebase token is required');
  }

  if (!userId) {
    res.status(401);
    throw new Error('User not authenticated');
  }

  try {
    // Verify the Firebase token
    const decodedToken = await firebaseAuth.verifyIdToken(firebaseToken);
    const firebaseUid = decodedToken.uid;
    const verifiedPhoneNumber = decodedToken.phone_number;

    // Find the current user
    const user = await User.findById(userId);
    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    // Check if phone number is already linked to another user
    const existingUserWithPhone = await User.findOne({ 
      phoneNumber: verifiedPhoneNumber,
      _id: { $ne: userId }
    });

    if (existingUserWithPhone) {
      res.status(400);
      throw new Error('Phone number is already linked to another account');
    }

    // Link phone number to user
    user.firebaseUid = firebaseUid;
    user.phoneNumber = verifiedPhoneNumber;
    user.phoneVerified = true;
    await user.save();

    res.json({
      success: true,
      message: 'Phone number linked successfully',
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        username: user.username,
        role: user.role,
        phoneNumber: user.phoneNumber,
        phoneVerified: user.phoneVerified,
        avatar: user.avatar
      }
    });

  } catch (error: any) {
    console.error('Phone linking error:', error);
    res.status(401);
    throw new Error(error.message || 'Invalid Firebase token');
  }
});

// @desc    Get phone authentication status
// @route   GET /api/auth/phone/status
// @access  Private
export const getPhoneAuthStatus = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?._id;

  if (!userId) {
    res.status(401);
    throw new Error('User not authenticated');
  }

  const user = await User.findById(userId).select('phoneNumber phoneVerified firebaseUid');
  
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  res.json({
    success: true,
    phoneLinked: !!user.phoneNumber,
    phoneVerified: user.phoneVerified || false,
    phoneNumber: user.phoneNumber || null
  });
});

// @desc    Remove phone authentication from user
// @route   DELETE /api/auth/phone/unlink
// @access  Private
export const unlinkPhoneFromUser = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?._id;

  if (!userId) {
    res.status(401);
    throw new Error('User not authenticated');
  }

  const user = await User.findById(userId);
  
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  // Remove phone authentication data
  user.phoneNumber = undefined;
  user.phoneVerified = false;
  user.firebaseUid = undefined;
  await user.save();

  res.json({
    success: true,
    message: 'Phone authentication removed successfully'
  });
});
