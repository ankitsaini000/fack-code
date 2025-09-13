// Test script to verify the contact-info API is working
const API_URL = 'http://localhost:3000/api';

async function testContactInfoAPI() {
  console.log('🧪 Testing Contact Info API...\n');

  try {
    console.log('1. Testing POST /api/contact-info');
    
    const response = await fetch(`${API_URL}/contact-info`, {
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
    console.log('1. Make sure Next.js dev server is running: npm run dev');
    console.log('2. Make sure backend server is running on port 5001');
    console.log('3. Check browser console for any errors');
    console.log('4. Verify the API route file exists: frontend/src/app/api/contact-info/route.ts');
  }
}

// Test validation
async function testValidation() {
  console.log('\n🧪 Testing validation...\n');

  const testCases = [
    {
      name: 'Missing name',
      data: { mobileNumber: '+1234567890', type: 'schedule_call' }
    },
    {
      name: 'Invalid mobile number',
      data: { name: 'Test User', mobileNumber: '123', type: 'schedule_call' }
    }
  ];

  for (const testCase of testCases) {
    console.log(`Testing: ${testCase.name}`);
    try {
      const response = await fetch(`${API_URL}/contact-info`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(testCase.data)
      });

      if (response.status === 400) {
        console.log('✅ Validation working correctly');
      } else {
        console.log('❌ Validation should have failed');
      }
    } catch (error) {
      console.log(`❌ Error: ${error.message}`);
    }
  }
}

// Run tests
async function runTests() {
  console.log('🚀 Starting Contact Info API Tests\n');
  console.log('=' .repeat(50));
  
  await testContactInfoAPI();
  await testValidation();
  
  console.log('\n🏁 Tests completed!');
  console.log('\n📝 Next steps:');
  console.log('1. If tests pass, try the Schedule Call modal in the browser');
  console.log('2. Check the backend database for new contact info entries');
  console.log('3. Verify the modal shows success message after submission');
}

// Check if running directly
if (require.main === module) {
  runTests().catch(console.error);
}

module.exports = { testContactInfoAPI, testValidation };
