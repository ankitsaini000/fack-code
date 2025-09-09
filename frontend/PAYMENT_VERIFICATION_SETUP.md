# Payment Method Verification Setup

This document explains how to set up and use the payment method verification system with Razorpay integration.

## Overview

The payment verification system allows users to verify their bank accounts and UPI IDs by making a ₹1 payment through Razorpay. This ensures that the payment methods are valid and active.

## Features

- **Bank Account Verification**: Users can add bank accounts and verify them with a ₹1 payment
- **UPI ID Verification**: Users can verify UPI IDs with a ₹1 payment
- **Secure Payment Processing**: Uses Razorpay's secure payment gateway
- **Payment Verification**: Backend verification of payment signatures
- **User-Friendly Interface**: Clear instructions and feedback for users

## Setup Instructions

### 1. Razorpay Account Setup

1. Create a Razorpay account at [https://razorpay.com/](https://razorpay.com/)
2. Go to Settings → API Keys in your Razorpay Dashboard
3. Generate a new API key pair (Key ID and Key Secret)
4. Note down both keys for later use

### 2. Environment Variables

Add the following environment variables to your `.env.local` file:

```bash
# Razorpay Configuration
RAZORPAY_KEY_ID=your-razorpay-key-id-here
RAZORPAY_KEY_SECRET=your-razorpay-key-secret-here
NEXT_PUBLIC_RAZORPAY_KEY_ID=your-razorpay-key-id-here
```

### 3. Install Dependencies

The Razorpay package is already included in the project dependencies. If you need to install it manually:

```bash
npm install razorpay
```

## How It Works

### 1. User Adds Payment Method

1. User navigates to `/creator-dashboard?tab=settings`
2. User clicks "Add Account" or "Verify with UPI"
3. User fills in the required payment method details
4. User clicks "Verify & Add Account (₹1)" or "Verify UPI (₹1)"

### 2. Payment Process

1. System creates a Razorpay order for ₹1
2. User is redirected to Razorpay payment gateway
3. User completes the payment using their preferred method
4. Razorpay redirects back to the application

### 3. Verification

1. System verifies the payment signature
2. If verification is successful, the payment method is added
3. User receives confirmation message
4. Payment method appears in their account

## API Endpoints

### Create Razorpay Order
- **URL**: `/api/create-razorpay-order`
- **Method**: `POST`
- **Purpose**: Creates a payment order for verification

### Verify Payment
- **URL**: `/api/verify-payment`
- **Method**: `POST`
- **Purpose**: Verifies the payment signature and marks payment method as verified

## Security Features

- **Payment Signature Verification**: All payments are verified using HMAC-SHA256 signatures
- **Secure Data Handling**: Sensitive data like account numbers are truncated in logs
- **Environment Variable Protection**: API keys are stored securely in environment variables

## Testing

### Test Mode
- Use Razorpay test mode for development
- Test cards and UPI IDs are available in Razorpay documentation
- No real money is charged in test mode

### Production Mode
- Switch to live mode for production
- Real payments will be processed
- Ensure proper error handling and logging

## Error Handling

The system handles various error scenarios:
- Payment gateway failures
- Network errors
- Invalid payment signatures
- User cancellations

## User Experience

- Clear instructions about the verification process
- Informative error messages
- Success confirmations
- Loading states during payment processing

## Troubleshooting

### Common Issues

1. **Payment Order Creation Fails**
   - Check Razorpay API keys
   - Verify environment variables
   - Check network connectivity

2. **Payment Verification Fails**
   - Ensure proper signature verification
   - Check Razorpay webhook configuration
   - Verify payment data integrity

3. **Razorpay SDK Not Loading**
   - Check internet connection
   - Verify script loading in browser console
   - Ensure proper error handling

### Debug Mode

Enable debug logging by checking browser console and server logs for detailed error information.

## Support

For technical support:
1. Check Razorpay documentation
2. Review server logs for errors
3. Verify environment configuration
4. Test with Razorpay test mode first

## Future Enhancements

- Webhook integration for real-time payment updates
- Multiple payment method support
- Payment history tracking
- Automated verification reminders
- Integration with user verification system

