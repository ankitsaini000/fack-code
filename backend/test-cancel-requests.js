const axios = require('axios');

async function testCancelRequestsEndpoint() {
  try {
    console.log('Testing /api/cancel-requests endpoint...');
    
    // Test if the endpoint exists
    const response = await axios.get('http://localhost:5001/api/cancel-requests', {
      headers: {
        'Authorization': 'Bearer test-token'
      }
    });
    
    console.log('✅ Endpoint is accessible:', response.status);
  } catch (error) {
    if (error.response) {
      console.log('❌ Endpoint error:', error.response.status, error.response.statusText);
      console.log('Response data:', error.response.data);
    } else if (error.code === 'ECONNREFUSED') {
      console.log('❌ Server not running on port 5001');
    } else {
      console.log('❌ Network error:', error.message);
    }
  }
}

testCancelRequestsEndpoint();
