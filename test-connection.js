const mongoose = require('mongoose');
require('dotenv').config();

console.log('🧪 MongoDB Connection Test Starting...');
console.log('📍 Environment loaded:', !!process.env.MONGODB_URI);

const testConnection = async () => {
  try {
    console.log('🔄 Attempting connection to MongoDB Atlas...');
    
    const startTime = Date.now();
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 10000, // 10 second timeout
    });
    
    const endTime = Date.now();
    const connectionTime = endTime - startTime;
    
    console.log('✅ MongoDB Connection SUCCESS!');
    console.log(`🌐 Host: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);
    console.log(`⏱️  Connection time: ${connectionTime}ms`);
    console.log(`🔗 State: ${conn.connection.readyState === 1 ? 'Connected' : 'Not Connected'}`);
    
    // Test a simple operation
    const databases = await mongoose.connection.db.admin().listDatabases();
    console.log('📋 Available databases:', databases.databases.map(db => db.name));
    
    process.exit(0);
  } catch (error) {
    console.error('❌ MongoDB Connection FAILED!');
    console.error('🚨 Error type:', error.name);
    console.error('📋 Error message:', error.message);
    
    if (error.message.includes('IP')) {
      console.error('💡 Tip: Check MongoDB Atlas IP whitelist settings');
    }
    
    process.exit(1);
  }
};

testConnection();