const axios = require('axios');

async function testAPI() {
  try {
    console.log('Testing API endpoints...');
    
    // Test basic API
    const basicResponse = await axios.get('http://localhost:5001/api/test');
    console.log('✅ Basic API working:', basicResponse.data);
    
    // Test cancel requests endpoint
    const cancelResponse = await axios.get('http://localhost:5001/api/cancel-requests/test');
    console.log('✅ Cancel requests endpoint working:', cancelResponse.data);
    
  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      console.log('❌ Server not running on port 5001');
    } else if (error.response) {
      console.log('❌ API Error:', error.response.status, error.response.data);
    } else {
      console.log('❌ Error:', error.message);
    }
  }
}

testAPI();
