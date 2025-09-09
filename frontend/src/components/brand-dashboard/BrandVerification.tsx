"use client";

import { useEffect, useState, useRef } from "react";

// Extend Window interface for Razorpay
declare global {
  interface Window {
    Razorpay: any;
  }
}
import {
  Shield,
  Mail,
  Phone,
  FileText,
  FileBadge,
  CheckCircle,
  AlertCircle,
  ChevronRight,
  Loader2,
  CreditCard
} from "lucide-react";
import { toast } from "react-hot-toast";
import { 
  getBrandVerificationStatus, 
  submitEmailVerification,
  submitPhoneVerification,
  submitPANVerification,
  submitGSTVerification,
  submitIDProofVerification,
  submitUPIVerification,
  submitCardVerification,
  createBrandVerificationPaymentOrder,
  verifyBrandVerificationPayment
} from "@/services/api";
import VerificationModal from "./VerificationModal";
import { loadRazorpayScript } from '@/utils/razorpay';

interface BrandVerificationProps {
  accountStatus: {
    email: boolean;
    phone: boolean;
    pan: boolean;
    gst: boolean;
    idProof: boolean;
    payment: {
      upi: boolean;
      card: boolean;
    };
  };
  onPhoneVerify?: () => void;
  setAccountStatus: React.Dispatch<React.SetStateAction<{
    email: boolean;
    phone: boolean;
    pan: boolean;
    gst: boolean;
    idProof: boolean;
    payment: {
      upi: boolean;
      card: boolean;
    };
  }>>;
}

interface VerificationItem {
  status: 'pending' | 'verified' | 'rejected';
  verifiedAt?: string;
}

interface VerificationStatus {
  email: VerificationItem;
  phone: VerificationItem;
  pan: VerificationItem;
  gst?: VerificationItem;
  idProof: VerificationItem;
  payment: {
    upi: VerificationItem;
    card: VerificationItem;
    bank: VerificationItem;
  };
  overallStatus: 'pending' | 'verified' | 'rejected';
}

type VerificationType = 'email' | 'phone' | 'pan' | 'gst' | 'idProof' | 'upi' | 'card' | 'payment';

