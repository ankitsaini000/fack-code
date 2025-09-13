// Script to restart backend and check logs
const { spawn } = require('child_process');
const path = require('path');

console.log('🔄 Restarting backend server...\n');

// Kill any existing node processes
const killProcess = spawn('taskkill', ['/F', '/IM', 'node.exe'], { shell: true });

killProcess.on('close', (code) => {
  console.log('✅ Killed existing Node.js processes');
  
  // Wait a moment then start the server
  setTimeout(() => {
    console.log('🚀 Starting backend server...\n');
    
    const backendPath = path.join(__dirname, 'backend');
    const server = spawn('npm', ['run', 'dev'], {
      cwd: backendPath,
      shell: true,
      stdio: 'inherit'
    });
    
    server.on('error', (error) => {
      console.error('❌ Error starting server:', error);
    });
    
    server.on('close', (code) => {
      console.log(`Server process exited with code ${code}`);
    });
    
    // Test the server after a delay
    setTimeout(() => {
      console.log('\n🧪 Testing server...');
      testServer();
    }, 5000);
    
  }, 2000);
});

function testServer() {
  const http = require('http');
  
  // Test basic endpoint
  const testReq = http.request({
    hostname: 'localhost',
    port: 5001,
    path: '/api/test',
    method: 'GET'
  }, (res) => {
    console.log('✅ Basic server test:', res.statusCode);
    
    // Test ContactInfo endpoint
    const contactReq = http.request({
      hostname: 'localhost',
      port: 5001,
      path: '/api/contact-info/test',
      method: 'GET'
    }, (contactRes) => {
      console.log('✅ ContactInfo test:', contactRes.statusCode);
      if (contactRes.statusCode === 200) {
        console.log('🎉 ContactInfo routes are working!');
      } else {
        console.log('❌ ContactInfo routes not working');
      }
    });
    
    contactReq.on('error', (err) => {
      console.log('❌ ContactInfo test failed:', err.message);
    });
    
    contactReq.end();
  });
  
  testReq.on('error', (err) => {
    console.log('❌ Server test failed:', err.message);
  });
  
  testReq.end();
}
