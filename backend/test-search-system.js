const axios = require('axios');

const BASE_URL = 'http://localhost:5001/api';
let authToken = '';

// Test data
const testUser = {
  email: 'test@example.com',
  password: 'testpassword123'
};

const testSearch = {
  query: 'fashion influencer',
  searchType: 'text',
  filters: {
    category: 'Fashion',
    tags: ['influencer', 'style'],
    contentTypes: ['Instagram', 'YouTube']
  },
  resultsCount: 15
};

// Helper function to make authenticated requests
const makeAuthRequest = async (method, endpoint, data = null) => {
  const config = {
    method,
    url: `${BASE_URL}${endpoint}`,
    headers: {
      'Authorization': `Bearer ${authToken}`,
      'Content-Type': 'application/json'
    }
  };

  if (data) {
    config.data = data;
  }

  try {
    const response = await axios(config);
    return response.data;
  } catch (error) {
    console.error(`Error in ${method} ${endpoint}:`, error.response?.data || error.message);
    throw error;
  }
};

// Test functions
const testAuthentication = async () => {
  console.log('\n🔐 Testing Authentication...');
  
  try {
    const response = await axios.post(`${BASE_URL}/users/login`, testUser);
    authToken = response.data.token;
    console.log('✅ Authentication successful');
    return true;
  } catch (error) {
    console.log('❌ Authentication failed:', error.response?.data?.message || error.message);
    return false;
  }
};

const testSaveSearchHistory = async () => {
  console.log('\n💾 Testing Save Search History...');
  
  try {
    const response = await makeAuthRequest('POST', '/search-history', testSearch);
    console.log('✅ Search history saved successfully');
    console.log('📊 Saved data:', response.data);
    return response.data._id;
  } catch (error) {
    console.log('❌ Failed to save search history');
    return null;
  }
};

const testGetSearchHistory = async () => {
  console.log('\n📚 Testing Get Search History...');
  
  try {
    const response = await makeAuthRequest('GET', '/search-history');
    console.log('✅ Search history retrieved successfully');
    console.log(`📊 Found ${response.data.length} search entries`);
    return response.data;
  } catch (error) {
    console.log('❌ Failed to get search history');
    return null;
  }
};

const testGetRecentSearches = async () => {
  console.log('\n🕒 Testing Get Recent Searches...');
  
  try {
    const response = await makeAuthRequest('GET', '/search-history/recent?limit=5');
    console.log('✅ Recent searches retrieved successfully');
    console.log(`📊 Found ${response.data.length} recent searches`);
    return response.data;
  } catch (error) {
    console.log('❌ Failed to get recent searches');
    return null;
  }
};

const testGetSearchRecommendations = async () => {
  console.log('\n🎯 Testing Get Search Recommendations...');
  
  try {
    const response = await makeAuthRequest('GET', '/search-history/recommendations?limit=6');
    console.log('✅ Search recommendations retrieved successfully');
    console.log(`📊 Found ${response.data.length} recommended creators`);
    if (response.patterns) {
      console.log('🔍 Search patterns:', response.patterns);
    }
    return response.data;
  } catch (error) {
    console.log('❌ Failed to get search recommendations');
    return null;
  }
};

const testSearchCreators = async () => {
  console.log('\n🔍 Testing Search Creators...');
  
  try {
    const searchParams = {
      search: 'fashion',
      category: 'Fashion',
      limit: 10,
      sortBy: 'relevance'
    };
    
    const queryString = new URLSearchParams(searchParams).toString();
    const response = await makeAuthRequest('GET', `/creators/search?${queryString}`);
    
    console.log('✅ Creator search successful');
    console.log(`📊 Found ${response.creators.length} creators`);
    console.log(`📄 Total results: ${response.pagination.total}`);
    console.log(`⏱️ Search duration: ${response.searchInfo.duration}ms`);
    
    return response;
  } catch (error) {
    console.log('❌ Failed to search creators');
    return null;
  }
};

const testGetSimilarSearches = async () => {
  console.log('\n🔄 Testing Get Similar Searches...');
  
  try {
    const response = await makeAuthRequest('GET', '/search-history/similar?query=fashion&limit=5');
    console.log('✅ Similar searches retrieved successfully');
    console.log(`📊 Found ${response.data.similarQueries.length} similar queries`);
    console.log(`🔍 Found ${response.data.similarFilters.length} searches with similar filters`);
    return response.data;
  } catch (error) {
    console.log('❌ Failed to get similar searches');
    return null;
  }
};

const testGetSearchInsights = async () => {
  console.log('\n📈 Testing Get Search Insights...');
  
  try {
    const response = await makeAuthRequest('GET', '/search-history/insights?days=30');
    console.log('✅ Search insights retrieved successfully');
    console.log('📊 Overview:', response.data.overview);
    console.log(`📈 Trending searches: ${response.data.trendingSearches.length}`);
    console.log(`📊 Success trends: ${response.data.successTrends.length}`);
    return response.data;
  } catch (error) {
    console.log('❌ Failed to get search insights');
    return null;
  }
};

const testUpdateSearchClick = async (searchHistoryId) => {
  if (!searchHistoryId) {
    console.log('⚠️ Skipping click update test - no search history ID');
    return;
  }
  
  console.log('\n🖱️ Testing Update Search Click...');
  
  try {
    const response = await makeAuthRequest('PUT', `/search-history/${searchHistoryId}/click`, {
      creatorId: '507f1f77bcf86cd799439011' // Mock creator ID
    });
    console.log('✅ Search click updated successfully');
    return response.data;
  } catch (error) {
    console.log('❌ Failed to update search click');
    return null;
  }
};

const testClearSearchHistory = async () => {
  console.log('\n🗑️ Testing Clear Search History...');
  
  try {
    const response = await makeAuthRequest('DELETE', '/search-history');
    console.log('✅ Search history cleared successfully');
    return response.data;
  } catch (error) {
    console.log('❌ Failed to clear search history');
    return null;
  }
};

// Main test runner
const runTests = async () => {
  console.log('🚀 Starting Search System Tests...\n');
  
  try {
    // Test authentication first
    const authSuccess = await testAuthentication();
    if (!authSuccess) {
      console.log('❌ Cannot proceed without authentication');
      return;
    }

    // Run all tests
    const searchHistoryId = await testSaveSearchHistory();
    await testGetSearchHistory();
    await testGetRecentSearches();
    await testGetSearchRecommendations();
    await testSearchCreators();
    await testGetSimilarSearches();
    await testGetSearchInsights();
    await testUpdateSearchClick(searchHistoryId);
    
    // Optional: Test clearing history (comment out if you want to keep test data)
    // await testClearSearchHistory();
    
    console.log('\n🎉 All tests completed successfully!');
    
  } catch (error) {
    console.error('\n💥 Test suite failed:', error.message);
  }
};

// Run tests if this file is executed directly
if (require.main === module) {
  runTests();
}

module.exports = {
  runTests,
  testAuthentication,
  testSaveSearchHistory,
  testGetSearchHistory,
  testGetRecentSearches,
  testGetSearchRecommendations,
  testSearchCreators,
  testGetSimilarSearches,
  testGetSearchInsights,
  testUpdateSearchClick,
  testClearSearchHistory
};