export default function BrandVerification({
  accountStatus,
  onPhoneVerify,
  setAccountStatus
}: BrandVerificationProps) {
  const [loading, setLoading] = useState(true);
  const [verificationStatus, setVerificationStatus] = useState<VerificationStatus | null>(null);
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);
  const [selectedPaymentType, setSelectedPaymentType] = useState<'upi' | 'card' | null>(null);
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [selectedVerification, setSelectedVerification] = useState<string | null>(null);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'bank'>('card');
  const [upiId, setUpiId] = useState('');
  const [cardLast4, setCardLast4] = useState('');
  const [bankAccountData, setBankAccountData] = useState({
    accountHolderName: '',
    accountNumber: '',
    bankBranch: '',
    bankName: '',
    ifscOrSwift: '',
    accountType: '',
    supportingDocument: null as File | null,
    setAsDefault: false
  });
  const upiInputRef = useRef<HTMLInputElement>(null);
  const cardInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
      const fetchVerificationStatus = async () => {
    try {
      setLoading(true);
      const response = await getBrandVerificationStatus();
      console.log('getBrandVerificationStatus response:', response);
      if (response.success && 'data' in response && response.data) {
        setVerificationStatus(response.data as VerificationStatus);
      } else if (!response.success && 'error' in response) {
        console.error('Failed to fetch verification status:', response.error);
        toast.error('Failed to load verification status');
      }
    } catch (error) {
      console.error('Error fetching verification status:', error);
      toast.error('Failed to load verification status');
    } finally {
      setLoading(false);
    }
  };

  const refreshVerificationStatus = async () => {
    try {
      const response = await getBrandVerificationStatus();
      if (response.success && 'data' in response && response.data) {
        setVerificationStatus(response.data as VerificationStatus);
        console.log('✅ Verification status refreshed successfully');
      }
    } catch (error) {
      console.error('Error refreshing verification status:', error);
    }
  };

    fetchVerificationStatus();
  }, []);

  const handleVerificationClick = (type: VerificationType) => {
    if (!verificationStatus) return;
    let isInProcess = false;
    if (
      (type === 'pan' && verificationStatus.pan && verificationStatus.pan.status === 'pending' && (verificationStatus.pan as any).panNumber) ||
      (type === 'gst' && verificationStatus.gst && verificationStatus.gst.status === 'pending' && (verificationStatus.gst as any).gstNumber) ||
      (type === 'idProof' && verificationStatus.idProof && verificationStatus.idProof.status === 'pending' && (verificationStatus.idProof as any).documentUrl)
    ) {
      isInProcess = true;
    }
    if (isInProcess) {
      toast('Your document is in process, please wait.', { icon: '⏳' });
      return;
    }
    if (type === 'payment') {
      setShowPaymentModal(true);
      setPaymentMethod('card');
      setUpiId('');
      setCardLast4('');
    } else {
      setSelectedVerification(type);
      setShowVerificationModal(true);
    }
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setShowPaymentModal(false);
    
    if (paymentMethod === 'upi') {
      if (!upiId) {
        toast.error('Please enter your UPI ID');
        setShowPaymentModal(true);
        return;
      }
      await handleBrandPayment(paymentMethod, upiId, cardLast4);
    } else if (paymentMethod === 'card') {
      if (!cardLast4) {
        toast.error('Please enter last 4 digits of your card');
        setShowPaymentModal(true);
        return;
      }
      await handleBrandPayment(paymentMethod, upiId, cardLast4);
    } else if (paymentMethod === 'bank') {
      // Validate bank account data
      const requiredFields = ['accountHolderName', 'accountNumber', 'bankBranch', 'bankName', 'ifscOrSwift', 'accountType'];
      for (const field of requiredFields) {
        if (!bankAccountData[field as keyof typeof bankAccountData]) {
          toast.error(`Please fill in ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`);
          setShowPaymentModal(true);
          return;
        }
      }
      await handleBankAccountVerification();
    }
  };

  // Close modal after successful verification submission
  const handleVerificationComplete = () => {
    setShowVerificationModal(false);
    // Optionally, refresh status here if needed
  };

  // Razorpay payment handler
  const handleBrandPayment = async (method: 'upi' | 'card', upiId?: string, cardLast4?: string) => {
    setPaymentLoading(true);
    try {
      // 1. Create order on backend
      const orderRes = await createBrandVerificationPaymentOrder(1, 'INR', `brand-verification-${Date.now()}`);
      if (!orderRes || !orderRes.order) {
        toast.error('Failed to create payment order');
        setPaymentLoading(false);
        return;
      }
      const order = orderRes.order;
      // 2. Load Razorpay script
      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay) {
        toast.error('Razorpay SDK failed to load.');
        setPaymentLoading(false);
        return;
      }
      // 3. Open Razorpay popup
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: 'Brand Verification',
        description: 'Payment Verification',
        order_id: order.id,
        handler: async function (response: any) {
          try {
            setPaymentLoading(true);
            const verifyRes = await verifyBrandVerificationPayment({
              orderId: order.id,
              paymentId: response.razorpay_payment_id,
              signature: response.razorpay_signature,
              method,
              upiId,
              cardLast4,
            });
            setPaymentLoading(false);
            if (verifyRes && verifyRes.success) {
              setVerificationStatus(verifyRes.verification);
              toast.success('Payment verified!');
              setShowPaymentOptions(false);
            } else {
              toast.error('Payment verification failed');
            }
          } catch (err) {
            setPaymentLoading(false);
            toast.error('Payment verification error');
            console.error('Payment verification error:', err);
          }
        },
        prefill: {},
        theme: { color: '#7c3aed' },
      };
      // @ts-ignore
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      setPaymentLoading(false);
      toast.error('Payment error');
      console.error('Payment error:', err);
    }
  };

  const handleBankAccountVerification = async () => {
    setPaymentLoading(true);
    try {
      // Create order for bank account verification
      const orderRes = await createBrandVerificationPaymentOrder(1, 'INR', `bank-verification-${Date.now()}`);
      if (!orderRes || !orderRes.order) {
        toast.error('Failed to create payment order');
        setPaymentLoading(false);
        return;
      }
      const order = orderRes.order;

      // Load Razorpay script
      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay) {
        toast.error('Razorpay SDK failed to load.');
        setPaymentLoading(false);
        return;
      }

      // Open Razorpay popup
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: 'Bank Account Verification',
        description: 'Verify your bank account with ₹1 payment',
        order_id: order.id,
        handler: async function (response: any) {
          try {
            // Store bank account verification data
            const token = localStorage.getItem('token');
            const verifyRes = await fetch('/api/payment-verification/bank-account', {
              method: 'POST',
              headers: { 
                'Content-Type': 'application/json',
                ...(token && { 'Authorization': `Bearer ${token}` })
              },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                bankData: {
                  accountHolderName: bankAccountData.accountHolderName,
                  bankName: bankAccountData.bankName,
                  accountNumber: bankAccountData.accountNumber,
                  ifscOrSwift: bankAccountData.ifscOrSwift,
                  branch: bankAccountData.bankBranch,
                  accountType: bankAccountData.accountType,
                  isDefault: bankAccountData.setAsDefault
                }
              }),
            });

            if (verifyRes.ok) {
              const verifyData = await verifyRes.json();
              toast.success('Bank account verified successfully!');
              setShowPaymentModal(false);
              // Refresh verification status
              const statusResponse = await getBrandVerificationStatus();
              if (statusResponse.success && 'data' in statusResponse && statusResponse.data) {
                setVerificationStatus(statusResponse.data as VerificationStatus);
              }
            } else {
              const errorData = await verifyRes.json();
              toast.error(errorData.error || 'Bank account verification failed');
            }
          } catch (err) {
            toast.error('Bank account verification error');
            console.error('Bank account verification error:', err);
          } finally {
            setPaymentLoading(false);
          }
        },
        prefill: {
          name: bankAccountData.accountHolderName
        },
        theme: { color: '#7c3aed' },
      };
      // @ts-ignore
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      setPaymentLoading(false);
      toast.error('Payment error');
      console.error('Payment error:', err);
    }
  };

  const renderVerificationItem = (title: string, description: string, type: VerificationType, icon: React.ReactNode, optional = false, paymentButton?: React.ReactNode) => {
    if (!verificationStatus) return null;
    let verificationItem: VerificationItem | undefined;
    if (type === 'payment') {
      const upi = verificationStatus.payment.upi;
      const card = verificationStatus.payment.card;
      const bank = verificationStatus.payment.bank || { status: 'pending' };
      if (upi.status === 'verified' || card.status === 'verified' || bank.status === 'verified') {
        verificationItem = { status: 'verified' };
      } else if (upi.status === 'rejected' && card.status === 'rejected' && bank.status === 'rejected') {
        verificationItem = { status: 'rejected' };
      } else {
        verificationItem = { status: 'pending' };
      }
    } else if (type === 'upi' || type === 'card') {
      // These are not rendered anymore, but keep for type safety
      verificationItem = undefined;
    } else {
      verificationItem = verificationStatus[type];
    }
    if (!verificationItem || !('status' in verificationItem)) return null;
    const status = verificationItem.status;
    const isVerified = status === 'verified';
    const isRejected = status === 'rejected';
    let isInProcess = false;
    if (status === 'pending') {
      if (
        (type === 'pan' && verificationStatus.pan && (verificationStatus.pan as any).panNumber) ||
        (type === 'gst' && verificationStatus.gst && (verificationStatus.gst as any).gstNumber) ||
        (type === 'idProof' && verificationStatus.idProof && (verificationStatus.idProof as any).documentUrl)
      ) {
        isInProcess = true;
      }
    }
    const statusLabel = isVerified
      ? 'Verified'
      : isRejected
      ? 'Rejected'
      : isInProcess
      ? 'In Process'
      : 'Pending';
    const finalStatusLabel = (type === 'payment' && status === 'pending') ? 'Pending' : statusLabel;
    return (
      <div className="flex items-start p-3 sm:p-4 bg-white rounded-xl border border-gray-100">
        <div className={`p-1.5 sm:p-2 rounded-lg ${isVerified ? 'bg-green-100' : isRejected ? 'bg-red-100' : isInProcess && type !== 'payment' ? 'bg-blue-100' : 'bg-orange-100'} mr-2 sm:mr-4`}>
          {icon}
        </div>
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-1">
            <h3 className="text-sm sm:text-base font-medium text-gray-900">{title} {optional && <span className="text-xs text-gray-400 ml-1">(Optional)</span>}</h3>
            <span className={`$ {
              isVerified ? 'bg-green-100 text-green-800' : 
              isRejected ? 'bg-red-100 text-red-800' : 
              isInProcess && type !== 'payment' ? 'bg-blue-100 text-blue-800' : 
              'bg-orange-100 text-orange-800'
            } text-xs px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full flex items-center mt-1 sm:mt-0 self-start sm:self-auto`}>
              {isVerified ? (
                <CheckCircle className="w-3 h-3 mr-1" />
              ) : isRejected ? (
                <AlertCircle className="w-3 h-3 mr-1" />
              ) : isInProcess && type !== 'payment' ? (
                <Loader2 className="w-3 h-3 mr-1 animate-spin text-blue-800" />
              ) : (
                <AlertCircle className="w-3 h-3 mr-1" />
              )}
              {finalStatusLabel}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-600">{description}</p>
          <div className="mt-2 flex flex-wrap gap-2 sm:gap-0 sm:space-x-3">
            {!isVerified && (
              <button 
                onClick={() => handleVerificationClick(type)}
                className="text-xs sm:text-sm text-purple-600 font-medium hover:text-purple-800 flex items-center"
              >
                {isRejected ? 'Resubmit' : 'Complete Verification'} <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            )}
            <button 
              onClick={() => handleVerificationClick(type)}
              className="text-xs sm:text-sm text-gray-500 font-medium hover:text-gray-700 flex items-center"
            >
              {isVerified ? 'Edit' : 'View Details'}
            </button>
          </div>
          {paymentButton}
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-4 sm:p-8">
        <Loader2 className="w-5 h-5 sm:w-6 sm:h-6 animate-spin text-purple-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 border border-gray-100">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 sm:mb-6 flex items-center">
          <Shield className="w-5 h-5 sm:w-6 sm:h-6 mr-2 text-purple-600" />
          Brand Verification
        </h2>
        <div className="space-y-4">
          {renderVerificationItem(
            "Email",
            "Verify your email to secure your account and receive important updates.",
            "email",
            <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
          )}
          {renderVerificationItem(
            "Phone",
            "Add and verify your phone number for additional security and communication.",
            "phone",
            <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600" />
          )}
          {renderVerificationItem(
            "PAN Card",
            "Upload your PAN card for identity verification.",
            "pan",
            <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
          )}
          {renderVerificationItem(
            "GST Number",
            "Provide your GST number for business verification (optional).",
            "gst",
            <FileBadge className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />, true
          )}
          {renderVerificationItem(
            "ID Proof",
            "Upload a government-issued ID proof (Aadhaar, Passport, etc.).",
            "idProof",
            <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-pink-600" />
          )}
          {renderVerificationItem(
            "Payment Method",
            "Add and verify your UPI ID or credit card for payments.",
            "payment",
            <CreditCard className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />,
            false
          )}
        </div>
      </div>
      {/* Payment Method Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-8 w-full max-w-[90%] sm:max-w-2xl mx-4 relative animate-fadeIn max-h-[90vh] overflow-y-auto">
            <button
              className="absolute top-2 sm:top-3 right-2 sm:right-3 text-gray-400 hover:text-gray-700 text-xl sm:text-2xl font-bold focus:outline-none"
              onClick={() => setShowPaymentModal(false)}
              aria-label="Close"
            >
              &times;
            </button>
            <div className="text-center mb-6">
              <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">Payment Verification Required</h4>
              <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded-lg">
                To verify your bank account, you'll be redirected to Razorpay to complete a ₹1 payment. 
                This is a standard verification process to ensure your payment method is valid.
              </p>
            </div>
            <form onSubmit={handlePaymentSubmit} className="space-y-4 sm:space-y-5">
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Payment Method</label>
                <select
                  className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-xs sm:text-sm"
                  value={paymentMethod}
                  onChange={e => setPaymentMethod(e.target.value as 'card' | 'upi' | 'bank')}
                >
                  <option value="card">Credit/Debit Card</option>
                  <option value="upi">UPI</option>
                  <option value="bank">Bank Account</option>
                </select>
              </div>
              {paymentMethod === 'upi' ? (
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">UPI ID</label>
                  <input
                    ref={upiInputRef}
                    type="text"
                    className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-xs sm:text-sm"
                    placeholder="Enter your UPI ID (e.g. name@bank)"
                    value={upiId}
                    onChange={e => setUpiId(e.target.value)}
                    required
                  />
                </div>
              ) : paymentMethod === 'card' ? (
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Card Last 4 Digits</label>
                  <input
                    ref={cardInputRef}
                    type="text"
                    className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-xs sm:text-sm"
                    placeholder="Enter last 4 digits of your card"
                    value={cardLast4}
                    onChange={e => setCardLast4(e.target.value)}
                    maxLength={4}
                    required
                  />
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Account Holder Name</label>
                    <input
                      type="text"
                      className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-xs sm:text-sm"
                      placeholder="Enter account holder name"
                      value={bankAccountData.accountHolderName}
                      onChange={e => setBankAccountData(prev => ({ ...prev, accountHolderName: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Account Number</label>
                    <input
                      type="text"
                      className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-xs sm:text-sm"
                      placeholder="Enter account number"
                      value={bankAccountData.accountNumber}
                      onChange={e => setBankAccountData(prev => ({ ...prev, accountNumber: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Bank Branch</label>
                    <input
                      type="text"
                      className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-xs sm:text-sm"
                      placeholder="Enter bank branch"
                      value={bankAccountData.bankBranch}
                      onChange={e => setBankAccountData(prev => ({ ...prev, bankBranch: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Bank Name</label>
                    <input
                      type="text"
                      className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-xs sm:text-sm"
                      placeholder="Enter bank name"
                      value={bankAccountData.bankName}
                      onChange={e => setBankAccountData(prev => ({ ...prev, bankName: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">IFSC / SWIFT Code</label>
                    <input
                      type="text"
                      className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-xs sm:text-sm"
                      placeholder="Enter IFSC or SWIFT code"
                      value={bankAccountData.ifscOrSwift}
                      onChange={e => setBankAccountData(prev => ({ ...prev, ifscOrSwift: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Account Type</label>
                    <select
                      className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-xs sm:text-sm"
                      value={bankAccountData.accountType}
                      onChange={e => setBankAccountData(prev => ({ ...prev, accountType: e.target.value }))}
                      required
                    >
                      <option value="">Select type</option>
                      <option value="savings">Savings Account</option>
                      <option value="current">Current Account</option>
                      <option value="salary">Salary Account</option>
                      <option value="business">Business Account</option>
                      <option value="nri">NRI Account</option>
                    </select>
                  </div>
                </div>
              )}

              {paymentMethod === 'bank' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Supporting Document (optional)</label>
                    <input
                      type="file"
                      className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 text-xs sm:text-sm"
                      onChange={e => setBankAccountData(prev => ({ ...prev, supportingDocument: e.target.files?.[0] || null }))}
                      accept=".pdf,.jpg,.jpeg,.png"
                    />
                    <p className="text-xs text-gray-500 mt-1">Upload bank statement, passbook, or any supporting document</p>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="setAsDefault"
                      className="w-4 h-4 text-purple-600 bg-gray-100 border-gray-300 rounded focus:ring-purple-500 focus:ring-2"
                      checked={bankAccountData.setAsDefault}
                      onChange={e => setBankAccountData(prev => ({ ...prev, setAsDefault: e.target.checked }))}
                    />
                    <label htmlFor="setAsDefault" className="ml-2 text-xs sm:text-sm text-gray-700">
                      Set as default payment account
                    </label>
                  </div>
                </div>
              )}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowPaymentModal(false)}
                  className="flex-1 py-1.5 sm:py-2 px-3 sm:px-4 bg-gray-300 text-gray-700 font-semibold rounded-lg shadow hover:bg-gray-400 transition-colors text-xs sm:text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-1.5 sm:py-2 px-3 sm:px-4 bg-purple-600 text-white font-semibold rounded-lg shadow hover:bg-purple-700 transition-colors text-xs sm:text-sm"
                  disabled={paymentLoading}
                >
                  {paymentLoading ? 'Processing...' : `Verify & Add Account (₹1)`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Render VerificationModal and pass onVerificationComplete */}
      <VerificationModal
        showVerificationModal={showVerificationModal}
        setShowVerificationModal={setShowVerificationModal}
        selectedVerification={selectedVerification}
        handleVerificationSubmit={() => {}}
        onVerificationComplete={handleVerificationComplete}
      />
    </div>
  );
}