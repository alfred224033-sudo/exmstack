const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

// Import database configuration
const connectDB = require('./config/database');

// Import routes
const userRoutes = require('./routes/users');
const dataRoutes = require('./routes/data');
const demoRoutes = require('./routes/demo');
const taskRoutes = require('./routes/tasks');

// Import middleware
const { rateLimit, requestLogger, errorHandler } = require('./middleware');

// Connect to MongoDB
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet()); // Security headers
app.use(morgan('combined')); // Logging
app.use(requestLogger); // Custom request logging
app.use(rateLimit({ max: 200, windowMs: 15 * 60 * 1000 })); // Rate limiting

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3001',
  credentials: true
}));
app.use(express.json({ limit: '10mb' })); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Alfred Leslie Server API',
    status: 'Server is running successfully!',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      test: '/api/test',
      users: '/api/users',
      data: '/api/data'
    }
  });
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    memory: process.memoryUsage(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Sample API route
app.get('/api/test', (req, res) => {
  res.json({
    message: 'API test route working!',
    data: {
      server: 'Express.js',
      version: '1.0.0',
      environment: process.env.NODE_ENV || 'development',
      timestamp: new Date().toISOString()
    }
  });
});

// API Routes
app.use('/api/users', userRoutes);
app.use('/api/data', dataRoutes);
app.use('/api/demo', demoRoutes);
app.use('/api/tasks', taskRoutes);

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    message: 'Route not found',
    path: req.originalUrl,
    method: req.method,
    availableEndpoints: [
      'GET /',
      'GET /api/health',
      'GET /api/test',
      'GET /api/users',
      'GET /api/data'
    ]
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📍 API available at: http://localhost:${PORT}`);
  console.log(`🌐 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`📊 Available endpoints:`);
  console.log(`   - GET / (Welcome)`);
  console.log(`   - GET /api/health (Health check)`);
  console.log(`   - GET /api/test (Test endpoint)`);
  console.log(`   - GET /api/users (User management)`);
  console.log(`   - GET /api/data (Data endpoints)`);
  console.log(`   - POST /api/tasks (Create task)`);
  console.log(`   - GET /api/tasks (List tasks, newest first)`);
  console.log(`   - GET /api/tasks/:id (Get task by ID)`);
  console.log(`   - PUT /api/tasks/:id (Update task)`);
  console.log(`   - DELETE /api/tasks/:id (Delete task)`);
  console.log(`   - GET /api/demo/status (Database status)`);
  console.log(`   - GET /api/demo/users (Users with fallback)`);
  console.log(`   - GET /api/demo/test-connection (Connection test)`);
});

module.exports = app;