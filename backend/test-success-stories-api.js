const axios = require('axios');

const API_BASE = 'http://localhost:5001/api';

// Test function to verify success stories API
async function testSuccessStoriesAPI() {
  console.log('🧪 Testing Success Stories API...\n');

  try {
    // Test 1: Get all success stories (should work even without auth for testing)
    console.log('1. Testing GET /admin/success-stories');
    try {
      const response = await axios.get(`${API_BASE}/admin/success-stories`);
      console.log('✅ GET /admin/success-stories - Success');
      console.log(`   Found ${response.data.length} success stories`);
    } catch (error) {
      console.log('❌ GET /admin/success-stories - Failed');
      console.log(`   Error: ${error.response?.data?.error || error.message}`);
    }

    // Test 2: Get success story stats
    console.log('\n2. Testing GET /admin/success-stories/stats');
    try {
      const response = await axios.get(`${API_BASE}/admin/success-stories/stats`);
      console.log('✅ GET /admin/success-stories/stats - Success');
      console.log(`   Stats:`, response.data);
    } catch (error) {
      console.log('❌ GET /admin/success-stories/stats - Failed');
      console.log(`   Error: ${error.response?.data?.error || error.message}`);
    }

    // Test 3: Get published success stories (public endpoint)
    console.log('\n3. Testing GET /admin/success-stories/published');
    try {
      const response = await axios.get(`${API_BASE}/admin/success-stories/published`);
      console.log('✅ GET /admin/success-stories/published - Success');
      console.log(`   Found ${response.data.successStories.length} published success stories`);
      console.log(`   Pagination:`, response.data.pagination);
    } catch (error) {
      console.log('❌ GET /admin/success-stories/published - Failed');
      console.log(`   Error: ${error.response?.data?.error || error.message}`);
    }

    // Test 4: Get featured success stories (public endpoint)
    console.log('\n4. Testing GET /admin/success-stories/featured');
    try {
      const response = await axios.get(`${API_BASE}/admin/success-stories/featured`);
      console.log('✅ GET /admin/success-stories/featured - Success');
      console.log(`   Found ${response.data.length} featured success stories`);
    } catch (error) {
      console.log('❌ GET /admin/success-stories/featured - Failed');
      console.log(`   Error: ${error.response?.data?.error || error.message}`);
    }

    // Test 5: Test with invalid ID
    console.log('\n5. Testing GET /admin/success-stories/invalid-id');
    try {
      const response = await axios.get(`${API_BASE}/admin/success-stories/invalid-id`);
      console.log('✅ GET /admin/success-stories/invalid-id - Success (unexpected)');
    } catch (error) {
      if (error.response?.status === 404) {
        console.log('✅ GET /admin/success-stories/invalid-id - Correctly returned 404');
      } else {
        console.log('❌ GET /admin/success-stories/invalid-id - Unexpected error');
        console.log(`   Error: ${error.response?.data?.error || error.message}`);
      }
    }

    // Test 6: Test published success stories with filters
    console.log('\n6. Testing GET /admin/success-stories/published with filters');
    try {
      const response = await axios.get(`${API_BASE}/admin/success-stories/published?page=1&limit=5&featured=true`);
      console.log('✅ GET /admin/success-stories/published with filters - Success');
      console.log(`   Found ${response.data.successStories.length} featured success stories`);
    } catch (error) {
      console.log('❌ GET /admin/success-stories/published with filters - Failed');
      console.log(`   Error: ${error.response?.data?.error || error.message}`);
    }

    // Test 7: Test featured success stories with limit
    console.log('\n7. Testing GET /admin/success-stories/featured with limit');
    try {
      const response = await axios.get(`${API_BASE}/admin/success-stories/featured?limit=3`);
      console.log('✅ GET /admin/success-stories/featured with limit - Success');
      console.log(`   Found ${response.data.length} featured success stories (limited to 3)`);
    } catch (error) {
      console.log('❌ GET /admin/success-stories/featured with limit - Failed');
      console.log(`   Error: ${error.response?.data?.error || error.message}`);
    }

    console.log('\n🎉 Success Stories API test completed!');
    console.log('\n📝 Note: POST, PUT, DELETE endpoints require authentication.');
    console.log('   To test success story creation, use the admin panel or Postman with proper auth tokens.');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

// Run the test
testSuccessStoriesAPI();
