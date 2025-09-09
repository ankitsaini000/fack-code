// Simple test script to verify stats endpoint works
const express = require('express');
const mongoose = require('mongoose');

// Test the stats endpoint locally
async function testStatsEndpoint() {
  try {
    console.log('🧪 Testing stats endpoint...');
    
    // Test the endpoint
    const response = await fetch('http://localhost:5001/api/stats/platform');
    
    if (response.ok) {
      const data = await response.json();
      console.log('✅ Stats endpoint working!');
      console.log('📊 Response:', JSON.stringify(data, null, 2));
    } else {
      console.log('❌ Stats endpoint failed:', response.status, response.statusText);
    }
  } catch (error) {
    console.log('❌ Error testing stats endpoint:', error.message);
  }
}

// Run the test
testStatsEndpoint();
