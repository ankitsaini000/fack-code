'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useFirebase } from '../../context/FirebaseContext';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-hot-toast';

interface PhoneAuthProps {
  onSuccess?: (phoneNumber: string) => void;
  onCancel?: () => void;
  mode?: 'login' | 'signup' | 'link';
  className?: string;
}

const PhoneAuth: React.FC<PhoneAuthProps> = ({ 
  onSuccess, 
  onCancel, 
  mode = 'login',
  className = '' 
}) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [verificationId, setVerificationId] = useState('');
  
  const { setupRecaptcha, sendOTP, verifyOTP, linkPhoneToUser, recaptchaVerifier } = useFirebase();
  const { user } = useAuth();
  
  const recaptchaContainerRef = useRef<HTMLDivElement>(null);
  const otpInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (step === 'otp' && otpInputRef.current) {
      otpInputRef.current.focus();
    }
  }, [step]);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  useEffect(() => {
    if (recaptchaContainerRef.current && !recaptchaVerifier) {
      setupRecaptcha(recaptchaContainerRef.current.id);
    }
  }, []); // Only run once when component mounts

  const handleSendOTP = async () => {
    if (!phoneNumber.trim()) {
      toast.error('Please enter a valid phone number');
      return;
    }

    // Format phone number to international format if not already
    let formattedPhone = phoneNumber.trim();
    if (!formattedPhone.startsWith('+')) {
      formattedPhone = `+${formattedPhone}`;
    }

    setLoading(true);
    try {
      const result = await sendOTP(formattedPhone);
      
      if (result.success) {
        setStep('otp');
        setCountdown(60); // 60 second countdown
        toast.success('OTP sent successfully!');
      } else {
        toast.error(result.error || 'Failed to send OTP');
      }
    } catch (error) {
      toast.error('Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    if (!otp.trim() || otp.length !== 6) {
      toast.error('Please enter a valid 6-digit OTP');
      return;
    }

    setLoading(true);
    try {
      const storedVerificationId = sessionStorage.getItem('verificationId');
      if (!storedVerificationId) {
        toast.error('Verification session expired. Please try again.');
        setStep('phone');
        return;
      }

      let result;
      if (mode === 'link' && user) {
        result = await linkPhoneToUser(phoneNumber, storedVerificationId, otp);
      } else {
        result = await verifyOTP(storedVerificationId, otp);
      }

      if (result.success) {
        toast.success('Phone number verified successfully!');
        onSuccess?.(phoneNumber);
        
        // Clear session storage
        sessionStorage.removeItem('verificationId');
      } else {
        toast.error(result.error || 'Failed to verify OTP');
      }
    } catch (error) {
      toast.error('Failed to verify OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (countdown > 0) return;
    
    setLoading(true);
    try {
      const result = await sendOTP(phoneNumber);
      
      if (result.success) {
        setCountdown(60);
        toast.success('OTP resent successfully!');
      } else {
        toast.error(result.error || 'Failed to resend OTP');
      }
    } catch (error) {
      toast.error('Failed to resend OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleBackToPhone = () => {
    setStep('phone');
    setOtp('');
    setCountdown(0);
    sessionStorage.removeItem('verificationId');
  };

  const formatPhoneNumber = (value: string) => {
    // Remove all non-digit characters except +
    const cleaned = value.replace(/[^\d+]/g, '');
    
    // Ensure it starts with +
    if (!cleaned.startsWith('+')) {
      return `+${cleaned}`;
    }
    
    return cleaned;
  };

  if (step === 'phone') {
    return (
      <div className={`max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg ${className}`}>
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {mode === 'login' ? 'Sign in with Phone' : 
             mode === 'signup' ? 'Sign up with Phone' : 'Link Phone Number'}
          </h2>
          <p className="text-gray-600">
            {mode === 'login' ? 'Enter your phone number to receive a verification code' :
             mode === 'signup' ? 'Enter your phone number to create your account' :
             'Link your phone number to your account'}
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(formatPhoneNumber(e.target.value))}
              placeholder="+1234567890"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              disabled={loading}
            />
            <p className="text-xs text-gray-500 mt-1">
              Enter your phone number with country code (e.g., +1 for US)
            </p>
          </div>

          {/* reCAPTCHA container */}
          <div id="recaptcha-container" ref={recaptchaContainerRef}></div>

          <div className="flex space-x-3">
            <button
              onClick={handleSendOTP}
              disabled={loading || !phoneNumber.trim()}
              className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Sending...' : 'Send OTP'}
            </button>
            
            {onCancel && (
              <button
                onClick={onCancel}
                className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg ${className}`}>
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Verify OTP</h2>
        <p className="text-gray-600">
          Enter the 6-digit code sent to <span className="font-medium">{phoneNumber}</span>
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="otp" className="block text-sm font-medium text-gray-700 mb-2">
            Verification Code
          </label>
          <input
            ref={otpInputRef}
            type="text"
            id="otp"
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="123456"
            maxLength={6}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-center text-lg font-mono focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            disabled={loading}
          />
        </div>

        <div className="flex space-x-3">
          <button
            onClick={handleVerifyOTP}
            disabled={loading || otp.length !== 6}
            className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>
          
          <button
            onClick={handleBackToPhone}
            className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
          >
            Back
          </button>
        </div>

        <div className="text-center">
          <button
            onClick={handleResendOTP}
            disabled={countdown > 0 || loading}
            className="text-blue-600 hover:text-blue-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {countdown > 0 ? `Resend in ${countdown}s` : 'Resend OTP'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PhoneAuth;
