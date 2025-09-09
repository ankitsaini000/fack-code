export interface RazorpayOptions {
  key?: string;
  amount: number;
  currency?: string;
  name?: string;
  description?: string;
  order_id?: string;
  handler: (response: any) => void;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  theme?: { color?: string };
  [key: string]: any;
}

import { handleUPIPaymentSuccess } from './paymentVerification';

export function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (document.getElementById('razorpay-sdk')) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.id = 'razorpay-sdk';
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => {
      console.log('Razorpay SDK loaded successfully');
      resolve(true);
    };
    script.onerror = (error) => {
      console.error('Failed to load Razorpay SDK:', error);
      resolve(false);
    };
    document.body.appendChild(script);
  });
}

export function openRazorpay(options: RazorpayOptions) {
  try {
    const key = options.key || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_4NmoG4TVzCWe4Q';
    
    if (!key) {
      throw new Error('Razorpay key not configured');
    }

    const razorpayOptions = {
      ...options,
      key,
    };

    console.log('Opening Razorpay with options:', {
      key: key.substring(0, 10) + '...',
      amount: options.amount,
      currency: options.currency,
      order_id: options.order_id
    });

    // @ts-ignore
    if (typeof window !== 'undefined' && window.Razorpay) {
      const rzp = new window.Razorpay(razorpayOptions);
      rzp.open();
    } else {
      throw new Error('Razorpay SDK not loaded');
    }
  } catch (error) {
    console.error('Error opening Razorpay:', error);
    throw error;
  }
}

interface UpiVerificationData {
  name: string;
  upiId: string;
  email?: string;
  contact?: string;
  [key: string]: any;
}

interface BankAccountVerificationData {
  accountHolderName: string;
  bankName: string;
  accountNumber: string;
  ifscOrSwift: string;
  branch: string;
  accountType: string;
  email?: string;
  contact?: string;
}

export async function verifyBankAccountWithRazorpay(
  bankData: BankAccountVerificationData,
  onSuccess?: (response: any) => void,
  onError?: (error: any) => void
) {
  try {
    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded) {
      throw new Error('Failed to load Razorpay SDK. Please try again.');
    }

    console.log('Creating Razorpay order for bank account verification:', {
      accountHolderName: bankData.accountHolderName,
      bankName: bankData.bankName,
      accountNumber: '****' + bankData.accountNumber.slice(-4)
    });

    const requestBody = {
      type: 'bank',
      ...bankData
    };
    
    console.log('Sending request body:', requestBody);

    // Create order for bank account verification
    const orderResponse = await fetch('/api/create-razorpay-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody),
    });

    if (!orderResponse.ok) {
      const errorData = await orderResponse.json();
      throw new Error(errorData.error || 'Failed to create payment order');
    }

    const orderData = await orderResponse.json();
    console.log('Razorpay order created:', orderData);
    
    const prefill: any = { name: bankData.accountHolderName };
    if (bankData.email) prefill.email = bankData.email;
    if (bankData.contact) prefill.contact = bankData.contact;

    openRazorpay({
      amount: orderData.amount, // 100 paise = ₹1
      currency: 'INR',
      name: 'Payment Method Verification',
      description: 'Verify your bank account with ₹1 payment',
      order_id: orderData.order_id,
      handler: async function (response: any) {
        try {
          console.log('Payment successful, verifying...', response);
          
          // Verify the payment
          const verifyResponse = await fetch('/api/verify-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              paymentMethodData: bankData
            }),
          });

          if (verifyResponse.ok) {
            const verifyData = await verifyResponse.json();
            console.log('Payment verified successfully:', verifyData);
            if (onSuccess) onSuccess({ ...response, verification: verifyData });
          } else {
            const errorData = await verifyResponse.json();
            throw new Error(errorData.error || 'Payment verification failed');
          }
        } catch (error) {
          console.error('Payment verification error:', error);
          if (onError) onError(error);
        }
      },
      prefill,
      theme: { color: '#3399cc' },
      modal: {
        ondismiss: function() {
          console.log('Payment modal dismissed');
          if (onError) onError('Payment cancelled by user');
        }
      }
    });
  } catch (error) {
    console.error('Bank account verification error:', error);
    if (onError) onError(error);
  }
}

export async function verifyUpiWithRazorpay(
  upiData: UpiVerificationData,
  onSuccess?: (response: any) => void,
  onError?: (error: any) => void
) {
  try {
    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded) {
      throw new Error('Failed to load Razorpay SDK. Please try again.');
    }

    console.log('Creating Razorpay order for UPI verification:', {
      name: upiData.name,
      upiId: upiData.upiId
    });

    const requestBody = {
      type: 'upi',
      name: upiData.name,
      upiId: upiData.upiId,
    };
    
    console.log('Sending request body:', requestBody);

    const response = await fetch('/api/create-razorpay-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to create payment order');
    }

    const data = await response.json();
    console.log('UPI verification order created:', data);
    
    const prefill: any = { name: upiData.name };
    if (upiData.email) prefill.email = upiData.email;
    if (upiData.contact) prefill.contact = upiData.contact;
    
    openRazorpay({
      amount: data.amount, // in paise
      currency: 'INR',
      name: 'UPI Verification',
      description: 'Verify your UPI ID with ₹1 payment',
      order_id: data.order_id,
      handler: function (response: any) {
        console.log('UPI verification payment successful:', response);
        
        // ✅ ADD THIS: Store UPI verification data in PaymentVerification collection
        const storeVerificationData = async () => {
          try {
            console.log('🔍 Starting UPI verification storage from razorpay.ts...');
            const token = localStorage.getItem('token');
            console.log('🔑 Token found:', !!token);
            
            if (token) {
              console.log('🚀 Calling handleUPIPaymentSuccess from razorpay.ts...');
              const verificationResult = await handleUPIPaymentSuccess(
                response,
                upiData.upiId,
                upiData.name,
                token
              );
              
              console.log('📊 Verification result from razorpay.ts:', verificationResult);
              
              if (verificationResult.success) {
                console.log('✅ UPI verification data stored successfully from razorpay.ts:', verificationResult.verification);
              } else {
                console.log('❌ Verification failed from razorpay.ts:', verificationResult.message);
              }
            } else {
              console.log('❌ No token found in localStorage from razorpay.ts');
            }
          } catch (error) {
            console.error('❌ Error storing UPI verification data from razorpay.ts:', error);
            if (error instanceof Error) {
              console.error('❌ Error details:', {
                message: error.message,
                stack: error.stack,
                name: error.name
              });
            }
          }
        };
        
        // Call the storage function
        storeVerificationData();
        
        // Call the original success callback
        if (onSuccess) onSuccess(response);
      },
      prefill,
      theme: { color: '#3399cc' },
      modal: {
        ondismiss: function() {
          console.log('UPI verification modal dismissed');
          if (onError) onError('Payment cancelled by user');
        }
      }
    });
  } catch (error) {
    console.error('UPI verification error:', error);
    if (onError) onError(error);
  }
} 