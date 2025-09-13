// Simple test to check if backend is running
const http = require('http');

function testBackend() {
  console.log('🧪 Testing if backend is running...\n');

  const options = {
    hostname: 'localhost',
    port: 5001,
    path: '/api/test',
    method: 'GET'
  };

  const req = http.request(options, (res) => {
    console.log(`Status: ${res.statusCode}`);
    console.log(`Headers: ${JSON.stringify(res.headers)}`);
    
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      console.log('Response:', data);
      if (res.statusCode === 200) {
        console.log('✅ Backend is running!');
      } else {
        console.log('⚠️  Backend responded but with error status');
      }
    });
  });

  req.on('error', (error) => {
    console.error('❌ Backend is not running:', error.message);
    console.log('\n🔧 To start the backend:');
    console.log('1. Open a new terminal');
    console.log('2. cd backend');
    console.log('3. npm start or npm run dev');
  });

  req.setTimeout(5000, () => {
    console.log('❌ Request timeout - backend might not be running');
    req.destroy();
  });

  req.end();
}

// Test contact-info endpoint
function testContactInfoEndpoint() {
  console.log('\n🧪 Testing contact-info endpoint...\n');

  const postData = JSON.stringify({
    name: 'Test User',
    mobileNumber: '+1234567890',
    type: 'schedule_call'
  });

  const options = {
    hostname: 'localhost',
    port: 5001,
    path: '/api/contact-info',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(postData)
    }
  };

  const req = http.request(options, (res) => {
    console.log(`Status: ${res.statusCode}`);
    console.log(`Headers: ${JSON.stringify(res.headers)}`);
    
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      console.log('Response:', data);
      if (res.statusCode === 201 || res.statusCode === 200) {
        console.log('✅ Contact-info endpoint is working!');
      } else {
        console.log('❌ Contact-info endpoint returned error');
      }
    });
  });

  req.on('error', (error) => {
    console.error('❌ Error testing contact-info endpoint:', error.message);
  });

  req.setTimeout(5000, () => {
    console.log('❌ Request timeout');
    req.destroy();
  });

  req.write(postData);
  req.end();
}

// Run tests
console.log('🚀 Starting Backend Tests\n');
console.log('=' .repeat(50));

testBackend();

setTimeout(() => {
  testContactInfoEndpoint();
}, 2000);
