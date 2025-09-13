// Test script for ContactInfo API endpoints
const API_URL = 'http://localhost:5001/api';

async function testContactInfoAPI() {
  console.log('🧪 Testing ContactInfo API...\n');

  try {
    // Test 1: Create contact info
    console.log('1. Testing POST /contact-info');
    const createResponse = await fetch(`${API_URL}/contact-info`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'John Doe',
        mobileNumber: '+1234567890',
        email: 'john@example.com',
        type: 'schedule_call',
        message: 'I would like to schedule a call to discuss partnership opportunities.'
      })
    });

    const createData = await createResponse.json();
    console.log('Status:', createResponse.status);
    console.log('Response:', JSON.stringify(createData, null, 2));
    
    if (createResponse.ok) {
      console.log('✅ Contact info created successfully\n');
      
      // Test 2: Get all contact info (requires auth token)
      console.log('2. Testing GET /contact-info (requires authentication)');
      console.log('⚠️  This endpoint requires authentication - skipping for now\n');
      
      // Test 3: Get contact info by ID (requires auth token)
      console.log('3. Testing GET /contact-info/:id (requires authentication)');
      console.log('⚠️  This endpoint requires authentication - skipping for now\n');
      
    } else {
      console.log('❌ Failed to create contact info\n');
    }

  } catch (error) {
    console.error('❌ Error testing ContactInfo API:', error.message);
  }
}

// Test validation
async function testValidation() {
  console.log('🧪 Testing validation...\n');

  const testCases = [
    {
      name: 'Invalid mobile number',
      data: {
        name: 'John Doe',
        mobileNumber: '123', // Too short
        type: 'schedule_call'
      }
    },
    {
      name: 'Missing name',
      data: {
        mobileNumber: '+1234567890',
        type: 'schedule_call'
      }
    },
    {
      name: 'Invalid email',
      data: {
        name: 'John Doe',
        mobileNumber: '+1234567890',
        email: 'invalid-email',
        type: 'schedule_call'
      }
    }
  ];

  for (const testCase of testCases) {
    console.log(`Testing: ${testCase.name}`);
    try {
      const response = await fetch(`${API_URL}/contact-info`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(testCase.data)
      });

      const data = await response.json();
      console.log('Status:', response.status);
      console.log('Response:', JSON.stringify(data, null, 2));
      
      if (response.status === 400) {
        console.log('✅ Validation working correctly\n');
      } else {
        console.log('❌ Validation should have failed\n');
      }
    } catch (error) {
      console.error('❌ Error:', error.message, '\n');
    }
  }
}

// Run tests
async function runTests() {
  console.log('🚀 Starting ContactInfo API Tests\n');
  console.log('=' .repeat(50));
  
  await testContactInfoAPI();
  console.log('=' .repeat(50));
  await testValidation();
  
  console.log('🏁 Tests completed!');
}

// Check if running directly
if (require.main === module) {
  runTests().catch(console.error);
}

module.exports = { testContactInfoAPI, testValidation };
