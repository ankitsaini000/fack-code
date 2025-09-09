#!/usr/bin/env node

/**
 * Environment Setup Script
 * This script helps you set up environment variables for different environments
 */

const fs = require('fs');
const path = require('path');

const environments = {
  development: {
    NEXT_PUBLIC_API_URL: 'http://localhost:5001/api',
    NEXT_PUBLIC_FRONTEND_URL: 'http://localhost:3000',
    NODE_ENV: 'development'
  },
  production: {
    NEXT_PUBLIC_API_URL: 'https://rwew.onrender.com/api',
    NEXT_PUBLIC_FRONTEND_URL: 'https://row-eight-weld.vercel.app',
    NODE_ENV: 'production'
  }
};

function createEnvFile(env) {
  const envConfig = environments[env];
  if (!envConfig) {
    console.error(`❌ Unknown environment: ${env}`);
    console.log('Available environments: development, production');
    process.exit(1);
  }

  const envContent = Object.entries(envConfig)
    .map(([key, value]) => `${key}=${value}`)
    .join('\n') + '\n\n# Add your Firebase and Razorpay credentials here\n';

  const envPath = path.join(__dirname, '.env.local');
  
  try {
    fs.writeFileSync(envPath, envContent);
    console.log(`✅ Created .env.local for ${env} environment`);
    console.log(`📁 File location: ${envPath}`);
    console.log('\n📋 Environment variables set:');
    Object.entries(envConfig).forEach(([key, value]) => {
      console.log(`   ${key}=${value}`);
    });
    console.log('\n🔧 Next steps:');
    console.log('   1. Add your Firebase credentials to .env.local');
    console.log('   2. Add your Razorpay credentials to .env.local');
    console.log('   3. Restart your development server');
  } catch (error) {
    console.error(`❌ Error creating .env.local: ${error.message}`);
    process.exit(1);
  }
}

// Get environment from command line argument
const env = process.argv[2] || 'development';

console.log('🚀 Setting up environment configuration...\n');
createEnvFile(env);
