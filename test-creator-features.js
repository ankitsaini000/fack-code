// Test script to verify creator profile features are being fetched correctly
const API_BASE_URL = 'http://localhost:5000'; // Adjust this to your backend URL

async function testCreatorFeatures() {
  try {
    console.log('Testing creator profile features fetch...');
    
    // Test with a known creator username
    const testUsername = 'testcreator'; // Replace with an actual creator username
    
    const response = await fetch(`${API_BASE_URL}/api/creators/${testUsername}`);
    
    if (!response.ok) {
      console.error('API request failed:', response.status, response.statusText);
      return;
    }
    
    const data = await response.json();
    console.log('API Response:', JSON.stringify(data, null, 2));
    
    if (data.success && data.data) {
      const creatorProfile = data.data;
      console.log('\n=== CREATOR PROFILE DATA ===');
      console.log('Username:', creatorProfile.personalInfo?.username);
      console.log('Name:', creatorProfile.personalInfo?.firstName, creatorProfile.personalInfo?.lastName);
      
      if (creatorProfile.pricing) {
        console.log('\n=== PRICING DATA ===');
        console.log('Currency:', creatorProfile.pricing.currency);
        
        if (creatorProfile.pricing.basic) {
          console.log('\n--- BASIC PACKAGE ---');
          console.log('Title:', creatorProfile.pricing.basic.title);
          console.log('Price:', creatorProfile.pricing.basic.price);
          console.log('Features:', creatorProfile.pricing.basic.features);
        }
        
        if (creatorProfile.pricing.standard) {
          console.log('\n--- STANDARD PACKAGE ---');
          console.log('Title:', creatorProfile.pricing.standard.title);
          console.log('Price:', creatorProfile.pricing.standard.price);
          console.log('Features:', creatorProfile.pricing.standard.features);
        }
        
        if (creatorProfile.pricing.premium) {
          console.log('\n--- PREMIUM PACKAGE ---');
          console.log('Title:', creatorProfile.pricing.premium.title);
          console.log('Price:', creatorProfile.pricing.premium.price);
          console.log('Features:', creatorProfile.pricing.premium.features);
        }
      } else {
        console.log('\n❌ No pricing data found in creator profile');
      }
    } else {
      console.log('❌ API response indicates failure:', data);
    }
    
  } catch (error) {
    console.error('Error testing creator features:', error);
  }
}

// Run the test
testCreatorFeatures();

