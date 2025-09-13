// Test script to verify the Next.js API route is working
const API_URL = 'http://localhost:3000/api';

async function testNextJSAPIRoute() {
  console.log('🧪 Testing Next.js API route...\n');

  try {
    const response = await fetch(`${API_URL}/contact-info`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Test User',
        mobileNumber: '+1234567890',
        type: 'schedule_call'
      })
    });

    console.log('Status:', response.status);
    console.log('Status Text:', response.statusText);
    
    const data = await response.json();
    console.log('Response:', JSON.stringify(data, null, 2));
    
    if (response.ok) {
      console.log('✅ Next.js API route is working correctly\n');
    } else {
      console.log('❌ Next.js API route returned an error\n');
    }

  } catch (error) {
    console.error('❌ Error testing Next.js API route:', error.message);
    console.log('\n🔧 Troubleshooting tips:');
    console.log('1. Make sure the Next.js development server is running (npm run dev)');
    console.log('2. Check if the API route file exists at: frontend/src/app/api/contact-info/route.ts');
    console.log('3. Verify the backend server is running on port 5001');
    console.log('4. Check for any TypeScript compilation errors\n');
  }
}

// Test other API routes to see if they work
async function testOtherAPIRoutes() {
  console.log('🧪 Testing other API routes...\n');

  const routes = [
    '/hello',
    '/simple-test',
    '/test'
  ];

  for (const route of routes) {
    try {
      console.log(`Testing ${route}...`);
      const response = await fetch(`${API_URL}${route}`);
      console.log(`Status: ${response.status}`);
      
      if (response.ok) {
        const data = await response.text();
        console.log(`Response: ${data.substring(0, 100)}...`);
        console.log('✅ Working\n');
      } else {
        console.log('❌ Not working\n');
      }
    } catch (error) {
      console.log(`❌ Error: ${error.message}\n`);
    }
  }
}

// Run tests
async function runTests() {
  console.log('🚀 Starting API Route Tests\n');
  console.log('=' .repeat(50));
  
  await testNextJSAPIRoute();
  console.log('=' .repeat(50));
  await testOtherAPIRoutes();
  
  console.log('🏁 Tests completed!');
}

// Check if running directly
if (require.main === module) {
  runTests().catch(console.error);
}

module.exports = { testNextJSAPIRoute, testOtherAPIRoutes };
