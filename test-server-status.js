// Test server status
const http = require('http');

const req = http.request({
  hostname: 'localhost',
  port: 5001,
  path: '/api/test',
  method: 'GET'
}, (res) => {
  console.log('Server status:', res.statusCode);
  if (res.statusCode === 200) {
    console.log('✅ Server is running without ContactInfo routes');
  }
});

req.on('error', (err) => {
  console.log('❌ Server error:', err.message);
});

req.end();
