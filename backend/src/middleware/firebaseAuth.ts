import { Request, Response, NextFunction } from 'express';
import { firebaseAuth } from '../config/firebase';

// Extended Request interface to include Firebase user
interface AuthenticatedRequest extends Request {
  firebaseUser?: any;
}

// Middleware to verify Firebase ID token
export const verifyFirebaseToken = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'No Firebase token provided'
      });
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    try {
      // Verify the Firebase ID token
      const decodedToken = await firebaseAuth.verifyIdToken(token);
      req.firebaseUser = decodedToken;
      next();
    } catch (error: any) {
      console.error('Firebase token verification failed:', error);
      return res.status(401).json({
        success: false,
        message: 'Invalid Firebase token',
        error: error.message
      });
    }
  } catch (error: any) {
    console.error('Firebase middleware error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Optional Firebase token verification (doesn't throw error if no token)
export const optionalFirebaseAuth = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      // No token provided, continue without setting firebaseUser
      return next();
    }

    const token = authHeader.substring(7);

    try {
      const decodedToken = await firebaseAuth.verifyIdToken(token);
      req.firebaseUser = decodedToken;
    } catch (error) {
      // Token is invalid, but don't throw error - just continue without firebaseUser
      console.warn('Invalid Firebase token provided, continuing without auth');
    }

    next();
  } catch (error: any) {
    console.error('Firebase optional middleware error:', error);
    next(); // Continue even if there's an error
  }
};
