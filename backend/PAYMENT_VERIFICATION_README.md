# Payment Verification System

This document explains the complete payment verification system implementation for storing UPI verification data in the backend.

## 🎯 Overview

The payment verification system stores verification data in a dedicated `PaymentVerification` collection, providing:
- Complete audit trail of all payment verifications
- Razorpay payment details storage
- User verification history tracking
- Admin management capabilities
- Comprehensive reporting and statistics

## 🏗️ System Architecture

### 1. Database Collection
- **Collection Name**: `PaymentVerification`
- **Purpose**: Store all payment verification records
- **Indexes**: Optimized for fast lookups by user, payment ID, and status

### 2. API Endpoints
- **Base Path**: `/api/payment-verification`
- **Authentication**: JWT token required for all endpoints
- **Admin Routes**: Protected admin-only functions

## 📊 Data Model

### PaymentVerification Schema
```typescript
{
  _id: ObjectId,                    // Unique verification ID
  user: ObjectId,                   // User who made the payment
  verificationType: 'upi' | 'bank_account',
  status: 'pending' | 'verified' | 'failed',
  
  // UPI Verification Fields
  upiData: {
    name: string,                    // User's name
    upiId: string,                  // UPI ID
    isDefault: boolean              // Whether this is default UPI
  },
  
  // Razorpay Payment Details
  razorpayOrderId: string,          // Razorpay order ID
  razorpayPaymentId: string,        // Razorpay payment ID (unique)
  razorpaySignature: string,        // Payment signature
  amount: number,                   // Amount in paise
  currency: string,                 // Currency (INR)
  
  // Verification Details
  verifiedAt: Date,                 // When verification completed
  verificationNotes: string,        // Additional notes
  
  // Metadata
  createdAt: Date,                  // Record creation time
  updatedAt: Date                   // Last update time
}
```

## 🚀 API Endpoints

### 1. Store UPI Verification
```http
POST /api/payment-verification/upi
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json

{
  "razorpay_order_id": "order_RA3qHbq0KXqXMj",
  "razorpay_payment_id": "pay_RA49hSptOO1ihh",
  "razorpay_signature": "fb7d39441a17824c845034ea6491360edbc517135eb2fc9be428ec12250a8d92",
  "upiId": "user@upi",
  "name": "John Doe",
  "amount": 100,
  "currency": "INR"
}
```

**Response:**
```json
{
  "success": true,
  "message": "UPI verification data stored successfully",
  "verification": {
    "_id": "verification_id",
    "user": "user_id",
    "verificationType": "upi",
    "status": "verified",
    "upiData": {
      "name": "John Doe",
      "upiId": "user@upi",
      "isDefault": false
    },
    "razorpayOrderId": "order_RA3qHbq0KXqXMj",
    "razorpayPaymentId": "pay_RA49hSptOO1ihh",
    "razorpaySignature": "fb7d39441a17824c845034ea6491360edbc517135eb2fc9be428ec12250a8d92",
    "amount": 100,
    "currency": "INR",
    "verifiedAt": "2024-01-15T10:30:00.000Z",
    "verificationNotes": "UPI verification completed successfully via Razorpay payment",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### 2. Get User Verification History
```http
GET /api/payment-verification/history?verificationType=upi&status=verified&page=1&limit=10
Authorization: Bearer <JWT_TOKEN>
```

**Response:**
```json
{
  "success": true,
  "count": 5,
  "total": 15,
  "page": 1,
  "pages": 2,
  "verifications": [...]
}
```

### 3. Get Specific Verification
```http
GET /api/payment-verification/:id
Authorization: Bearer <JWT_TOKEN>
```

### 4. Admin: Update Verification Status
```http
PUT /api/payment-verification/admin/:id/status
Authorization: Bearer <ADMIN_JWT_TOKEN>
Content-Type: application/json

