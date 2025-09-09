const fetch = require('node-fetch');

// Test the sync API endpoints
async function testSyncAPI() {
  const baseURL = 'https://rwew.onrender.com'; // Use the deployed URL from frontend logs
  
  // You'll need to get an auth token first - this is just a test structure
  const authToken = 'YOUR_AUTH_TOKEN_HERE'; // Replace with actual token
  
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${authToken}`
  };
  
  try {
    console.log('🔍 Testing sync status endpoint...');
    
    // Test sync status
    const statusResponse = await fetch(`${baseURL}/api/sync/status`, {
      method: 'GET',
      headers
    });
    
    if (statusResponse.ok) {
      const statusData = await statusResponse.json();
      console.log('✅ Sync Status:', statusData);
    } else {
      console.log('❌ Status check failed:', statusResponse.status, statusResponse.statusText);
    }
    
    console.log('\n🔄 Testing sync all creators endpoint...');
    
    // Test sync all creators
    const syncResponse = await fetch(`${baseURL}/api/sync/creators`, {
      method: 'POST',
      headers
    });
    
    if (syncResponse.ok) {
      const syncData = await syncResponse.json();
      console.log('✅ Sync Result:', syncData);
    } else {
      console.log('❌ Sync failed:', syncResponse.status, syncResponse.statusText);
      const errorText = await syncResponse.text();
      console.log('Error details:', errorText);
    }
    
  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}

// Note: You need to replace 'YOUR_AUTH_TOKEN_HERE' with an actual auth token
// You can get this from the browser developer tools when logged in
console.log('📝 Instructions:');
console.log('1. Log into the frontend app');
console.log('2. Open browser developer tools > Network tab');
console.log('3. Make any API request and copy the Authorization header token');
console.log('4. Replace YOUR_AUTH_TOKEN_HERE in this script with the actual token');
console.log('5. Run: node test-sync-api.js');

// Uncomment the line below once you have a valid auth token
// testSyncAPI();
