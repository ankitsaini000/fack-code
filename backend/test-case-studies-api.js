const axios = require('axios');

const API_BASE = 'http://localhost:5001/api';

// Test function to verify case studies API
async function testCaseStudiesAPI() {
  console.log('🧪 Testing Case Studies API...\n');

  try {
    // Test 1: Get all case studies (should work even without auth for testing)
    console.log('1. Testing GET /admin/case-studies');
    try {
      const response = await axios.get(`${API_BASE}/admin/case-studies`);
      console.log('✅ GET /admin/case-studies - Success');
      console.log(`   Found ${response.data.length} case studies`);
    } catch (error) {
      console.log('❌ GET /admin/case-studies - Failed');
      console.log(`   Error: ${error.response?.data?.error || error.message}`);
    }

    // Test 2: Get case study stats
    console.log('\n2. Testing GET /admin/case-studies/stats');
    try {
      const response = await axios.get(`${API_BASE}/admin/case-studies/stats`);
      console.log('✅ GET /admin/case-studies/stats - Success');
      console.log(`   Stats:`, response.data);
    } catch (error) {
      console.log('❌ GET /admin/case-studies/stats - Failed');
      console.log(`   Error: ${error.response?.data?.error || error.message}`);
    }

    // Test 3: Get published case studies (public endpoint)
    console.log('\n3. Testing GET /admin/case-studies/published');
    try {
      const response = await axios.get(`${API_BASE}/admin/case-studies/published`);
      console.log('✅ GET /admin/case-studies/published - Success');
      console.log(`   Found ${response.data.caseStudies.length} published case studies`);
      console.log(`   Pagination:`, response.data.pagination);
    } catch (error) {
      console.log('❌ GET /admin/case-studies/published - Failed');
      console.log(`   Error: ${error.response?.data?.error || error.message}`);
    }

    // Test 4: Test with invalid ID
    console.log('\n4. Testing GET /admin/case-studies/invalid-id');
    try {
      const response = await axios.get(`${API_BASE}/admin/case-studies/invalid-id`);
      console.log('✅ GET /admin/case-studies/invalid-id - Success (unexpected)');
    } catch (error) {
      if (error.response?.status === 404) {
        console.log('✅ GET /admin/case-studies/invalid-id - Correctly returned 404');
      } else {
        console.log('❌ GET /admin/case-studies/invalid-id - Unexpected error');
        console.log(`   Error: ${error.response?.data?.error || error.message}`);
      }
    }

    // Test 5: Test published case studies with filters
    console.log('\n5. Testing GET /admin/case-studies/published with filters');
    try {
      const response = await axios.get(`${API_BASE}/admin/case-studies/published?page=1&limit=5&featured=true`);
      console.log('✅ GET /admin/case-studies/published with filters - Success');
      console.log(`   Found ${response.data.caseStudies.length} featured case studies`);
    } catch (error) {
      console.log('❌ GET /admin/case-studies/published with filters - Failed');
      console.log(`   Error: ${error.response?.data?.error || error.message}`);
    }

    console.log('\n🎉 Case Studies API test completed!');
    console.log('\n📝 Note: POST, PUT, DELETE endpoints require authentication.');
    console.log('   To test case study creation, use the admin panel or Postman with proper auth tokens.');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

// Run the test
testCaseStudiesAPI();
