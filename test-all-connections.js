const mongoose = require('mongoose');
require('dotenv').config();

console.log('🧪 MongoDB Connection Troubleshooter');
console.log('=====================================');

const testConnections = async () => {
  const connections = [
    {
      name: 'MongoDB Atlas (Current)',
      uri: process.env.MONGODB_URI,
      description: 'Your current Atlas connection'
    },
    {
      name: 'Local MongoDB',
      uri: 'mongodb://localhost:27017/alfredleslie_db',
      description: 'Local MongoDB instance (if installed)'
    }
  ];

  for (const conn of connections) {
    console.log(`\n🔍 Testing: ${conn.name}`);
    console.log(`📋 Description: ${conn.description}`);
    
    if (!conn.uri) {
      console.log('❌ No URI configured');
      continue;
    }

    try {
      console.log('🔄 Attempting connection...');
      const startTime = Date.now();
      
      const mongooseConn = await mongoose.connect(conn.uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
        serverSelectionTimeoutMS: 5000, // 5 second timeout
      });
      
      const endTime = Date.now();
      
      console.log('✅ SUCCESS!');
      console.log(`⏱️  Connection time: ${endTime - startTime}ms`);
      console.log(`🌐 Host: ${mongooseConn.connection.host}`);
      console.log(`📊 Database: ${mongooseConn.connection.name}`);
      
      await mongoose.disconnect();
      console.log('🔌 Disconnected');
      
      return true; // Found working connection
      
    } catch (error) {
      console.log('❌ FAILED');
      console.log(`🚨 Error: ${error.message.substring(0, 100)}...`);
      
      if (error.message.includes('IP') || error.message.includes('whitelist')) {
        console.log('💡 Solution: Add your IP to MongoDB Atlas Network Access');
        console.log('🔗 URL: https://cloud.mongodb.com/');
      } else if (error.message.includes('ECONNREFUSED')) {
        console.log('💡 Solution: Install MongoDB locally or check if it\'s running');
      }
    }
  }
  
  console.log('\n📋 Summary:');
  console.log('- If Atlas fails: Add your IP to Network Access in MongoDB Atlas');
  console.log('- If Local fails: Install MongoDB Community Edition');
  console.log('- Your application will work once any connection succeeds');
};

testConnections();