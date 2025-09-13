// Simple script to start the backend server and test the contact-info endpoint
const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting Backend Server...\n');

// Change to backend directory
process.chdir(path.join(__dirname, 'backend'));

// Start the backend server
const backend = spawn('npm', ['start'], {
  stdio: 'inherit',
  shell: true
});

backend.on('error', (error) => {
  console.error('❌ Failed to start backend:', error.message);
  console.log('\n🔧 Try running manually:');
  console.log('cd backend');
  console.log('npm install');
  console.log('npm start');
});

backend.on('close', (code) => {
  console.log(`\nBackend process exited with code ${code}`);
});

// Wait a bit for server to start, then test
setTimeout(async () => {
  console.log('\n🧪 Testing Contact Info Endpoint...\n');
  
  try {
    const response = await fetch('http://localhost:5001/api/contact-info', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Test User',
        mobileNumber: '+1234567890',
        type: 'schedule_call'
      })
    });

    if (response.ok) {
      const data = await response.json();
      console.log('✅ Backend is working! Response:', data);
    } else {
      console.log('❌ Backend responded with error:', response.status);
    }
  } catch (error) {
    console.log('❌ Backend test failed:', error.message);
    console.log('Make sure the server is running on port 5001');
  }
}, 5000);

// Handle process termination
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down backend...');
  backend.kill();
  process.exit(0);
});
