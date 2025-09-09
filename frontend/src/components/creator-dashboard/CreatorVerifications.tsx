"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
import {
  Mail,
  Phone,
  CreditCard,
  UserCheck,
  CheckCircle,
  AlertCircle,
  ChevronRight,
  IndianRupee,
  FileText,
  X
} from "lucide-react";
import { submitCreatorVerification, getCreatorVerificationStatus, submitCreatorEmailVerification, verifyCreatorEmailCode, submitCreatorPhoneVerification, verifyCreatorPhoneCode } from '@/services/creatorApi';
import { toast } from 'react-hot-toast';
import axios from 'axios';

const VERIFICATION_TYPES = [
  { key: 'email', label: 'Email', icon: <Mail className="w-5 h-5 text-purple-600" /> },
  { key: 'phone', label: 'Phone', icon: <Phone className="w-5 h-5 text-orange-600" /> },
  { key: 'pan', label: 'PAN', icon: <FileText className="w-5 h-5 text-blue-600" /> },
  { key: 'identity', label: 'Identity', icon: <UserCheck className="w-5 h-5 text-green-600" /> },
  { key: 'payment', label: 'Payment Method', icon: <div className="flex items-center space-x-1"><CreditCard className="w-5 h-5 text-green-600" /><span className="text-gray-400">/</span><IndianRupee className="w-5 h-5 text-purple-600" /></div> },
];

const statusMeta = {
  pending: {
    color: 'bg-orange-100 text-orange-800',
    label: 'Pending',
    icon: <AlertCircle className="w-3 h-3 mr-1" />,
  },
  processing: {
    color: 'bg-blue-100 text-blue-800',
    label: 'Processing',
    icon: <AlertCircle className="w-3 h-3 mr-1" />,
  },
  verified: {
    color: 'bg-green-100 text-green-800',
    label: 'Verified',
    icon: <CheckCircle className="w-3 h-3 mr-1" />,
  },
  rejected: {
    color: 'bg-red-100 text-red-800',
    label: 'Rejected',
    icon: <AlertCircle className="w-3 h-3 mr-1" />,
  },
};

const initialStatus = {
  email: { status: 'pending' },
  phone: { status: 'pending' },
  pan: { status: 'pending' },
  identity: { status: 'pending' },
  payment: { status: 'pending' },
};

type VerificationType = 'email' | 'phone' | 'pan' | 'identity' | 'payment';
type Status = 'pending' | 'processing' | 'verified' | 'rejected';
type PaymentMethod = 'upi' | 'card';

const IDENTITY_DOC_OPTIONS = [
  '', 'Aadhaar Card', 'Passport', 'Driving License', 'Voter ID'
];
const IDENTITY_DOC_LABELS: Record<string, string> = {
  'Aadhaar Card': 'Aadhaar Number',
  'Passport': 'Passport Number',
  'Driving License': 'Driving License Number',
  'Voter ID': 'Voter ID Number',
};





