const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';
const TEST_EMAIL = 'test@example.com';

async function testForgotPassword() {
  console.log('🧪 Testing Forgot Password System...\n');

  try {
    // Test 1: Send OTP
    console.log('1️⃣ Testing: Send OTP');
    const sendOTPResponse = await axios.post(`${BASE_URL}/forgot-password/send-otp`, {
      email: TEST_EMAIL
    });
    console.log('✅ Send OTP successful:', sendOTPResponse.data.message);
    console.log('');

    // Test 2: Verify OTP (this will fail with invalid OTP, which is expected)
    console.log('2️⃣ Testing: Verify OTP (with invalid OTP)');
    try {
      const verifyOTPResponse = await axios.post(`${BASE_URL}/forgot-password/verify-otp`, {
        email: TEST_EMAIL,
        otp: '000000'
      });
      console.log('✅ Verify OTP successful:', verifyOTPResponse.data.message);
    } catch (error) {
      if (error.response?.status === 400) {
        console.log('✅ Verify OTP failed as expected (invalid OTP):', error.response.data.message);
      } else {
        console.log('❌ Verify OTP unexpected error:', error.response?.data || error.message);
      }
    }
    console.log('');

    // Test 3: Resend OTP
    console.log('3️⃣ Testing: Resend OTP');
    try {
      const resendOTPResponse = await axios.post(`${BASE_URL}/forgot-password/resend-otp`, {
        email: TEST_EMAIL
      });
      console.log('✅ Resend OTP successful:', resendOTPResponse.data.message);
    } catch (error) {
      if (error.response?.status === 429) {
        console.log('✅ Resend OTP failed as expected (rate limited):', error.response.data.message);
      } else {
        console.log('❌ Resend OTP unexpected error:', error.response?.data || error.message);
      }
    }
    console.log('');

    console.log('🎉 Forgot Password System Tests Completed!');
    console.log('📝 Note: Some tests may fail with invalid data, which is expected behavior.');

  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.log('\n💡 Make sure the backend server is running on port 5000');
      console.log('   Run: npm run dev (in backend directory)');
    }
  }
}

// Run the test
testForgotPassword();
