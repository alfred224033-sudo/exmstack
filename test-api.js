const http = require('http');

console.log('🧪 Testing API Endpoints...');
console.log('============================\n');

const testEndpoint = (path, description) => {
  return new Promise((resolve) => {
    const options = {
      hostname: 'localhost',
      port: 5001,
      path: path,
      method: 'GET'
    };

    const req = http.request(options, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        console.log(`📍 ${description}`);
        console.log(`🔗 GET http://localhost:5001${path}`);
        console.log(`📊 Status: ${res.statusCode}`);
        
        try {
          const jsonData = JSON.parse(data);
          console.log(`📋 Response:`, JSON.stringify(jsonData, null, 2));
        } catch (e) {
          console.log(`📋 Response:`, data);
        }
        
        console.log('\n' + '='.repeat(50) + '\n');
        resolve();
      });
    });

    req.on('error', (error) => {
      console.log(`❌ ${description} - Error: ${error.message}\n`);
      resolve();
    });

    req.setTimeout(5000, () => {
      console.log(`⏰ ${description} - Timeout\n`);
      req.destroy();
      resolve();
    });

    req.end();
  });
};

const runTests = async () => {
  const tests = [
    ['/api/demo/status', 'Database Connection Status'],
    ['/api/demo/test-connection', 'MongoDB Connection Test'],
    ['/api/demo/users', 'Users with Mock Fallback'],
    ['/api/health', 'Health Check'],
  ];

  for (const [path, description] of tests) {
    await testEndpoint(path, description);
    // Small delay between requests
    await new Promise(resolve => setTimeout(resolve, 500));
  }

  console.log('✅ API Testing Complete!');
  process.exit(0);
};

runTests();