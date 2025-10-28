const http = require('http');

console.log('🧪 Testing Task API');
console.log('===================\n');

const makeRequest = (method, path, data = null) => {
  return new Promise((resolve) => {
    const options = {
      hostname: 'localhost',
      port: 5001,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let responseData = '';
      
      res.on('data', (chunk) => {
        responseData += chunk;
      });
      
      res.on('end', () => {
        try {
          const jsonData = JSON.parse(responseData);
          resolve({
            status: res.statusCode,
            data: jsonData
          });
        } catch (e) {
          resolve({
            status: res.statusCode,
            data: responseData
          });
        }
      });
    });

    req.on('error', (error) => {
      resolve({
        status: 'ERROR',
        data: { error: error.message }
      });
    });

    req.setTimeout(5000, () => {
      req.destroy();
      resolve({
        status: 'TIMEOUT',
        data: { error: 'Request timeout' }
      });
    });

    if (data) {
      req.write(JSON.stringify(data));
    }
    
    req.end();
  });
};

const runTests = async () => {
  console.log('📋 Test Cases for Task API\n');

  // Test 1: Valid task creation
  console.log('🧪 Test 1: Valid Task Creation');
  console.log('POST /api/tasks');
  const validTask = {
    title: 'Complete project documentation',
    description: 'Write comprehensive documentation for the project',
    priority: 'high',
    status: 'pending',
    tags: ['documentation', 'urgent']
  };
  
  const result1 = await makeRequest('POST', '/api/tasks', validTask);
  console.log(`📊 Status: ${result1.status}`);
  console.log(`📋 Response:`, JSON.stringify(result1.data, null, 2));
  console.log('\n' + '='.repeat(60) + '\n');

  // Test 2: Invalid task (missing title)
  console.log('🧪 Test 2: Invalid Task - Missing Title');
  console.log('POST /api/tasks');
  const invalidTask1 = {
    description: 'Task without title'
  };
  
  const result2 = await makeRequest('POST', '/api/tasks', invalidTask1);
  console.log(`📊 Status: ${result2.status} (Expected: 400)`);
  console.log(`📋 Response:`, JSON.stringify(result2.data, null, 2));
  console.log('\n' + '='.repeat(60) + '\n');

  // Test 3: Invalid task (empty title)
  console.log('🧪 Test 3: Invalid Task - Empty Title');
  console.log('POST /api/tasks');
  const invalidTask2 = {
    title: '   ',
    description: 'Task with empty title'
  };
  
  const result3 = await makeRequest('POST', '/api/tasks', invalidTask2);
  console.log(`📊 Status: ${result3.status} (Expected: 400)`);
  console.log(`📋 Response:`, JSON.stringify(result3.data, null, 2));
  console.log('\n' + '='.repeat(60) + '\n');

  // Test 4: Invalid task (title too long)
  console.log('🧪 Test 4: Invalid Task - Title Too Long');
  console.log('POST /api/tasks');
  const invalidTask3 = {
    title: 'a'.repeat(250), // Exceeds 200 character limit
    description: 'Task with very long title'
  };
  
  const result4 = await makeRequest('POST', '/api/tasks', invalidTask3);
  console.log(`📊 Status: ${result4.status} (Expected: 400)`);
  console.log(`📋 Response:`, JSON.stringify(result4.data, null, 2));
  console.log('\n' + '='.repeat(60) + '\n');

  // Test 5: Valid minimal task
  console.log('🧪 Test 5: Valid Minimal Task');
  console.log('POST /api/tasks');
  const minimalTask = {
    title: 'Simple task'
  };
  
  const result5 = await makeRequest('POST', '/api/tasks', minimalTask);
  console.log(`📊 Status: ${result5.status} (Expected: 201)`);
  console.log(`📋 Response:`, JSON.stringify(result5.data, null, 2));
  console.log('\n' + '='.repeat(60) + '\n');

  // Test 6: Get all tasks
  console.log('🧪 Test 6: Get All Tasks');
  console.log('GET /api/tasks');
  
  const result6 = await makeRequest('GET', '/api/tasks');
  console.log(`📊 Status: ${result6.status}`);
  console.log(`📋 Response:`, JSON.stringify(result6.data, null, 2));
  console.log('\n' + '='.repeat(60) + '\n');

  console.log('✅ Task API Testing Complete!');
  console.log('\n📋 Expected Results:');
  console.log('- Test 1: 201 Created with task data');
  console.log('- Test 2: 400 Bad Request (missing title)');
  console.log('- Test 3: 400 Bad Request (empty title)');
  console.log('- Test 4: 400 Bad Request (title too long)');
  console.log('- Test 5: 201 Created with minimal task');
  console.log('- Test 6: 200 OK with tasks list');
};

runTests();