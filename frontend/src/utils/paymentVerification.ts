import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

export interface UPIVerificationData {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
  upiId: string;
  name: string;
  amount?: number;
  currency?: string;
}

export interface PaymentVerificationResponse {
  success: boolean;
  message: string;
  verification: any;
}

/**
 * Store UPI verification data after successful payment
 * This should be called after Razorpay payment is successful
 */
export const storeUPIVerification = async (
  data: UPIVerificationData,
  token: string
): Promise<PaymentVerificationResponse> => {
  try {
    console.log('Storing UPI verification data:', data);
    
    const response = await axios.post(
      `${API_BASE_URL}/api/payment-verification/upi`,
      data,
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      }
    );

    console.log('UPI verification stored successfully:', response.data);
    return response.data;
  } catch (error: any) {
    console.error('Error storing UPI verification data:', error);
    throw new Error(
      error.response?.data?.message || 
      error.message || 
      'Failed to store UPI verification data'
    );
  }
};

/**
 * Get payment verification history for the current user
 */
export const getPaymentVerificationHistory = async (
  token: string,
  verificationType?: string,
  status?: string,
  page: number = 1,
  limit: number = 10
): Promise<{ success: boolean; count: number; total: number; page: number; pages: number; verifications: any[] }> => {
  try {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString()
    });
    
    if (verificationType) {
      params.append('verificationType', verificationType);
    }
    if (status) {
      params.append('status', status);
    }

    const response = await axios.get(
      `${API_BASE_URL}/api/payment-verification/history?${params.toString()}`,
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );

    return response.data;
  } catch (error: any) {
    console.error('Error getting payment verification history:', error);
    throw new Error(
      error.response?.data?.message || 
      error.message || 
      'Failed to get payment verification history'
    );
  }
};

/**
 * Get specific payment verification by ID
 */
export const getPaymentVerificationById = async (
  verificationId: string,
  token: string
): Promise<{ success: boolean; verification: any }> => {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/api/payment-verification/${verificationId}`,
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );

    return response.data;
  } catch (error: any) {
    console.error('Error getting payment verification:', error);
    throw new Error(
      error.response?.data?.message || 
      error.message || 
      'Failed to get payment verification'
    );
  }
};

/**
 * Helper function to store UPI verification after successful Razorpay payment
 * This can be called from the Razorpay payment success handler
 */
export const handleUPIPaymentSuccess = async (
  razorpayResponse: any,
  upiId: string,
  name: string,
  token: string
): Promise<PaymentVerificationResponse> => {
  const verificationData: UPIVerificationData = {
    razorpay_order_id: razorpayResponse.razorpay_order_id,
    razorpay_payment_id: razorpayResponse.razorpay_payment_id,
    razorpay_signature: razorpayResponse.razorpay_signature,
    upiId,
    name,
    amount: 100, // ₹1 in paise
    currency: 'INR'
  };

  return await storeUPIVerification(verificationData, token);
};

/**
 * Update payment verification status (Admin only)
 */
export const updatePaymentVerificationStatus = async (
  verificationId: string,
  status: 'pending' | 'verified' | 'failed',
  verificationNotes?: string,
  token?: string
): Promise<{ success: boolean; message: string; verification: any }> => {
  try {
    const response = await axios.put(
      `${API_BASE_URL}/api/payment-verification/admin/${verificationId}/status`,
      { status, verificationNotes },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      }
    );

    return response.data;
  } catch (error: any) {
    console.error('Error updating payment verification status:', error);
    throw new Error(
      error.response?.data?.message || 
      error.message || 
      'Failed to update payment verification status'
    );
  }
};

/**
 * Get all payment verifications (Admin only)
 */
export const getAllPaymentVerifications = async (
  token: string,
  page: number = 1,
  limit: number = 10,
  status?: string,
  verificationType?: string
): Promise<{
  success: boolean;
  count: number;
  total: number;
  page: number;
  pages: number;
  verifications: any[];
}> => {
  try {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString()
    });
    
    if (status) {
      params.append('status', status);
    }
    if (verificationType) {
      params.append('verificationType', verificationType);
    }

    const response = await axios.get(
      `${API_BASE_URL}/api/payment-verification/admin/all?${params.toString()}`,
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );

    return response.data;
  } catch (error: any) {
    console.error('Error getting all payment verifications:', error);
    throw new Error(
      error.response?.data?.message || 
      error.message || 
      'Failed to get all payment verifications'
    );
  }
};

/**
 * Get payment verification statistics (Admin only)
 */
export const getPaymentVerificationStats = async (
  token: string
): Promise<{ success: boolean; stats: any }> => {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/api/payment-verification/admin/stats`,
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );

    return response.data;
  } catch (error: any) {
    console.error('Error getting payment verification stats:', error);
    throw new Error(
      error.response?.data?.message || 
      error.message || 
      'Failed to get payment verification stats'
    );
  }
};
