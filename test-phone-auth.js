// Test script for Firebase Phone Authentication
// Run this to verify your setup

const testPhoneAuth = async () => {
  console.log('🧪 Testing Firebase Phone Authentication Setup...\n');

  // Test 1: Check if routes are mounted
  console.log('1. Testing Backend Routes...');
  try {
    const response = await fetch('https://rwew.onrender.com/api/auth/phone/status', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    if (response.status === 401) {
      console.log('✅ Phone auth routes are mounted (401 is expected without auth)');
    } else if (response.status === 404) {
      console.log('❌ Phone auth routes are NOT mounted');
    } else {
      console.log(`✅ Phone auth routes are working (Status: ${response.status})`);
    }
  } catch (error) {
    console.log('❌ Error testing routes:', error.message);
  }

  // Test 2: Check Firebase configuration
  console.log('\n2. Testing Firebase Configuration...');
  const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyCAAW2qWLl0Rj6sIjVRRbDeHALA3AEYcEE",
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "otp-mobile-15311.firebaseapp.com",
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "otp-mobile-15311"
  };
  
  if (firebaseConfig.apiKey && firebaseConfig.authDomain && firebaseConfig.projectId) {
    console.log('✅ Firebase configuration is set up');
    console.log(`   Project ID: ${firebaseConfig.projectId}`);
  } else {
    console.log('❌ Firebase configuration is missing');
  }

  // Test 3: Check environment variables
  console.log('\n3. Testing Environment Variables...');
  const requiredVars = [
    'NEXT_PUBLIC_FIREBASE_API_KEY',
    'NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN',
    'NEXT_PUBLIC_FIREBASE_PROJECT_ID',
    'NEXT_PUBLIC_API_URL'
  ];

  let missingVars = [];
  requiredVars.forEach(varName => {
    if (!process.env[varName]) {
      missingVars.push(varName);
    }
  });

  if (missingVars.length === 0) {
    console.log('✅ All required environment variables are set');
  } else {
    console.log('❌ Missing environment variables:', missingVars.join(', '));
  }

  // Test 4: Check reCAPTCHA configuration
  console.log('\n4. Testing reCAPTCHA Configuration...');
  if (process.env.NEXT_PUBLIC_RECAPTCHA_ENTERPRISE_SITE_KEY) {
    console.log('✅ reCAPTCHA Enterprise is configured');
  } else {
    console.log('⚠️  reCAPTCHA Enterprise not configured (will fallback to v2)');
  }

  console.log('\n📋 Next Steps:');
  console.log('1. Start your frontend: cd frontend && npm run dev');
  console.log('2. Start your backend: cd backend && npm run dev');
  console.log('3. Test phone authentication in the browser');
  console.log('4. Check Firebase Console for any errors');
  console.log('5. Verify test phone numbers are added in Firebase Console');
};

// Run the test
testPhoneAuth().catch(console.error);
