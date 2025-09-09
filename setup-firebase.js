#!/usr/bin/env node

/**
 * Firebase OTP Setup Script
 * This script helps you set up Firebase Phone Authentication for your project
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

async function setupFirebase() {
  console.log('🚀 Firebase OTP Authentication Setup\n');
  console.log('This script will help you configure Firebase for Phone Authentication.\n');

  // Step 1: Firebase Project Configuration
  console.log('📋 Step 1: Firebase Project Configuration');
  console.log('1. Go to https://console.firebase.google.com/');
  console.log('2. Create a new project or select existing project');
  console.log('3. Enable Phone Authentication:');
  console.log('   - Go to Authentication > Sign-in method');
  console.log('   - Enable Phone provider');
  console.log('   - Add test phone numbers if needed\n');

  const projectId = await question('Enter your Firebase Project ID: ');
  const apiKey = await question('Enter your Firebase API Key: ');
  const authDomain = await question('Enter your Firebase Auth Domain: ');
  const storageBucket = await question('Enter your Firebase Storage Bucket: ');
  const messagingSenderId = await question('Enter your Firebase Messaging Sender ID: ');
  const appId = await question('Enter your Firebase App ID: ');

  // Step 2: Create frontend environment file
  console.log('\n📝 Step 2: Creating frontend environment file...');
  
  const frontendEnvContent = `# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=${apiKey}
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=${authDomain}
NEXT_PUBLIC_FIREBASE_PROJECT_ID=${projectId}
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=${storageBucket}
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=${messagingSenderId}
NEXT_PUBLIC_FIREBASE_APP_ID=${appId}

# reCAPTCHA Enterprise (Optional but recommended)
# NEXT_PUBLIC_RECAPTCHA_ENTERPRISE_SITE_KEY=your_recaptcha_site_key

# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5001/api
`;

  const frontendEnvPath = path.join(__dirname, 'frontend', '.env.local');
  
  try {
    fs.writeFileSync(frontendEnvPath, frontendEnvContent);
    console.log('✅ Frontend environment file created: frontend/.env.local');
  } catch (error) {
    console.error('❌ Error creating frontend environment file:', error.message);
  }

  // Step 3: Backend service account setup
  console.log('\n🔑 Step 3: Backend Service Account Setup');
  console.log('1. Go to Firebase Console > Project Settings > Service Accounts');
  console.log('2. Click "Generate new private key"');
  console.log('3. Download the JSON file');
  console.log('4. Copy the entire JSON content\n');

  const serviceAccountKey = await question('Paste your Firebase Service Account JSON (or press Enter to skip): ');

  if (serviceAccountKey.trim()) {
    const backendEnvContent = `# Firebase Admin Configuration
FIREBASE_PROJECT_ID=${projectId}
FIREBASE_SERVICE_ACCOUNT_KEY='${serviceAccountKey}'

# API Configuration
API_BASE_URL=http://localhost:5001/api
PORT=5001
`;

    const backendEnvPath = path.join(__dirname, 'backend', '.env');
    
    try {
      fs.writeFileSync(backendEnvPath, backendEnvContent);
      console.log('✅ Backend environment file created: backend/.env');
    } catch (error) {
      console.error('❌ Error creating backend environment file:', error.message);
    }
  }

  // Step 4: Domain configuration
  console.log('\n🌐 Step 4: Domain Configuration');
  console.log('1. Go to Firebase Console > Authentication > Settings > Authorized domains');
  console.log('2. Add the following domains:');
  console.log('   - localhost');
  console.log('   - 127.0.0.1');
  console.log('   - Your production domain (if any)\n');

  // Step 5: Testing instructions
  console.log('🧪 Step 5: Testing Instructions');
  console.log('1. Start your development servers:');
  console.log('   - Frontend: npm run dev (in frontend directory)');
  console.log('   - Backend: npm run dev (in backend directory)');
  console.log('2. Navigate to: http://localhost:3000/test-firebase-otp');
  console.log('3. Test with a phone number (e.g., +16505551234)');
  console.log('4. Check browser console for OTP code');
  console.log('5. Enter the OTP to complete verification\n');

  // Step 6: Production considerations
  console.log('🚀 Step 6: Production Considerations');
  console.log('1. Update authorized domains in Firebase Console');
  console.log('2. Set up proper environment variables on your hosting platform');
  console.log('3. Configure reCAPTCHA Enterprise for better security');
  console.log('4. Monitor Firebase usage and costs');
  console.log('5. Set up proper error monitoring\n');

  console.log('✅ Firebase OTP setup complete!');
  console.log('\n📚 For more information, see: FIREBASE_OTP_SETUP_GUIDE.md');
  console.log('🔧 For troubleshooting, check the browser console and Firebase Console logs');

  rl.close();
}

// Handle script execution
if (require.main === module) {
  setupFirebase().catch(console.error);
}

module.exports = { setupFirebase };
