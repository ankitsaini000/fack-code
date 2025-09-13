// Quick test to check backend status
const http = require('http');

console.log('Testing backend...');

const req = http.request({
  hostname: 'localhost',
  port: 5001,
  path: '/api/test',
  method: 'GET'
}, (res) => {
  console.log('Backend status:', res.statusCode);
  if (res.statusCode === 200) {
    console.log('✅ Backend is running');
  } else {
    console.log('❌ Backend issue');
  }
});

req.on('error', (err) => {
  console.log('❌ Backend not running:', err.message);
});

req.end();
