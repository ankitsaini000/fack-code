// Test if ContactInfo files can be imported
const path = require('path');

console.log('🧪 Testing ContactInfo imports...\n');

try {
  // Test if we can require the compiled files
  console.log('1. Testing ContactInfo model...');
  const ContactInfo = require('./backend/dist/models/ContactInfo.js');
  console.log('✅ ContactInfo model imported successfully');
} catch (error) {
  console.log('❌ ContactInfo model import failed:', error.message);
}

try {
  console.log('2. Testing ContactInfo controller...');
  const controller = require('./backend/dist/controllers/contactInfoController.js');
  console.log('✅ ContactInfo controller imported successfully');
} catch (error) {
  console.log('❌ ContactInfo controller import failed:', error.message);
}

try {
  console.log('3. Testing ContactInfo routes...');
  const routes = require('./backend/dist/routes/contactInfoRoutes.js');
  console.log('✅ ContactInfo routes imported successfully');
} catch (error) {
  console.log('❌ ContactInfo routes import failed:', error.message);
}

console.log('\n🔧 If imports failed, the files need to be compiled first.');
console.log('Run: cd backend && npm run build');
