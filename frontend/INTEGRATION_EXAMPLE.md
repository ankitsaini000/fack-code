# Payment Verification Integration Example

This document shows how to integrate the new payment verification storage system with your existing UPI verification flows.

## 🎯 Quick Integration

### 1. Update Your Razorpay Success Handler

When you receive a successful UPI payment response from Razorpay, add this call to store the verification data:

```typescript
import { handleUPIPaymentSuccess } from '../utils/paymentVerification';

// In your existing Razorpay payment success handler
const handleRazorpaySuccess = async (response: any) => {
  try {
    console.log('UPI verification payment successful:', response);
    
    // Get user token from localStorage or context
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('User not authenticated');
    }

    // Store UPI verification data in backend
    const verificationResult = await handleUPIPaymentSuccess(
      response,
      upiId,        // The UPI ID that was verified
      userName,      // User's name
      token
    );

    if (verificationResult.success) {
      console.log('✅ UPI verification data stored successfully:', verificationResult.verification);
      toast.success('UPI verification completed and stored!');
      
      // Update your UI state here
      // setVerificationStatus('verified');
      // closeModal();
    }
  } catch (error) {
    console.error('❌ Error storing UPI verification:', error);
    // Handle error gracefully - don't fail the payment flow
    toast.warning('Payment successful but verification storage failed');
  }
};
```

### 2. Complete Integration Example

Here's a complete example of how to integrate this with your existing UPI verification component:

```typescript
import React, { useState } from 'react';
import { handleUPIPaymentSuccess } from '../utils/paymentVerification';

const UPIVerificationComponent = () => {
  const [upiId, setUpiId] = useState('');
  const [userName, setUserName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleUPIVerification = async () => {
    if (!upiId || !userName) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    
    try {
      // Your existing Razorpay order creation logic
      const orderResponse = await createRazorpayOrder({
        amount: 100,
        currency: 'INR',
        receipt: `upi_${Date.now()}`,
        notes: { upiId, userName }
      });

      // Razorpay payment options
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: 100,
        currency: 'INR',
        name: 'UPI Verification',
        description: 'Verify your UPI ID',
        order_id: orderResponse.order_id,
        handler: async function (response: any) {
          try {
            console.log('UPI verification payment successful:', response);
            
            // Store verification data in backend
            const token = localStorage.getItem('token');
            if (token) {
              const verificationResult = await handleUPIPaymentSuccess(
                response,
                upiId,
                userName,
                token
              );
              
              if (verificationResult.success) {
                toast.success('UPI verification completed successfully!');
                // Update your UI state here
                setUpiId('');
                setUserName('');
                // setVerificationStatus('verified');
              }
            }
          } catch (error) {
            console.error('Error storing verification data:', error);
            toast.warning('Payment successful but verification storage failed');
          }
        },
        prefill: {
          name: userName,
        },
        theme: { color: '#3399cc' }
      };

      // Open Razorpay
      const rzp = new (window as any).Razorpay(options);
      rzp.open();
      
    } catch (error) {
      console.error('Error creating order:', error);
      toast.error('Failed to create payment order');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="UPI ID"
        value={upiId}
        onChange={(e) => setUpiId(e.target.value)}
      />
      <input
        type="text"
        placeholder="Your Name"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
      />
      <button 
        onClick={handleUPIVerification}
        disabled={isLoading}
      >
        {isLoading ? 'Processing...' : 'Verify UPI'}
      </button>
    </div>
  );
};
```

## 🔧 Integration Points

### 1. Existing Verification Flows

The system automatically stores data when you call:
- `/api/brand-verification/payment/verify` (for brands)
- `/api/creator-verification/payment/verify` (for creators)

### 2. New Dedicated Endpoint

You can also use the dedicated endpoint:
- `/api/payment-verification/upi` - For any UPI verification storage

### 3. Data Consistency

Both approaches ensure:
- Data is stored in PaymentVerification model
- Razorpay payment details are captured
- User verification status is updated
- Audit trail is maintained

## 🧪 Testing Your Integration

### 1. Test with Your Payment Data

Use the payment data you provided:
```typescript
const testData = {
  razorpay_order_id: 'order_RA3qHbq0KXqXMj',
  razorpay_payment_id: 'pay_RA49hSptOO1ihh',
  razorpay_signature: 'your_actual_signature',
  upiId: 'your@upi',
  name: 'Your Name'
};
```

### 2. Verify Storage

After successful storage, check:
- PaymentVerification model in database
- Console logs for confirmation
- API response with verification details

### 3. Test Error Handling

Test various scenarios:
- Missing fields
- Invalid signature
- Duplicate payment
- Authentication failure

## 🚀 Benefits

1. **Complete Tracking**: All UPI verifications are now centrally stored
2. **Audit Trail**: Full payment history with Razorpay details
3. **Admin Management**: Easy to manage and monitor verifications
4. **Backward Compatibility**: Existing flows continue to work
5. **Error Resilience**: Storage failures don't break payment flow
6. **Data Consistency**: Verification data is stored in multiple places

## 📋 Next Steps

1. ✅ **Backend Setup**: Payment verification system is ready
2. ✅ **Frontend Utilities**: Helper functions are available
3. 🔄 **Integration**: Add storage call to your Razorpay success handler
4. 🧪 **Testing**: Test with your existing payment flow
5. 📊 **Verification**: Check database for stored records
6. 🎯 **Production**: Deploy and monitor

## 💡 Pro Tips

1. **Always handle errors gracefully** - Don't let storage failures break the payment flow
2. **Log everything** - Use console logs to track the verification process
3. **Test thoroughly** - Test with various payment scenarios
4. **Monitor database** - Check that records are being stored correctly
5. **Use admin tools** - Monitor verifications through admin endpoints

## 🆘 Need Help?

If you encounter issues:
1. Check console logs for detailed error messages
2. Verify all required fields are present
3. Confirm JWT token is valid
4. Test endpoint accessibility with the test script
5. Review the comprehensive README documentation

The payment verification system is now ready to store your UPI verification data properly in the backend! 🎉
