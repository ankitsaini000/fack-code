// Test to see what routes are registered
const http = require('http');

function testRoute(path, method = 'GET') {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 5001,
      path: path,
      method: method
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          path: path,
          method: method,
          response: data
        });
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    req.setTimeout(5000, () => {
      req.destroy();
      reject(new Error('Timeout'));
    });

    req.end();
  });
}

async function testRoutes() {
  console.log('🧪 Testing various routes to see what\'s registered...\n');

  const routes = [
    '/api/test',
    '/api/contact-info',
    '/api/users',
    '/api/creators',
    '/api/categories'
  ];

  for (const route of routes) {
    try {
      const result = await testRoute(route);
      console.log(`${route}: ${result.status} - ${result.status === 404 ? 'Not Found' : 'Found'}`);
    } catch (error) {
      console.log(`${route}: Error - ${error.message}`);
    }
  }

  // Test POST to contact-info
  console.log('\n🧪 Testing POST to contact-info...\n');
  try {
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
      console.log(`POST /api/contact-info: ${res.statusCode}`);
      
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        console.log('Response:', data.substring(0, 200));
      });
    });

    req.on('error', (error) => {
      console.log('Error:', error.message);
    });

    req.write(postData);
    req.end();
  } catch (error) {
    console.log('Error:', error.message);
  }
}

testRoutes();
