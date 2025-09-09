// Browser console script to check creator search sync status
// Copy and paste this into your browser console when logged in

async function checkCreatorSearchSync() {
  console.log('🔍 Checking Creator Search Collection Sync Status...');
  
  try {
    // Check the test status endpoint
    const statusResponse = await fetch('/api/test/search-status');
    
    if (!statusResponse.ok) {
      // Try with full URL if relative path doesn't work
      const fullUrlResponse = await fetch('https://rwew.onrender.com/api/test/search-status');
      if (fullUrlResponse.ok) {
        const statusData = await fullUrlResponse.json();
        console.log('✅ Search Collection Status:', statusData.data);
        
        console.log(`📊 Summary:
        - Published Creators: ${statusData.data.publishedCreators}
        - Search Collection Total: ${statusData.data.searchCollection.total}
        - Search Collection Active: ${statusData.data.searchCollection.active}
        - Sync Coverage: ${statusData.data.syncCoverage}`);
        
        if (statusData.data.sampleSearchData && statusData.data.sampleSearchData.length > 0) {
          console.log('🎯 Sample Search Data:', statusData.data.sampleSearchData);
        } else {
          console.log('❌ No data found in search collection');
        }
        
        return statusData.data;
      } else {
        throw new Error('Could not reach the status endpoint');
      }
    } else {
      const statusData = await statusResponse.json();
      console.log('✅ Search Collection Status (relative URL):', statusData.data);
      return statusData.data;
    }
    
  } catch (error) {
    console.error('❌ Error checking search sync status:', error);
    
    // Try to check directly via creators API
    console.log('🔄 Trying to check via creators API...');
    try {
      const creatorsResponse = await fetch('/api/creators?limit=1');
      if (!creatorsResponse.ok) {
        const fullCreatorsResponse = await fetch('https://rwew.onrender.com/api/creators?limit=1');
        if (fullCreatorsResponse.ok) {
          const creatorsData = await fullCreatorsResponse.json();
          console.log('📋 Creators API Response Sample:', {
            searchMethod: creatorsData.searchMethod || 'not specified',
            totalCreators: creatorsData.count || creatorsData.data?.length || 0
          });
        }
      } else {
        const creatorsData = await creatorsResponse.json();
        console.log('📋 Creators API Response Sample:', {
          searchMethod: creatorsData.searchMethod || 'not specified',
          totalCreators: creatorsData.count || creatorsData.data?.length || 0
        });
      }
    } catch (apiError) {
      console.error('❌ Creators API also failed:', apiError);
    }
  }
}

async function triggerSearchSync() {
  console.log('🔄 Triggering Creator Search Sync...');
  
  try {
    const syncResponse = await fetch('/api/test/sync-creators', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    if (!syncResponse.ok) {
      // Try with full URL
      const fullSyncResponse = await fetch('https://rwew.onrender.com/api/test/sync-creators', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      if (fullSyncResponse.ok) {
        const syncData = await fullSyncResponse.json();
        console.log('✅ Sync Result:', syncData);
        return syncData;
      } else {
        throw new Error('Sync request failed');
      }
    } else {
      const syncData = await syncResponse.json();
      console.log('✅ Sync Result:', syncData);
      return syncData;
    }
    
  } catch (error) {
    console.error('❌ Error triggering sync:', error);
  }
}

// Export functions to global scope for easy access
window.checkCreatorSearchSync = checkCreatorSearchSync;
window.triggerSearchSync = triggerSearchSync;

console.log(`
🎯 Creator Search Sync Checker Loaded!

Available functions:
- checkCreatorSearchSync() - Check current sync status
- triggerSearchSync() - Trigger manual sync

Example usage:
  await checkCreatorSearchSync();
  await triggerSearchSync();
`);

// Auto-run status check
checkCreatorSearchSync();
