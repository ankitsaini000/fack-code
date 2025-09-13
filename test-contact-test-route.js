// Test the contact-info test route
const http = require('http');

const req = http.request({
  hostname: 'localhost',
  port: 5001,
  path: '/api/contact-info/test',
  method: 'GET'
}, (res) => {
  console.log('Status:', res.statusCode);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('Response:', data);
    if (res.statusCode === 200) {
      console.log('✅ ContactInfo routes are working!');
    } else {
      console.log('❌ ContactInfo routes are not working');
    }
  });
});

req.on('error', (err) => {
  console.log('Error:', err.message);
});

req.end();