{
  "status": "verified",
  "verificationNotes": "Manually verified by admin"
}
```

### 5. Admin: Get All Verifications
```http
GET /api/payment-verification/admin/all?page=1&limit=10&status=verified&verificationType=upi
Authorization: Bearer <ADMIN_JWT_TOKEN>
```

### 6. Admin: Get Statistics
```http
GET /api/payment-verification/admin/stats
Authorization: Bearer <ADMIN_JWT_TOKEN>
```

## 🔧 Frontend Integration

### 1. Import Utility Functions
```typescript
import { 
  storeUPIVerification, 
  handleUPIPaymentSuccess,
  getPaymentVerificationHistory 
} from '../utils/paymentVerification';
```

### 2. Store UPI Verification After Payment
```typescript
// After successful Razorpay payment
const handleRazorpaySuccess = async (response: any) => {
  try {
    console.log('UPI verification payment successful:', response);
    
    // Get user token
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('User not authenticated');
    }

    // Store verification data
    const verificationResult = await handleUPIPaymentSuccess(
      response,
      upiId,        // The UPI ID that was verified
      userName,      // User's name
      token
    );

    if (verificationResult.success) {
      console.log('UPI verification stored successfully:', verificationResult.verification);
      toast.success('UPI verification completed and stored!');
    }
  } catch (error) {
    console.error('Error storing UPI verification:', error);
    toast.warning('Payment successful but verification storage failed');
  }
};
```

### 3. Get Verification History
```typescript
const getHistory = async () => {
  try {
    const token = localStorage.getItem('token');
    const history = await getPaymentVerificationHistory(token, 'upi', 'verified');
    console.log('Verification history:', history);
  } catch (error) {
    console.error('Error getting history:', error);
  }
};
```

## 🧪 Testing

### 1. Test Endpoint Accessibility
```bash
cd backend
node test-payment-verification.js
```

### 2. Test with Your Payment Data
Use the payment data you provided:
```json
{
  "razorpay_order_id": "order_RA3qHbq0KXqXMj",
  "razorpay_payment_id": "pay_RA49hSptOO1ihh",
  "razorpay_signature": "your_actual_signature",
  "upiId": "your@upi",
  "name": "Your Name"
}
```

### 3. Manual Testing Steps
1. Start backend server: `npm run dev`
2. Get JWT token by logging in
3. Test endpoint with Postman or curl
4. Verify data is stored in database
5. Check console logs for confirmation

## 🔒 Security Features

1. **JWT Authentication**: All endpoints require valid JWT token
2. **Signature Verification**: Razorpay payment signature is verified
3. **User Isolation**: Users can only access their own verification data
4. **Admin Controls**: Admin functions are protected
5. **Duplicate Prevention**: Prevents storing duplicate payment verifications
6. **Input Validation**: Comprehensive field validation

## 📈 Monitoring and Logging

### Console Logs
- Payment verification requests received
- Razorpay signature verification results
- Database storage confirmations
- Error details for debugging

### Database Queries
- Indexes on frequently queried fields
- Efficient lookups by user and payment ID
- Audit trail for all verifications

## 🚨 Error Handling

### Common Error Scenarios
1. **Missing Fields**: Returns 400 with specific field names
2. **Invalid Signature**: Returns 400 for signature verification failure
3. **User Not Found**: Returns 404 if user doesn't exist
4. **Duplicate Payment**: Returns 400 if payment already verified
5. **Unauthorized**: Returns 401 for missing/invalid token
6. **Admin Required**: Returns 403 for admin-only functions

### Error Response Format
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error information"
}
```

## 🔄 Integration with Existing System

### 1. Automatic Storage
The system can be integrated with existing verification flows:
- Brand verification endpoints
- Creator verification endpoints
- Any other payment verification flows

### 2. Backward Compatibility
- Existing verification endpoints continue to work
- New PaymentVerification storage is added without breaking changes
- Verification status remains intact

## 📊 Admin Dashboard Features

### 1. Verification Management
- View all verifications with pagination
- Filter by type, status, and date
- Update verification status
- Add admin notes

### 2. Statistics and Analytics
- Total verification counts
- Breakdown by verification type
- Status distribution
- Time-based trends

### 3. User Management
- View verification history per user
- Monitor verification progress
- Identify verification issues

## 🚀 Future Enhancements

1. **Webhook Support**: Add Razorpay webhook handling
2. **Email Notifications**: Send verification completion emails
3. **Analytics Dashboard**: Enhanced reporting and visualization
4. **Bulk Operations**: Admin tools for bulk verification updates
5. **API Rate Limiting**: Add rate limiting for verification endpoints
6. **Export Functionality**: Export verification data to CSV/Excel

## 🛠️ Troubleshooting

### Common Issues

1. **Endpoint Not Found (404)**
   - Check if routes are registered in index.ts
   - Verify server is running
   - Check route path configuration

2. **Authentication Failed (401)**
   - Ensure JWT token is valid
   - Check token expiration
   - Verify token format in Authorization header

3. **Signature Verification Failed (400)**
   - Check Razorpay key configuration
   - Verify signature generation logic
   - Ensure all required fields are present

4. **Database Errors**
   - Check MongoDB connection
   - Verify PaymentVerification model exists
   - Check database permissions

### Debug Steps

1. Check console logs for detailed error messages
2. Verify all required fields are present in request
3. Confirm Razorpay configuration is correct
4. Test with valid JWT token
5. Check database connectivity and permissions
6. Run test script to verify endpoint accessibility

## 📞 Support

For issues or questions:
1. Check console logs for error details
2. Verify API endpoint configurations
3. Test with provided test scripts
4. Review this documentation
5. Check database schemas and indexes
6. Verify Razorpay configuration

## 🎉 Success Criteria

The system is working correctly when:
1. ✅ UPI verification data is stored in PaymentVerification collection
2. ✅ Razorpay payment details are captured accurately
3. ✅ User verification status is updated
4. ✅ Admin can access and manage verifications
5. ✅ Verification history is retrievable
6. ✅ Console logs show successful storage confirmations
7. ✅ Database contains verification records with proper structure
