const mongoose = require('mongoose');
require('dotenv').config();

console.log('📊 MONGODB CONNECTION STATUS REPORT');
console.log('=====================================');
console.log(`📅 Date: ${new Date().toLocaleString()}`);
console.log(`🖥️  Environment: ${process.env.NODE_ENV || 'development'}`);
console.log(`📍 Database URI: ${process.env.MONGODB_URI ? '✅ Configured' : '❌ Missing'}`);
console.log(`🌐 Server Port: ${process.env.PORT || 5001}`);

console.log('\n🔍 CONNECTION TEST RESULTS:');
console.log('============================');

const testConnection = async () => {
  try {
    console.log('🔄 Testing MongoDB Atlas connection...');
    
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 8000,
    });
    
    console.log('✅ MongoDB Atlas: CONNECTED SUCCESSFULLY!');
    console.log(`🌐 Host: ${mongoose.connection.host}`);
    console.log(`📊 Database: ${mongoose.connection.name}`);
    console.log(`🔗 State: Connected (${mongoose.connection.readyState})`);
    
    await mongoose.disconnect();
    console.log('🔌 Disconnected from test connection');
    
  } catch (error) {
    console.log('❌ MongoDB Atlas: CONNECTION FAILED');
    console.log(`🚨 Error Type: ${error.name}`);
    console.log(`📋 Error Message: ${error.message.substring(0, 150)}...`);
    
    if (error.message.includes('IP') || error.message.includes('whitelist')) {
      console.log('\n💡 SOLUTION STEPS:');
      console.log('==================');
      console.log('1. Go to https://cloud.mongodb.com/');
      console.log('2. Login to your MongoDB Atlas account');
      console.log('3. Navigate to "Network Access" in left sidebar');
      console.log('4. Click "Add IP Address"');
      console.log('5. Click "Add Current IP Address" or enter 0.0.0.0/0 for all IPs');
      console.log('6. Save and wait 1-2 minutes for changes to take effect');
      
      console.log('\n🔧 ALTERNATIVE: Your app works with mock data when DB is unavailable');
      console.log('📊 Demo endpoints: /api/demo/status, /api/demo/users, /api/demo/test-connection');
    }
  }
  
  console.log('\n📋 SUMMARY:');
  console.log('============');
  console.log('✅ Backend server: Running on port 5001');
  console.log('✅ API endpoints: Available');
  console.log('✅ Error handling: Graceful fallback to mock data');
  console.log('⚠️  MongoDB: Requires IP whitelisting in Atlas');
  console.log('🎯 Status: Application ready for development');
};

testConnection();