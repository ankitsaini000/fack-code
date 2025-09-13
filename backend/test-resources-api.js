const axios = require('axios');

const API_BASE = 'http://localhost:5001/api';

// Test function to verify resources API
async function testResourcesAPI() {
  console.log('🧪 Testing Resources API...\n');

  try {
    // Test 1: Get all resources (should work even without auth for testing)
    console.log('1. Testing GET /admin/resources');
    try {
      const response = await axios.get(`${API_BASE}/admin/resources`);
      console.log('✅ GET /admin/resources - Success');
      console.log(`   Found ${response.data.length} resources`);
    } catch (error) {
      console.log('❌ GET /admin/resources - Failed');
      console.log(`   Error: ${error.response?.data?.error || error.message}`);
    }

    // Test 2: Get resource stats
    console.log('\n2. Testing GET /admin/resources/stats');
    try {
      const response = await axios.get(`${API_BASE}/admin/resources/stats`);
      console.log('✅ GET /admin/resources/stats - Success');
      console.log(`   Stats:`, response.data);
    } catch (error) {
      console.log('❌ GET /admin/resources/stats - Failed');
      console.log(`   Error: ${error.response?.data?.error || error.message}`);
    }

    // Test 3: Test with invalid ID
    console.log('\n3. Testing GET /admin/resources/invalid-id');
    try {
      const response = await axios.get(`${API_BASE}/admin/resources/invalid-id`);
      console.log('✅ GET /admin/resources/invalid-id - Success (unexpected)');
    } catch (error) {
      if (error.response?.status === 404) {
        console.log('✅ GET /admin/resources/invalid-id - Correctly returned 404');
      } else {
        console.log('❌ GET /admin/resources/invalid-id - Unexpected error');
        console.log(`   Error: ${error.response?.data?.error || error.message}`);
      }
    }

    console.log('\n🎉 Resources API test completed!');
    console.log('\n📝 Note: POST, PUT, DELETE endpoints require authentication.');
    console.log('   To test file uploads, use the admin panel or Postman with proper auth tokens.');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

// Run the test
testResourcesAPI();
