// Test script to verify server is working
const http = require('http');

const testEndpoint = (url, description) => {
  return new Promise((resolve, reject) => {
    const request = http.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        console.log(`✅ ${description}`);
        console.log(`Status: ${res.statusCode}`);
        console.log(`Response:`, JSON.parse(data));
        console.log('---');
        resolve(data);
      });
    });
    
    request.on('error', (err) => {
      console.log(`❌ ${description} - Error: ${err.message}`);
      reject(err);
    });
    
    request.setTimeout(5000, () => {
      console.log(`⏱️  ${description} - Timeout`);
      request.destroy();
      reject(new Error('Timeout'));
    });
  });
};

async function testServer() {
  console.log('🧪 Testing Express Server...\n');
  
  try {
    await testEndpoint('http://localhost:5000', 'Main endpoint');
    await testEndpoint('http://localhost:5000/api/health', 'Health check');
    await testEndpoint('http://localhost:5000/api/test', 'Test API');
    console.log('🎉 All tests passed!');
  } catch (error) {
    console.log('🚨 Server test failed:', error.message);
  }
}

testServer();