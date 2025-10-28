const mongoose = require('mongoose');
const User = require('./models/User');
const Data = require('./models/Data');
require('dotenv').config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Data.deleteMany({});

    // Create sample users
    const users = [
      {
        name: 'Alfred Leslie',
        email: 'alfred@example.com',
        role: 'admin',
        profile: {
          bio: 'System Administrator',
          location: 'New York'
        }
      },
      {
        name: 'John Doe',
        email: 'john@example.com',
        role: 'user',
        profile: {
          bio: 'Regular user',
          location: 'California'
        }
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        role: 'moderator',
        profile: {
          bio: 'Content moderator',
          location: 'Texas'
        }
      }
    ];

    const createdUsers = await User.insertMany(users);
    console.log(`Created ${createdUsers.length} users`);

    // Create sample data entries
    const dataEntries = [
      {
        title: 'User Analytics Report',
        description: 'Monthly user engagement and activity metrics',
        category: 'analytics',
        value: {
          totalUsers: 1250,
          activeUsers: 892,
          growth: 12.5
        },
        metadata: {
          source: 'Analytics Dashboard',
          tags: ['monthly', 'users', 'engagement'],
          isPublic: true
        },
        createdBy: createdUsers[0]._id
      },
      {
        title: 'Revenue Metrics',
        description: 'Current month revenue and financial data',
        category: 'metrics',
        value: {
          revenue: 45670.50,
          conversionRate: 3.2,
          transactions: 156
        },
        metadata: {
          source: 'Payment Gateway',
          tags: ['revenue', 'financial', 'monthly'],
          isPublic: false
        },
        createdBy: createdUsers[0]._id
      },
      {
        title: 'System Performance Log',
        description: 'Server performance and uptime statistics',
        category: 'logs',
        value: {
          uptime: '99.9%',
          responseTime: '250ms',
          errors: 3
        },
        metadata: {
          source: 'Monitoring System',
          tags: ['performance', 'system', 'uptime'],
          isPublic: true
        },
        createdBy: createdUsers[1]._id
      },
      {
        title: 'User Feedback Summary',
        description: 'Compiled user feedback and satisfaction scores',
        category: 'reports',
        value: {
          averageRating: 4.2,
          totalFeedback: 89,
          satisfaction: '85%'
        },
        metadata: {
          source: 'Feedback System',
          tags: ['feedback', 'satisfaction', 'users'],
          isPublic: true
        },
        createdBy: createdUsers[2]._id
      }
    ];

    const createdData = await Data.insertMany(dataEntries);
    console.log(`Created ${createdData.length} data entries`);

    console.log('Database seeded successfully!');
    console.log('Sample users created:');
    createdUsers.forEach(user => {
      console.log(`- ${user.name} (${user.email}) - ${user.role}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();