const axios = require('axios');

// Test payment verification endpoint
async function testPaymentVerification() {
  try {
    console.log('🧪 Testing Payment Verification Endpoint...');
    
    // Test if server is running
    try {
      const healthCheck = await axios.get('http://localhost:5001/api');
      console.log('✅ Server is running');
    } catch (error) {
      console.log('❌ Server is not running. Please start the backend server first.');
      console.log('Run: cd backend && npm run dev');
      return;
    }

    // Test the payment verification endpoint (without auth - should return 401)
    try {
      const response = await axios.post('http://localhost:5001/api/payment-verification/upi', {
        razorpay_order_id: 'test_order',
        razorpay_payment_id: 'test_payment',
        razorpay_signature: 'test_signature',
        upiId: 'test@upi',
        name: 'Test User'
      });
      console.log('❌ Endpoint should require authentication');
    } catch (error) {
      if (error.response?.status === 401) {
        console.log('✅ Endpoint is accessible and requires authentication (401)');
      } else if (error.response?.status === 404) {
        console.log('❌ Endpoint not found (404). Check if routes are registered.');
      } else {
        console.log('✅ Endpoint responded:', error.response?.status, error.response?.statusText);
      }
    }

    console.log('\n📋 To test with your UPI verification data:');
    console.log('1. Get a valid JWT token by logging in');
    console.log('2. Use the token in Authorization header');
    console.log('3. Send POST request to: /api/payment-verification/upi');
    console.log('4. Include your payment data in the request body');
    
    console.log('\n🔑 Example with your payment data:');
    const testData = {
      razorpay_order_id: 'order_RA3qHbq0KXqXMj', // Replace with your actual order ID
      razorpay_payment_id: 'pay_RA49hSptOO1ihh', // Your payment ID
      razorpay_signature: 'your_signature_here', // Your actual signature
      upiId: 'your@upi',
      name: 'Your Name'
    };
    
    console.log('Request body:', JSON.stringify(testData, null, 2));
    
    console.log('\n📝 Example curl command:');
    console.log(`curl -X POST http://localhost:5001/api/payment-verification/upi \\
      -H "Content-Type: application/json" \\
      -H "Authorization: Bearer YOUR_JWT_TOKEN" \\
      -d '${JSON.stringify(testData, null, 2)}'`);

    console.log('\n📊 Available endpoints:');
    console.log('POST /api/payment-verification/upi - Store UPI verification');
    console.log('GET /api/payment-verification/history - Get user history');
    console.log('GET /api/payment-verification/:id - Get specific verification');
    console.log('PUT /api/payment-verification/admin/:id/status - Admin: Update status');
    console.log('GET /api/payment-verification/admin/all - Admin: Get all verifications');
    console.log('GET /api/payment-verification/admin/stats - Admin: Get statistics');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

// Test getting verification history
async function testGetVerificationHistory() {
  try {
    console.log('\n📚 To test getting verification history:');
    console.log('GET /api/payment-verification/history');
    console.log('Headers: Authorization: Bearer YOUR_JWT_TOKEN');
    
    console.log('\n🔍 To test getting specific verification:');
    console.log('GET /api/payment-verification/VERIFICATION_ID');
    console.log('Headers: Authorization: Bearer YOUR_JWT_TOKEN');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

// Run tests
testPaymentVerification();
testGetVerificationHistory();

console.log('\n✅ Test script completed. Check the console for instructions.');
console.log('\n💡 Next steps:');
console.log('1. Start your backend server');
console.log('2. Get a valid JWT token');
console.log('3. Test the endpoint with your actual payment data');
console.log('4. Check the database for stored verification records');
