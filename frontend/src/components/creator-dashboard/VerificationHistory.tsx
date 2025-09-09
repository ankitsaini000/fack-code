import React, { useState, useEffect } from 'react';
import { CheckCircle, CreditCard, Loader2, XCircle, RefreshCw } from 'lucide-react';
import { getPaymentVerificationHistory } from '@/utils/paymentVerification';

interface VerificationData {
  _id: string;
  verificationType: 'upi' | 'bank_account';
  status: 'pending' | 'verified' | 'failed';
  upiData?: {
    name: string;
    upiId: string;
    isDefault: boolean;
  };
  bankData?: {
    accountHolderName: string;
    bankName: string;
    accountNumber: string;
    ifscOrSwift: string;
    branch: string;
    accountType: string;
    isDefault: boolean;
  };
  razorpayOrderId: string;
  razorpayPaymentId: string;
  amount: number;
  currency: string;
  verifiedAt?: Date;
  verificationNotes?: string;
  createdAt: Date;
}

const VerificationHistory: React.FC = () => {
  const [verifications, setVerifications] = useState<VerificationData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchVerificationData();
  }, []);

  const fetchVerificationData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Authentication required');
        return;
      }

      const result = await getPaymentVerificationHistory(token);
      if (result.success) {
        setVerifications(result.verifications);
      } else {
        setError('Failed to fetch verification data');
      }
    } catch (error) {
      console.error('Error fetching verification data:', error);
      setError('Failed to load verification data');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'verified':
        return 'bg-green-100 text-green-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatAmount = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currency || 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount / 100); // Convert from paise to rupees
  };

  const formatDate = (dateString: string | Date) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="text-center py-8">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-3" />
        <p className="text-sm text-gray-500">Loading verification history...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8 border border-dashed border-red-200 rounded-lg">
        <XCircle className="w-12 h-12 text-red-300 mx-auto mb-3" />
        <p className="text-sm text-red-500">{error}</p>
        <button
          onClick={fetchVerificationData}
          className="mt-3 text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          Try again
        </button>
      </div>
    );
  }

  if (verifications.length === 0) {
    return (
      <div className="text-center py-8 border border-dashed border-gray-300 rounded-lg">
        <CheckCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
        <p className="text-sm text-gray-500 mb-2">No payment verification history found.</p>
        <p className="text-xs text-gray-400">Complete a UPI or bank account verification to see your history here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {verifications.map((verification) => (
        <div key={verification._id} className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center">
              <div className="bg-blue-100 rounded-full p-2 mr-3">
                {verification.verificationType === 'upi' ? (
                  <span className="text-lg">💸</span>
                ) : (
                  <CreditCard className="w-5 h-5 text-blue-600" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-900">
                    {verification.verificationType === 'upi' ? 'UPI Verification' : 'Bank Account Verification'}
                  </span>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(verification.status)}`}>
                    {verification.status}
                  </span>
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {verification.verificationType === 'upi' && verification.upiData && (
                    <span>UPI ID: {verification.upiData.upiId}</span>
                  )}
                  {verification.verificationType === 'bank_account' && verification.bankData && (
                    <span>Account: {verification.bankData.bankName} • ****{verification.bankData.accountNumber.slice(-4)}</span>
                  )}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-gray-900">
                {formatAmount(verification.amount, verification.currency)}
              </div>
              <div className="text-xs text-gray-500">
                {formatDate(verification.createdAt)}
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-gray-600">
            <div>
              <span className="font-medium">Payment ID:</span> {verification.razorpayPaymentId}
            </div>
            <div>
              <span className="font-medium">Order ID:</span> {verification.razorpayOrderId}
            </div>
            {verification.verifiedAt && (
              <div>
                <span className="font-medium">Verified At:</span> {formatDate(verification.verifiedAt)}
              </div>
            )}
            {verification.verificationNotes && (
              <div className="md:col-span-2">
                <span className="font-medium">Notes:</span> {verification.verificationNotes}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default VerificationHistory;
