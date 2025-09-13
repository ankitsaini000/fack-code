// Test contact-info endpoint specifically
const http = require('http');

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

console.log('🧪 Testing contact-info endpoint...\n');

const req = http.request(options, (res) => {
  console.log(`Status: ${res.statusCode}`);
  console.log(`Status Message: ${res.statusMessage}`);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('Response:', data);
    if (res.statusCode === 201 || res.statusCode === 200) {
      console.log('✅ Contact-info endpoint is working!');
    } else if (res.statusCode === 404) {
      console.log('❌ Contact-info endpoint not found - route not registered');
    } else {
      console.log('❌ Contact-info endpoint returned error');
    }
  });
});

req.on('error', (error) => {
  console.error('❌ Error:', error.message);
});

req.setTimeout(5000, () => {
  console.log('❌ Request timeout');
  req.destroy();
});

req.write(postData);
req.end();
