const http = require('http');

console.log('🧪 Complete Task API CRUD Testing');
console.log('===================================\n');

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

const runCompleteTests = async () => {
  console.log('📋 FULL CRUD TEST SUITE\n');

  let createdTaskId = null;

  // ✅ CREATE - Test 1: Valid task creation
  console.log('🆕 CREATE - Test 1: Valid Task Creation');
  console.log('POST /api/tasks');
  const createData = {
    title: 'Complete project documentation',
    description: 'Write comprehensive documentation for the project',
    priority: 'high',
    status: 'pending',
    tags: ['documentation', 'urgent']
  };
  
  const createResult = await makeRequest('POST', '/api/tasks', createData);
  console.log(`📊 Status: ${createResult.status} (Expected: 201)`);
  if (createResult.data && createResult.data.data && createResult.data.data._id) {
    createdTaskId = createResult.data.data._id;
    console.log(`🆔 Created Task ID: ${createdTaskId}`);
  }
  console.log(`📋 Response:`, JSON.stringify(createResult.data, null, 2));
  console.log('\n' + '='.repeat(60) + '\n');

  // ❌ CREATE - Test 2: Invalid task (missing title)
  console.log('🆕 CREATE - Test 2: Invalid Task - Missing Title');
  console.log('POST /api/tasks');
  const invalidCreate = { description: 'Task without title' };
  
  const invalidResult = await makeRequest('POST', '/api/tasks', invalidCreate);
  console.log(`📊 Status: ${invalidResult.status} (Expected: 400)`);
  console.log(`📋 Response:`, JSON.stringify(invalidResult.data, null, 2));
  console.log('\n' + '='.repeat(60) + '\n');

  // 📄 READ - Test 3: Get all tasks (sorted newest first)
  console.log('📄 READ - Test 3: Get All Tasks (Newest First)');
  console.log('GET /api/tasks');
  
  const listResult = await makeRequest('GET', '/api/tasks');
  console.log(`📊 Status: ${listResult.status} (Expected: 200)`);
  console.log(`📋 Response:`, JSON.stringify(listResult.data, null, 2));
  console.log('\n' + '='.repeat(60) + '\n');

  // 📄 READ - Test 4: Get specific task by ID
  if (createdTaskId) {
    console.log('📄 READ - Test 4: Get Task by ID');
    console.log(`GET /api/tasks/${createdTaskId}`);
    
    const getResult = await makeRequest('GET', `/api/tasks/${createdTaskId}`);
    console.log(`📊 Status: ${getResult.status} (Expected: 200)`);
    console.log(`📋 Response:`, JSON.stringify(getResult.data, null, 2));
    console.log('\n' + '='.repeat(60) + '\n');
  }

  // ✏️ UPDATE - Test 5: Update task
  if (createdTaskId) {
    console.log('✏️ UPDATE - Test 5: Update Task');
    console.log(`PUT /api/tasks/${createdTaskId}`);
    const updateData = {
      title: 'Updated: Complete project documentation',
      description: 'Updated description with more details',
      status: 'in-progress',
      priority: 'urgent'
    };
    
    const updateResult = await makeRequest('PUT', `/api/tasks/${createdTaskId}`, updateData);
    console.log(`📊 Status: ${updateResult.status} (Expected: 200)`);
    console.log(`📋 Response:`, JSON.stringify(updateResult.data, null, 2));
    console.log('\n' + '='.repeat(60) + '\n');
  }

  // ❌ UPDATE - Test 6: Invalid status enum
  if (createdTaskId) {
    console.log('✏️ UPDATE - Test 6: Invalid Status Enum');
    console.log(`PUT /api/tasks/${createdTaskId}`);
    const invalidUpdate = {
      status: 'invalid-status'
    };
    
    const invalidUpdateResult = await makeRequest('PUT', `/api/tasks/${createdTaskId}`, invalidUpdate);
    console.log(`📊 Status: ${invalidUpdateResult.status} (Expected: 400)`);
    console.log(`📋 Response:`, JSON.stringify(invalidUpdateResult.data, null, 2));
    console.log('\n' + '='.repeat(60) + '\n');
  }

  // 📄 READ - Test 7: Verify updated task
  if (createdTaskId) {
    console.log('📄 READ - Test 7: Verify Updated Task');
    console.log(`GET /api/tasks/${createdTaskId}`);
    
    const verifyResult = await makeRequest('GET', `/api/tasks/${createdTaskId}`);
    console.log(`📊 Status: ${verifyResult.status} (Expected: 200)`);
    console.log(`📋 Response:`, JSON.stringify(verifyResult.data, null, 2));
    console.log('\n' + '='.repeat(60) + '\n');
  }

  // 🗑️ DELETE - Test 8: Delete task
  if (createdTaskId) {
    console.log('🗑️ DELETE - Test 8: Delete Task');
    console.log(`DELETE /api/tasks/${createdTaskId}`);
    
    const deleteResult = await makeRequest('DELETE', `/api/tasks/${createdTaskId}`);
    console.log(`📊 Status: ${deleteResult.status} (Expected: 200)`);
    console.log(`📋 Response:`, JSON.stringify(deleteResult.data, null, 2));
    console.log('\n' + '='.repeat(60) + '\n');
  }

  // 📄 READ - Test 9: Verify task is deleted (should return 404)
  if (createdTaskId) {
    console.log('📄 READ - Test 9: Verify Task Deleted');
    console.log(`GET /api/tasks/${createdTaskId}`);
    
    const notFoundResult = await makeRequest('GET', `/api/tasks/${createdTaskId}`);
    console.log(`📊 Status: ${notFoundResult.status} (Expected: 404)`);
    console.log(`📋 Response:`, JSON.stringify(notFoundResult.data, null, 2));
    console.log('\n' + '='.repeat(60) + '\n');
  }

  // 🗑️ DELETE - Test 10: Delete non-existent task
  console.log('🗑️ DELETE - Test 10: Delete Non-Existent Task');
  console.log('DELETE /api/tasks/507f1f77bcf86cd799439011');
  
  const deleteNotFoundResult = await makeRequest('DELETE', '/api/tasks/507f1f77bcf86cd799439011');
  console.log(`📊 Status: ${deleteNotFoundResult.status} (Expected: 404)`);
  console.log(`📋 Response:`, JSON.stringify(deleteNotFoundResult.data, null, 2));
  console.log('\n' + '='.repeat(60) + '\n');

  console.log('✅ COMPLETE CRUD TESTING FINISHED!');
  console.log('\n📋 Expected Results Summary:');
  console.log('- Test 1: 201 Created (task creation)');
  console.log('- Test 2: 400 Bad Request (missing title)');
  console.log('- Test 3: 200 OK (list tasks, newest first)');
  console.log('- Test 4: 200 OK (get task by ID)');
  console.log('- Test 5: 200 OK (update task)');
  console.log('- Test 6: 400 Bad Request (invalid status)');
  console.log('- Test 7: 200 OK (verify update)');
  console.log('- Test 8: 200 OK (delete task)');
  console.log('- Test 9: 404 Not Found (deleted task)');
  console.log('- Test 10: 404 Not Found (non-existent task)');
  
  console.log('\n🎯 Full CRUD API Implementation Complete!');
};

runCompleteTests();