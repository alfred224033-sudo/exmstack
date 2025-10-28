// Manual test examples for Task API
console.log('📋 Task API Manual Test Examples');
console.log('==================================\n');

console.log('🧪 Test the Task API with these curl commands:');
console.log('(Run these in a separate terminal while server is running)\n');

console.log('1️⃣ Create a valid task:');
console.log(`curl -X POST http://localhost:5001/api/tasks \\
  -H "Content-Type: application/json" \\
  -d '{
    "title": "Complete project documentation",
    "description": "Write comprehensive documentation for the project",
    "priority": "high",
    "status": "pending",
    "tags": ["documentation", "urgent"]
  }'`);
console.log('\n✅ Expected: 201 Created with task data\n');

console.log('2️⃣ Test missing title (should fail):');
console.log(`curl -X POST http://localhost:5001/api/tasks \\
  -H "Content-Type: application/json" \\
  -d '{
    "description": "Task without title"
  }'`);
console.log('\n❌ Expected: 400 Bad Request with validation error\n');

console.log('3️⃣ Test empty title (should fail):');
console.log(`curl -X POST http://localhost:5001/api/tasks \\
  -H "Content-Type: application/json" \\
  -d '{
    "title": "   ",
    "description": "Task with empty title"
  }'`);
console.log('\n❌ Expected: 400 Bad Request with validation error\n');

console.log('4️⃣ Create minimal valid task:');
console.log(`curl -X POST http://localhost:5001/api/tasks \\
  -H "Content-Type: application/json" \\
  -d '{
    "title": "Simple task"
  }'`);
console.log('\n✅ Expected: 201 Created with minimal task data\n');

console.log('5️⃣ Get all tasks:');
console.log(`curl -X GET http://localhost:5001/api/tasks`);
console.log('\n✅ Expected: 200 OK with tasks array\n');

console.log('6️⃣ Get tasks with filters:');
console.log(`curl -X GET "http://localhost:5001/api/tasks?status=pending&priority=high"`);
console.log('\n✅ Expected: 200 OK with filtered tasks\n');

console.log('📊 Alternative using PowerShell:');
console.log('================================\n');

console.log('For Windows PowerShell, use Invoke-RestMethod:');
console.log(`
$body = @{
    title = "PowerShell Task"
    description = "Created from PowerShell"
    priority = "medium"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5001/api/tasks" -Method Post -Body $body -ContentType "application/json"
`);

console.log('🎯 Server Status:');
console.log('- Backend running on: http://localhost:5001');
console.log('- Task API endpoint: /api/tasks');
console.log('- Full documentation: TASK-API-DOCS.md');
console.log('- Test validation: Try different inputs to see error handling');

console.log('\n✅ Task API Implementation Complete!');