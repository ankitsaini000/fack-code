'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react';
import { 
  User as FirebaseUser,
  onAuthStateChanged,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  PhoneAuthProvider,
  linkWithCredential,
  signInWithCredential,
  updateProfile
} from 'firebase/auth';
import { auth } from '../config/firebase';

interface FirebaseContextType {
  firebaseUser: FirebaseUser | null;
  loading: boolean;
  recaptchaVerifier: RecaptchaVerifier | null;
  setupRecaptcha: (containerId: string) => void;
  sendOTP: (phoneNumber: string) => Promise<{ success: boolean; error?: string }>;
  verifyOTP: (verificationId: string, otp: string) => Promise<{ success: boolean; error?: string; user?: FirebaseUser }>;
  linkPhoneToUser: (phoneNumber: string, verificationId: string, otp: string) => Promise<{ success: boolean; error?: string }>;
}

const FirebaseContext = createContext<FirebaseContextType | null>(null);

interface FirebaseProviderProps {
  children: ReactNode;
}

export const FirebaseProvider: React.FC<FirebaseProviderProps> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [recaptchaVerifier, setRecaptchaVerifier] = useState<RecaptchaVerifier | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const setupRecaptcha = useCallback((containerId: string) => {
    try {
      // Clear any existing recaptcha
      if (recaptchaVerifier) {
        recaptchaVerifier.clear();
      }

      // Try to use reCAPTCHA Enterprise if available
      const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_ENTERPRISE_SITE_KEY;
      
      const verifier = new RecaptchaVerifier(auth, containerId, {
        size: 'invisible',
        callback: () => {
          console.log('reCAPTCHA solved');
        },
        'expired-callback': () => {
          console.log('reCAPTCHA expired');
        },
        // Use Enterprise site key if available
        ...(recaptchaSiteKey && { sitekey: recaptchaSiteKey })
      });

      setRecaptchaVerifier(verifier);
      return verifier;
    } catch (error) {
      console.error('Error setting up reCAPTCHA:', error);
      return null;
    }
  }, []); // Remove recaptchaVerifier dependency to prevent circular dependency

  const sendOTP = async (phoneNumber: string): Promise<{ success: boolean; error?: string }> => {
    try {
      if (!recaptchaVerifier) {
        return { success: false, error: 'reCAPTCHA not set up. Please try again.' };
      }

      const confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, recaptchaVerifier);
      
      // Store the verification ID in session storage for later use
      sessionStorage.setItem('verificationId', confirmationResult.verificationId);
      
      return { success: true };
    } catch (error: any) {
      console.error('Error sending OTP:', error);
      return { 
        success: false, 
        error: error.message || 'Failed to send OTP. Please try again.' 
      };
    }
  };

  const verifyOTP = async (verificationId: string, otp: string): Promise<{ success: boolean; error?: string; user?: FirebaseUser }> => {
    try {
      const credential = PhoneAuthProvider.credential(verificationId, otp);
      const result = await signInWithCredential(auth, credential);
      
      if (result.user) {
        // Get Firebase ID token for backend verification
        const firebaseToken = await result.user.getIdToken();
        
        // Send to backend for user creation/authentication
        try {
          const { verifyFirebasePhoneToken } = await import('../services/api');
          const backendResult = await verifyFirebasePhoneToken(
            firebaseToken, 
            result.user.phoneNumber || '',
            {
              fullName: result.user.displayName || `User-${Date.now()}`,
              role: 'creator' // Default role, can be customized
            }
          );
          
          if (backendResult.success) {
            // Store backend JWT token and user data
            localStorage.setItem('token', backendResult.token);
            localStorage.setItem('user', JSON.stringify(backendResult.user));
            
            return { success: true, user: result.user };
          } else {
            return { success: false, error: backendResult.message || 'Backend authentication failed' };
          }
        } catch (backendError: any) {
          console.error('Backend authentication error:', backendError);
          return { success: false, error: backendError.message || 'Failed to authenticate with backend' };
        }
      } else {
        return { success: false, error: 'Failed to verify OTP' };
      }
    } catch (error: any) {
      console.error('Error verifying OTP:', error);
      return { 
        success: false, 
        error: error.message || 'Failed to verify OTP. Please check the code and try again.' 
      };
    }
  };

  const linkPhoneToUser = async (phoneNumber: string, verificationId: string, otp: string): Promise<{ success: boolean; error?: string }> => {
    try {
      if (!firebaseUser) {
        return { success: false, error: 'No user logged in' };
      }

      const credential = PhoneAuthProvider.credential(verificationId, otp);
      await linkWithCredential(firebaseUser, credential);
      
      return { success: true };
    } catch (error: any) {
      console.error('Error linking phone to user:', error);
      return { 
        success: false, 
        error: error.message || 'Failed to link phone number to account.' 
      };
    }
  };

  return (
    <FirebaseContext.Provider
      value={{
        firebaseUser,
        loading,
        recaptchaVerifier,
        setupRecaptcha,
        sendOTP,
        verifyOTP,
        linkPhoneToUser,
      }}
    >
      {children}
    </FirebaseContext.Provider>
  );
};

export const useFirebase = (): FirebaseContextType => {
  const context = useContext(FirebaseContext);
  if (!context) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
};