export default function CreatorVerifications() {
  const router = useRouter();
  const [verificationStatus, setVerificationStatus] = useState<any>(initialStatus);
  const [modalType, setModalType] = useState<VerificationType | null>(null);
  const [form, setForm] = useState<any>({});
  const [fileValue, setFileValue] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [emailStep, setEmailStep] = useState<'input' | 'verify' | 'success'>('input');
  const [emailLoading, setEmailLoading] = useState(false);
  const [emailVerificationCode, setEmailVerificationCode] = useState('');
  const [phoneStep, setPhoneStep] = useState<'input' | 'verify' | 'success'>('input');
  const [phoneLoading, setPhoneLoading] = useState(false);
  const [phoneVerificationCode, setPhoneVerificationCode] = useState('');
  
  // Payment verification states
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod>('upi');
  const [paymentForm, setPaymentForm] = useState({
    name: '',
    upiId: '',
    // Card fields
    accountHolderName: '',
    bankName: '',
    accountNumber: '',
    expiryDate: '',
    branch: '',
    ifscOrSwift: '',
    accountType: 'savings'
  });
  const [paymentLoading, setPaymentLoading] = useState(false);

  // Fetch current verification status on mount
  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const res = await getCreatorVerificationStatus();
        if (res && res.verification) {
          const verification = res.verification;
          
          // Check if payment verification is completed
          let paymentStatus = 'pending';
          
          if (verification.payment) {
            // Check UPI verification status
            if (verification.payment.upi && verification.payment.upi.status === 'verified') {
              paymentStatus = 'verified';
            }
            // Check card verification status  
            else if (verification.payment.card && verification.payment.card.status === 'verified') {
              paymentStatus = 'verified';
            }
          }
          
          // Update verification status with proper payment status
          const updatedVerification = {
            ...verification,
            payment: {
              ...verification.payment,
              status: paymentStatus
            }
          };
          
          console.log('Loaded verification status:', updatedVerification);
          setVerificationStatus(updatedVerification);
        }
      } catch (err) {
        console.error('Failed to fetch creator verification status:', err);
      }
    };
    fetchStatus();
  }, []);

  const openModal = (type: VerificationType) => {
    if (type === 'payment') {
      setShowPaymentModal(true);
      return;
    }
    setModalType(type);
    setForm({});
    setFileValue(null);
  };

  const closeModal = () => {
    setModalType(null);
    setForm({});
    setFileValue(null);
  };

  const closePaymentModal = () => {
    setShowPaymentModal(false);
    setSelectedPaymentMethod('upi');
    setPaymentForm({
      name: '',
      upiId: '',
      accountHolderName: '',
      bankName: '',
      accountNumber: '',
      expiryDate: '',
      branch: '',
      ifscOrSwift: '',
      accountType: 'savings'
    });
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'file') {
      setFileValue((e.target as HTMLInputElement).files?.[0] || null);
    } else {
      if (name === 'upiId') {
        console.log('📝 UPI ID changed:', value);
      }
      setForm((prev: any) => ({ ...prev, [name]: value }));
    }
  };

  const handlePaymentFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setPaymentForm(prev => ({ ...prev, [name]: value }));
  };

  const refreshPaymentVerificationStatus = async () => {
    try {
      const res = await getCreatorVerificationStatus();
      if (res && res.verification) {
        const verification = res.verification;
        
        // Check if payment verification is completed
        let paymentStatus = 'pending';
        
        if (verification.payment) {
          // Check UPI verification status
          if (verification.payment.upi && verification.payment.upi.status === 'verified') {
            paymentStatus = 'verified';
          }
          // Check card verification status  
          else if (verification.payment.card && verification.payment.card.status === 'verified') {
            paymentStatus = 'verified';
          }
        }
        
        // Update verification status with proper payment status
        const updatedVerification = {
          ...verification,
          payment: {
            ...verification.payment,
            status: paymentStatus
          }
        };
        
        console.log('Refreshed verification status:', updatedVerification);
        setVerificationStatus(updatedVerification);
      }
    } catch (error) {
      console.error('Error refreshing payment verification status:', error);
    }
  };



  // Razorpay integration
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (document.getElementById('razorpay-sdk')) {
        resolve(true);
        return;
      }
      const script = document.createElement('script');
      script.id = 'razorpay-sdk';
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => {
        resolve(true);
      };
      script.onerror = () => {
        resolve(false);
      };
      document.body.appendChild(script);
    });
  };

  const handlePaymentVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedPaymentMethod === 'upi') {
      if (!paymentForm.name || !paymentForm.upiId) {
        toast.error('Please fill in all UPI details');
        return;
      }
    } else if (selectedPaymentMethod === 'card') {
      if (!paymentForm.accountHolderName || !paymentForm.bankName || !paymentForm.accountNumber || 
          !paymentForm.expiryDate || !paymentForm.branch || !paymentForm.ifscOrSwift || !paymentForm.accountType) {
        toast.error('Please fill in all card details');
        return;
      }
    }

    setPaymentLoading(true);

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('User not authenticated');
      }

      // Create Razorpay order for verification (₹1 verification fee)
      const orderAmount = 100; // ₹1 in paise for verification
      const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      
      const orderRes = await fetch(`${API_BASE_URL}/payments/razorpay/order`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          amount: orderAmount,
          currency: 'INR',
          receipt: `payment_verification_${Date.now()}`
        })
      });

      const orderData = await orderRes.json();
      if (!orderData.success || !orderData.order) {
        throw new Error('Failed to create Razorpay order');
      }

      // Load Razorpay script
      const loaded = await loadRazorpayScript();
      if (!loaded) {
        throw new Error('Failed to load Razorpay SDK');
      }

      // Open Razorpay checkout
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderData.order.amount,
        currency: orderData.order.currency,
        name: 'Payment Method Verification',
        description: `Verify ${selectedPaymentMethod === 'upi' ? 'UPI ID' : 'Bank Account'} - ₹1 verification fee`,
        order_id: orderData.order.id,
        handler: async function (response: any) {
          try {
            // Verify payment signature
            const verifyRes = await fetch(`${API_BASE_URL}/payments/razorpay/verify`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
              },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature
              })
            });

            if (!verifyRes.ok) {
              throw new Error('Payment verification failed');
            }

            // Since the deployed backend doesn't have payment-verifications routes,
            // we'll store the data directly in CreatorVerification collection
            console.log('✅ Payment verified successfully, storing data in CreatorVerification...');

            // Update CreatorVerification collection with payment verification data
            const creatorVerificationData: any = {};
            
            if (selectedPaymentMethod === 'upi') {
              creatorVerificationData.payment = {
                upi: {
                  status: 'verified',
                  upiId: paymentForm.upiId,
                  name: paymentForm.name,
                  verifiedAt: new Date().toISOString(),
                  razorpayPaymentId: response.razorpay_payment_id,
                  razorpayOrderId: response.razorpay_order_id,
                  verificationAmount: 100,
                  verificationCurrency: 'INR'
                }
              };
            } else {
              creatorVerificationData.payment = {
                card: {
                  status: 'verified',
                  accountHolderName: paymentForm.accountHolderName,
                  bankName: paymentForm.bankName,
                  accountNumber: paymentForm.accountNumber,
                  lastFourDigits: paymentForm.accountNumber.slice(-4),
                  expiryDate: paymentForm.expiryDate,
                  branch: paymentForm.branch,
                  ifscOrSwift: paymentForm.ifscOrSwift,
                  accountType: paymentForm.accountType,
                  verifiedAt: new Date().toISOString(),
                  razorpayPaymentId: response.razorpay_payment_id,
                  razorpayOrderId: response.razorpay_order_id,
                  verificationAmount: 100,
                  verificationCurrency: 'INR'
                }
              };
            }

            await submitCreatorVerification(creatorVerificationData);
            
            toast.success(`${selectedPaymentMethod === 'upi' ? 'UPI' : 'Bank account'} verified successfully! ₹1 verification fee charged.`);
            
            // Refresh status from database
            await refreshPaymentVerificationStatus();
            closePaymentModal();
            
          } catch (error: any) {
            console.error('Error in payment handler:', error);
            toast.error(error.message || 'Failed to complete verification');
          } finally {
            setPaymentLoading(false);
          }
        },
        modal: {
          ondismiss: function() {
            setPaymentLoading(false);
            toast.error('Payment verification cancelled');
          }
        },
        theme: {
          color: '#7c3aed'
        }
      };

      // @ts-ignore
      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (error: any) {
      console.error('Error in payment verification:', error);
      toast.error(error.message || 'Failed to start payment verification');
      setPaymentLoading(false);
    }
  };



  const handleVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalType) return;
    let payload: any = {};
    try {
      if (modalType === 'pan' && fileValue) {
        setUploading(true);
        const formData = new FormData();
        formData.append('file', fileValue);
        const res = await axios.post('http://localhost:5001/api/upload/single', formData, {
          headers: { 'Content-Type': 'multipart/form-data', Authorization: `Bearer ${localStorage.getItem('token')}` },
        });
        setUploading(false);
        if (res.data && res.data.data && res.data.data.fileUrl) {
          payload = { pan: { status: 'pending', panNumber: form.panNumber, documentUrl: res.data.data.fileUrl } };
        } else {
          toast.error('File upload failed');
          return;
        }
      } else if (modalType === 'identity' && fileValue) {
        setUploading(true);
        const formData = new FormData();
        formData.append('file', fileValue);
        const res = await axios.post('http://localhost:5001/api/upload/single', formData, {
          headers: { 'Content-Type': 'multipart/form-data', Authorization: `Bearer ${localStorage.getItem('token')}` },
        });
        setUploading(false);
        if (res.data && res.data.data && res.data.data.fileUrl) {
          payload = { identity: { status: 'pending', idType: form.idDocType, idNumber: form.idNumber, documentUrl: res.data.data.fileUrl } };
        } else {
          toast.error('File upload failed');
          return;
        }
      } else {
        switch (modalType) {
          case 'email':
            payload = { email: { status: 'pending', email: form.email } };
            break;
          case 'phone':
            payload = { phone: { status: 'pending', phoneNumber: form.phone } };
            break;
          default:
            break;
        }
      }
      const res = await submitCreatorVerification(payload);
      if (res && res.success) {
        setVerificationStatus((prev: any) => ({ ...prev, ...payload }));
        toast.success('Verification data submitted!');
        console.log('Creator verification data submitted:', payload);
      } else {
        toast.error('Failed to submit verification data');
      }
    } catch (err) {
      setUploading(false);
      toast.error('Error submitting verification data');
      if (err instanceof Error) {
        console.error('Error submitting verification:', err.message);
      } else {
        console.error('Error submitting verification:', err);
      }
      return;
    }
    closeModal();
  };

  const handleSendEmailOTP = async () => {
    setEmailLoading(true);
    try {
      const res = await submitCreatorEmailVerification(form.email);
      if (res && res.success) {
        toast.success(res.message || 'Verification code sent!');
        setEmailStep('verify');
      } else {
        toast.error(res?.error || 'Failed to send verification code');
      }
    } catch (err) {
      toast.error('Error sending verification code');
    } finally {
      setEmailLoading(false);
    }
  };

  const handleVerifyEmailOTP = async () => {
    setEmailLoading(true);
    try {
      const res = await verifyCreatorEmailCode(form.email, emailVerificationCode);
      if (res && res.success) {
        toast.success(res.message || 'Email verified!');
        setEmailStep('success');
        setVerificationStatus((prev: any) => ({ ...prev, email: { ...prev.email, status: 'verified' } }));
      } else {
        toast.error(res?.error || 'Invalid or expired code');
      }
    } catch (err) {
      toast.error('Error verifying code');
    } finally {
      setEmailLoading(false);
    }
  };

  const handleSendPhoneOTP = async () => {
    setPhoneLoading(true);
    try {
      const res = await submitCreatorPhoneVerification(form.phone);
      if (res && res.success) {
        toast.success(res.message || 'Verification code sent!');
        setPhoneStep('verify');
      } else {
        toast.error(res?.error || 'Failed to send verification code');
      }
    } catch (err) {
      toast.error('Error sending verification code');
    } finally {
      setPhoneLoading(false);
    }
  };

  const handleVerifyPhoneOTP = async () => {
    setPhoneLoading(true);
    try {
      const res = await verifyCreatorPhoneCode(form.phone, phoneVerificationCode);
      if (res && res.success) {
        toast.success(res.message || 'Phone verified!');
        setPhoneStep('success');
        setVerificationStatus((prev: any) => ({ ...prev, phone: { ...prev.phone, status: 'verified' } }));
      } else {
        toast.error(res?.error || 'Invalid or expired code');
      }
    } catch (err) {
      toast.error('Error verifying code');
    } finally {
      setPhoneLoading(false);
    }
  };

  const renderModalFields = () => {
    switch (modalType) {
      case 'email':
        return (
          <>
            {emailStep === 'input' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-sm"
                    value={form.email || ''}
                    onChange={handleFormChange}
                    required
                  />
                </div>
                <button
                  type="button"
                  onClick={handleSendEmailOTP}
                  disabled={emailLoading || !form.email}
                  className={`w-full py-2.5 mt-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 ${emailLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {emailLoading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin h-4 w-4 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    'Send Verification Code'
                  )}
                </button>
              </>
            )}
            {emailStep === 'verify' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Verification Code</label>
                  <input
                    type="text"
                    name="code"
                    placeholder="Enter code sent to your email"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-sm"
                    value={emailVerificationCode}
                    onChange={e => setEmailVerificationCode(e.target.value)}
                    required
                  />
                </div>
                <button
                  type="button"
                  onClick={handleVerifyEmailOTP}
                  disabled={emailLoading || emailVerificationCode.length !== 6}
                  className={`w-full py-2.5 mt-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 ${emailLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {emailLoading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin h-4 w-4 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Verifying...
                    </span>
                  ) : (
                    'Verify Code'
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleSendEmailOTP}
                  disabled={emailLoading}
                  className="w-full py-2.5 mt-2 text-purple-600 hover:text-purple-800"
                >
                  Resend Code
                </button>
              </>
            )}
            {emailStep === 'success' && (
              <div className="text-center py-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Email Verified Successfully!</h3>
                <p className="text-sm text-gray-600 mb-4">Your email has been verified and your account is now more secure.</p>
                <button
                  type="button"
                  onClick={() => {
                    setEmailStep('input');
                    setEmailVerificationCode('');
                    closeModal();
                  }}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                >
                  Continue
                </button>
              </div>
            )}
          </>
        );
      case 'phone':
        return (
          <>
            {phoneStep === 'input' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-sm"
                    value={form.phone || ''}
                    onChange={handleFormChange}
                    required
                  />
                </div>
                <button
                  type="button"
                  onClick={handleSendPhoneOTP}
                  disabled={phoneLoading || !form.phone}
                  className={`w-full py-2.5 mt-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 ${phoneLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {phoneLoading ? 'Sending...' : 'Send Verification Code'}
                </button>
              </>
            )}
            {phoneStep === 'verify' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Verification Code</label>
                  <input
                    type="text"
                    name="code"
                    placeholder="Enter code sent to your phone"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-sm"
                    value={phoneVerificationCode}
                    onChange={e => setPhoneVerificationCode(e.target.value)}
                    required
                  />
                </div>
                <button
                  type="button"
                  onClick={handleVerifyPhoneOTP}
                  disabled={phoneLoading || phoneVerificationCode.length !== 6}
                  className={`w-full py-2.5 mt-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 ${phoneLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {phoneLoading ? 'Verifying...' : 'Verify Code'}
                </button>
                <button
                  type="button"
                  onClick={handleSendPhoneOTP}
                  disabled={phoneLoading}
                  className="w-full py-2.5 mt-2 text-purple-600 hover:text-purple-800"
                >
                  Resend Code
                </button>
              </>
            )}
            {phoneStep === 'success' && (
              <div className="text-center py-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Phone Verified Successfully!</h3>
                <p className="text-sm text-gray-600 mb-4">Your phone has been verified and your account is now more secure.</p>
                <button
                  type="button"
                  onClick={() => {
                    setPhoneStep('input');
                    setPhoneVerificationCode('');
                    closeModal();
                  }}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                >
                  Continue
                </button>
              </div>
            )}
          </>
        );
      case 'pan':
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">PAN Number</label>
              <input
                type="text"
                name="panNumber"
                placeholder="Enter your PAN number"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-sm"
                value={form.panNumber || ''}
                onChange={handleFormChange}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Upload PAN Document</label>
              <input
                type="file"
                name="panFile"
                className="block w-full text-sm text-gray-700 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
                onChange={handleFormChange}
                required
              />
            </div>
            <button
              type="submit"
              className={`w-full py-2.5 mt-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}
              disabled={uploading}
            >
              {uploading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin h-4 w-4 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Submitting...
                </span>
              ) : (
                'Submit PAN Verification'
              )}
            </button>
          </>
        );
      case 'identity':
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-sm"
                value={form.fullName || ''}
                onChange={handleFormChange}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Document Type</label>
              <select
                name="idDocType"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-sm"
                value={form.idDocType || ''}
                onChange={handleFormChange}
                required
              >
                {IDENTITY_DOC_OPTIONS.map((doc) => (
                  <option key={doc} value={doc}>{doc === '' ? 'Select Document Type' : doc}</option>
                ))}
              </select>
            </div>
            {form.idDocType && IDENTITY_DOC_LABELS[form.idDocType] && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{IDENTITY_DOC_LABELS[form.idDocType]}</label>
                <input
                  type="text"
                  name="idNumber"
                  placeholder={`Enter your ${IDENTITY_DOC_LABELS[form.idDocType]}`}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-sm"
                  value={form.idNumber || ''}
                  onChange={handleFormChange}
                  required
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Upload Document</label>
              <input
                type="file"
                name="idFile"
                className="block w-full text-sm text-gray-700 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
                onChange={handleFormChange}
                required
              />
            </div>
            <button
              type="submit"
              className={`w-full py-2.5 mt-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}
              disabled={uploading}
            >
              {uploading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin h-4 w-4 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Submitting...
                </span>
              ) : (
                'Submit Identity Verification'
              )}
            </button>
          </>
        );

      default:
        return null;
    }
  };

  const renderModal = () => {
    if (!modalType) return null;
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
        <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-8 w-full max-w-md relative animate-fadeIn mx-2">
          <button
            className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 text-2xl font-bold focus:outline-none"
            onClick={closeModal}
            aria-label="Close"
          >
            &times;
          </button>
          <h4 className="text-xl font-bold text-gray-900 mb-4 text-center">{VERIFICATION_TYPES.find(v => v.key === modalType)?.label} Verification</h4>
          <form onSubmit={handleVerification} className="space-y-5">
            {renderModalFields()}
            {/* Only show the main submit button if not email modal */}
            {modalType !== 'email' && (
              <button
                type="submit"
                className="w-full py-2 px-4 bg-purple-600 text-white font-semibold rounded-lg shadow hover:bg-purple-700 transition-colors text-sm mt-2"
                disabled={uploading}
              >
                {uploading ? 'Verifying...' : 'Verify'}
              </button>
            )}
          </form>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="bg-white rounded-2xl shadow-md p-4 sm:p-6 border border-gray-100 h-full">
        <h2 className="text-base md:text-xl font-semibold text-gray-900 mb-4 sm:mb-6 flex items-center">
          Creator Verification
        </h2>
        <div className="space-y-3 sm:space-y-4">
          {VERIFICATION_TYPES.map((v) => {
            let status = verificationStatus[v.key]?.status || 'pending';
            const meta = statusMeta[status as Status];
            const isVerified = status === 'verified';
            const isRejected = status === 'rejected';
            return (
              <div key={v.key} className="flex items-start p-3 sm:p-4 bg-white rounded-xl border border-gray-100">
                <div className={`p-2 rounded-lg ${isVerified ? 'bg-green-100' : isRejected ? 'bg-red-100' : 'bg-orange-100'} mr-3 sm:mr-4`}>
                  {v.icon}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="font-medium text-gray-900 text-sm sm:text-base md:text-lg">{v.label} Verification</h3>
                    <span className={`inline-flex items-center ${meta.color} text-xs px-2.5 py-1 rounded-full`}>
                      {meta.icon}
                      {meta.label}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">
                    {v.key === 'email' && 'Verify your email to secure your account and receive important updates.'}
                    {v.key === 'phone' && 'Add and verify your phone number for additional security and communication.'}
                    {v.key === 'pan' && 'Upload your PAN card for identity verification.'}
                    {v.key === 'identity' && 'Upload a government-issued ID proof (Aadhaar, Passport, etc.).'}
                    {v.key === 'payment' && 'Add and verify your payment methods (UPI, Bank Account) to receive payments from brands.'}
                  </p>
                  <div className="mt-2 flex flex-col sm:flex-row gap-2 sm:gap-3">
                    {!isVerified && (
                      <button
                        onClick={() => openModal(v.key as VerificationType)}
                        className="text-sm sm:text-base text-purple-600 font-medium hover:text-purple-800 flex items-center px-3 py-2 rounded-lg bg-purple-50 hover:bg-purple-100 transition"
                      >
                        Complete Verification <ChevronRight className="w-4 h-4 ml-1" />
                      </button>
                    )}
                    <button
                      onClick={() => openModal(v.key as VerificationType)}
                      className="text-sm sm:text-base text-gray-500 font-medium hover:text-gray-700 flex items-center px-3 py-2 rounded-lg bg-gray-50 hover:bg-gray-100 transition"
                    >
                      {isVerified ? 'Edit' : 'View Details'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {modalType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-8 w-full max-w-md relative animate-fadeIn mx-2">
            <button
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 text-2xl font-bold focus:outline-none"
              onClick={closeModal}
              aria-label="Close"
            >
              &times;
            </button>
            <h4 className="text-xl font-bold text-gray-900 mb-4 text-center">{VERIFICATION_TYPES.find(v => v.key === modalType)?.label} Verification</h4>
            <form onSubmit={handleVerification} className="space-y-5">
              {renderModalFields()}
              {/* Only show the main submit button if not email modal */}
              {modalType !== 'email' && (
                <button
                  type="submit"
                  className="w-full py-2 px-4 bg-purple-600 text-white font-semibold rounded-lg shadow hover:bg-purple-700 transition-colors text-sm mt-2"
                  disabled={uploading}
                >
                  {uploading ? 'Verifying...' : 'Verify'}
                </button>
              )}
            </form>
          </div>
        </div>
      )}

      {/* Payment Verification Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md relative animate-fadeIn mx-2">
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-2xl font-bold focus:outline-none"
              onClick={closePaymentModal}
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Payment Method Verification</h3>
              <p className="text-sm text-gray-600">Verify your payment method with Razorpay</p>
              <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-xs text-blue-700 font-medium">
                  <IndianRupee className="w-3 h-3 inline mr-1" />
                  ₹1 verification fee will be charged via Razorpay
                </p>
              </div>
            </div>

            <form onSubmit={handlePaymentVerification} className="space-y-4">
              {/* Payment Method Selection */}
              <div className="flex space-x-2 mb-4">
                <button
                  type="button"
                  onClick={() => setSelectedPaymentMethod('upi')}
                  className={`flex-1 py-2 px-4 rounded-lg border-2 transition-colors ${
                    selectedPaymentMethod === 'upi'
                      ? 'border-purple-500 bg-purple-50 text-purple-700'
                      : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <IndianRupee className="w-4 h-4" />
                    <span className="font-medium">UPI</span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedPaymentMethod('card')}
                  className={`flex-1 py-2 px-4 rounded-lg border-2 transition-colors ${
                    selectedPaymentMethod === 'card'
                      ? 'border-purple-500 bg-purple-50 text-purple-700'
                      : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <CreditCard className="w-4 h-4" />
                    <span className="font-medium">Card</span>
                  </div>
                </button>
              </div>

              {/* UPI Fields */}
              {selectedPaymentMethod === 'upi' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-sm"
                      value={paymentForm.name}
                      onChange={handlePaymentFormChange}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">UPI ID</label>
                    <input
                      type="text"
                      name="upiId"
                      placeholder="username@bank"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-sm"
                      value={paymentForm.upiId}
                      onChange={handlePaymentFormChange}
                      required
                    />
                    <p className="text-xs text-gray-500 mt-1">Enter your UPI ID (e.g., username@bank)</p>
                  </div>
                </>
              )}

              {/* Card Fields */}
              {selectedPaymentMethod === 'card' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Account Holder Name</label>
                    <input
                      type="text"
                      name="accountHolderName"
                      placeholder="Account holder's full name"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-sm"
                      value={paymentForm.accountHolderName}
                      onChange={handlePaymentFormChange}
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Bank Name</label>
                    <input
                      type="text"
                      name="bankName"
                      placeholder="e.g., State Bank of India"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-sm"
                      value={paymentForm.bankName}
                      onChange={handlePaymentFormChange}
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Account Number</label>
                    <input
                      type="text"
                      name="accountNumber"
                      placeholder="Account number"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-sm"
                      value={paymentForm.accountNumber}
                      onChange={handlePaymentFormChange}
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                    <input
                      type="text"
                      name="expiryDate"
                      placeholder="MM/YY"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-sm"
                      value={paymentForm.expiryDate}
                      onChange={handlePaymentFormChange}
                      maxLength={5}
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Branch</label>
                    <input
                      type="text"
                      name="branch"
                      placeholder="Branch name"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-sm"
                      value={paymentForm.branch}
                      onChange={handlePaymentFormChange}
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">IFSC/SWIFT Code</label>
                    <input
                      type="text"
                      name="ifscOrSwift"
                      placeholder="IFSC or SWIFT code"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-sm"
                      value={paymentForm.ifscOrSwift}
                      onChange={handlePaymentFormChange}
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Account Type</label>
                    <select
                      name="accountType"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-sm"
                      value={paymentForm.accountType}
                      onChange={handlePaymentFormChange}
                      required
                    >
                      <option value="savings">Savings Account</option>
                      <option value="current">Current Account</option>
                      <option value="salary">Salary Account</option>
                      <option value="nri">NRI Account</option>
                    </select>
                  </div>
                </>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={paymentLoading}
                className={`w-full py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors ${
                  paymentLoading ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {paymentLoading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin h-4 w-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </span>
                ) : (
                  `Verify ${selectedPaymentMethod === 'upi' ? 'UPI' : 'Bank Account'} with Razorpay`
                )}
              </button>

              <p className="text-xs text-gray-500 text-center">
                Your payment method will be verified via Razorpay with a ₹1 charge for authentication.
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
