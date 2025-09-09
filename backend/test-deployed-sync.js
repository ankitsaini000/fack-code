const fetch = require('node-fetch');

// Test if the deployed backend has the new sync functionality
async function testDeployedSync() {
  const baseURL = 'https://rwew.onrender.com/api';
  
  console.log('🔍 Testing deployed backend sync functionality...');
  console.log('Base URL:', baseURL);
  
  try {
    // Test 1: Check if test endpoints exist
    console.log('\n📋 Test 1: Checking test endpoints...');
    try {
      const statusResponse = await fetch(`${baseURL}/test/search-status`);
      console.log('Status endpoint response:', statusResponse.status);
      
      if (statusResponse.ok) {
        const statusData = await statusResponse.json();
        console.log('✅ Test endpoints are available!');
        console.log('Search collection status:', statusData.data);
        
        // Test sync if endpoints are available
        console.log('\n📋 Test 2: Testing sync functionality...');
        const syncResponse = await fetch(`${baseURL}/test/sync-creators`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' }
        });
        
        if (syncResponse.ok) {
          const syncData = await syncResponse.json();
          console.log('✅ Sync functionality works!');
          console.log('Sync result:', syncData);
        } else {
          console.log('❌ Sync endpoint failed:', syncResponse.status);
        }
        
      } else {
        console.log('❌ Test endpoints not available (404 expected if new code not deployed)');
      }
    } catch (testError) {
      console.log('❌ Test endpoints not reachable:', testError.message);
    }
    
    // Test 2: Check creators API to see if it has searchMethod field
    console.log('\n📋 Test 3: Checking creators API for new functionality...');
    try {
      const creatorsResponse = await fetch(`${baseURL}/creators?limit=1`);
      if (creatorsResponse.ok) {
        const creatorsData = await creatorsResponse.json();
        console.log('Creators API response keys:', Object.keys(creatorsData));
        
        if (creatorsData.searchMethod) {
          console.log('✅ New search functionality detected!');
          console.log('Search method:', creatorsData.searchMethod);
        } else {
          console.log('❌ No searchMethod field - old code still deployed');
        }
        
        console.log('Total creators found:', creatorsData.count || creatorsData.data?.length || 0);
      } else {
        console.log('❌ Creators API failed:', creatorsResponse.status);
      }
    } catch (creatorsError) {
      console.log('❌ Creators API not reachable:', creatorsError.message);
    }
    
    // Test 3: Try to check MongoDB collection directly via a published profile
    console.log('\n📋 Test 4: Checking for published profiles...');
    try {
      const creatorsResponse = await fetch(`${baseURL}/creators?limit=5`);
      if (creatorsResponse.ok) {
        const creatorsData = await creatorsResponse.json();
        const creators = creatorsData.data || [];
        
        if (creators.length > 0) {
          console.log(`Found ${creators.length} published creators`);
          console.log('Sample creator usernames:', creators.map(c => c.username || c.personalInfo?.username || 'no-username'));
          
          // Check if any have the username we saw in the logs
          const sunitaCreator = creators.find(c => 
            (c.username && c.username.includes('sunita')) || 
            (c.personalInfo?.username && c.personalInfo.username.includes('sunita'))
          );
          
          if (sunitaCreator) {
            console.log('✅ Found Sunita\'s creator profile in published creators!');
            console.log('Creator details:', {
              id: sunitaCreator._id,
              username: sunitaCreator.username || sunitaCreator.personalInfo?.username,
              categories: sunitaCreator.professionalInfo?.categories
            });
          }
        } else {
          console.log('❌ No published creators found');
        }
      }
    } catch (profileError) {
      console.log('❌ Could not check published profiles:', profileError.message);
    }
    
  } catch (error) {
    console.error('❌ Overall test failed:', error);
  }
  
  console.log('\n🎯 Conclusion:');
  console.log('- If test endpoints return 404, the new sync code is not deployed yet');
  console.log('- If creators API has no searchMethod field, old code is still running');
  console.log('- The profile publishing works, but sync to search collection needs new code deployment');
}

testDeployedSync();
