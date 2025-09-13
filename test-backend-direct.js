// Test script to verify backend is accessible directly
const BACKEND_URL = 'http://localhost:5001/api';

async function testBackendDirect() {
  console.log('🧪 Testing Backend Direct Connection...\n');

  try {
    console.log('1. Testing POST /contact-info to backend');
    
    const response = await fetch(`${BACKEND_URL}/contact-info`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Test User',
        mobileNumber: '+1234567890',
        type: 'schedule_call',
        message: 'Test message for schedule call'
      })
    });

    console.log('Status:', response.status);
    console.log('Status Text:', response.statusText);
    
    if (response.ok) {
      const data = await response.json();
      console.log('✅ Success! Response:', JSON.stringify(data, null, 2));
    } else {
      const errorData = await response.json().catch(() => ({}));
      console.log('❌ Error Response:', JSON.stringify(errorData, null, 2));
    }

  } catch (error) {
    console.error('❌ Network Error:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Make sure backend server is running: cd backend && npm start');
    console.log('2. Check if backend is running on port 5001');
    console.log('3. Verify ContactInfo routes are properly set up');
    console.log('4. Check backend console for any errors');
  }
}

// Test if backend is reachable
async function testBackendHealth() {
  console.log('\n🧪 Testing Backend Health...\n');

  try {
    // Try to reach a simple endpoint first
    const response = await fetch(`${BACKEND_URL}/test`, {
      method: 'GET',
    });

    console.log('Backend Health Check Status:', response.status);
    
    if (response.ok) {
      console.log('✅ Backend is reachable');
    } else {
      console.log('⚠️  Backend responded but with error status');
    }

  } catch (error) {
    console.error('❌ Backend is not reachable:', error.message);
    console.log('\n🔧 Make sure to:');
    console.log('1. Start the backend server: cd backend && npm start');
    console.log('2. Check if it\'s running on port 5001');
    console.log('3. Verify no firewall is blocking the connection');
  }
}

// Run tests
async function runTests() {
  console.log('🚀 Starting Backend Direct Tests\n');
  console.log('=' .repeat(50));
  
  await testBackendHealth();
  console.log('=' .repeat(50));
  await testBackendDirect();
  
  console.log('\n🏁 Tests completed!');
}

// Check if running directly
if (require.main === module) {
  runTests().catch(console.error);
}

module.exports = { testBackendDirect, testBackendHealth };
