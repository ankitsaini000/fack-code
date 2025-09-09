'use client';

import React, { useState, useEffect, useRef } from 'react';
import { X, CheckCircle, AlertCircle, Loader2, Phone, ArrowLeft } from 'lucide-react';
import { useFirebase } from '../context/FirebaseContext';
import { toast } from 'react-hot-toast';

interface FirebaseOTPVerificationProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (phoneNumber: string) => void;
  onSkip?: () => void;
  title?: string;
  description?: string;
}

export const FirebaseOTPVerification: React.FC<FirebaseOTPVerificationProps> = ({
  isOpen,
  onClose,
  onSuccess,
  onSkip,
  title = "Verify Your Phone",
  description = "Enter your phone number to receive a 6-digit verification code."
}) => {
  const { setupRecaptcha, sendOTP, verifyOTP } = useFirebase();
  
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [verificationId, setVerificationId] = useState('');
  const [countdown, setCountdown] = useState(0);
  
  const recaptchaContainerRef = useRef<HTMLDivElement>(null);
  const otpInputRef = useRef<HTMLInputElement>(null);

  // Countdown timer for resend
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  // Setup reCAPTCHA when modal opens
  useEffect(() => {
    if (isOpen && recaptchaContainerRef.current) {
      setupRecaptcha('recaptcha-container');
    }
  }, [isOpen, setupRecaptcha]);

  // Focus OTP input when step changes
  useEffect(() => {
    if (step === 'otp' && otpInputRef.current) {
      otpInputRef.current.focus();
    }
  }, [step]);

  const handleSendOTP = async () => {
    if (!phoneNumber.match(/^\+?\d{10,15}$/)) {
      setError('Please enter a valid phone number');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await sendOTP(phoneNumber);
      
      if (result.success) {
        setVerificationId(sessionStorage.getItem('verificationId') || '');
        setStep('otp');
        setCountdown(60); // 60 second countdown
        toast.success('Verification code sent successfully!');
      } else {
        setError(result.error || 'Failed to send verification code');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to send verification code');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    if (otp.length !== 6) {
      setError('Please enter a 6-digit verification code');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await verifyOTP(verificationId, otp);
      
      if (result.success) {
        toast.success('Phone number verified successfully!');
        onSuccess(phoneNumber);
        handleClose();
      } else {
        setError(result.error || 'Invalid verification code');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to verify code');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (countdown > 0) return;
    
    setLoading(true);
    setError('');

    try {
      const result = await sendOTP(phoneNumber);
      
      if (result.success) {
        setVerificationId(sessionStorage.getItem('verificationId') || '');
        setCountdown(60);
        toast.success('Verification code resent successfully!');
      } else {
        setError(result.error || 'Failed to resend verification code');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to resend verification code');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setStep('phone');
    setPhoneNumber('');
    setOtp('');
    setError('');
    setLoading(false);
    setCountdown(0);
    onClose();
  };

  const handleSkip = () => {
    if (onSkip) {
      onSkip();
    }
    handleClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-8 max-w-md w-full relative animate-fade-in">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 focus:outline-none"
          aria-label="Close"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center w-16 h-16 rounded-full bg-green-50 mb-4 mx-auto">
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
          <p className="text-gray-600 text-sm">{description}</p>
        </div>

        {/* reCAPTCHA Container */}
        <div id="recaptcha-container" ref={recaptchaContainerRef} className="mb-4"></div>

        {/* Phone Number Step */}
        {step === 'phone' && (
          <div className="space-y-4">
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="tel"
                  id="phone"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition"
                  placeholder="+1234567890"
                  autoFocus
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Enter your phone number with country code (e.g., +1 for US)
              </p>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-600 text-sm">
                <AlertCircle className="w-4 h-4" />
                {error}
              </div>
            )}

            <div className="space-y-3">
              <button
                onClick={handleSendOTP}
                disabled={loading || !phoneNumber}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-green-600 to-green-500 text-white font-semibold text-lg shadow hover:from-green-700 hover:to-green-600 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  'Send Code'
                )}
              </button>
              
              {onSkip && (
                <button
                  onClick={handleSkip}
                  className="w-full py-2 text-gray-500 hover:text-gray-700 text-sm"
                >
                  Skip for now
                </button>
              )}
            </div>
          </div>
        )}

        {/* OTP Verification Step */}
        {step === 'otp' && (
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
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-2xl text-center tracking-widest focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition"
                placeholder="000000"
                maxLength={6}
                autoFocus
              />
              <p className="text-xs text-gray-500 mt-1 text-center">
                Enter the 6-digit code sent to {phoneNumber}
              </p>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-600 text-sm">
                <AlertCircle className="w-4 h-4" />
                {error}
              </div>
            )}

            <div className="space-y-3">
              <button
                onClick={handleVerifyOTP}
                disabled={loading || otp.length !== 6}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-green-600 to-green-500 text-white font-semibold text-lg shadow hover:from-green-700 hover:to-green-600 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  'Verify & Continue'
                )}
              </button>

              <div className="flex items-center justify-between">
                <button
                  onClick={() => setStep('phone')}
                  className="flex items-center gap-2 text-gray-500 hover:text-gray-700 text-sm"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Change Number
                </button>
                
                <button
                  onClick={handleResendOTP}
                  disabled={countdown > 0 || loading}
                  className="text-green-600 hover:text-green-700 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {countdown > 0 ? `Resend in ${countdown}s` : 'Resend Code'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
