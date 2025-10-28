# Express Server Setup

This is the backend server for the Alfred Leslie application built with Express.js.

## 🚀 Quick Start

### Installation
```bash
cd server
npm install
```

### Running the Server
```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start

# Direct node execution
node server.js
```

## 📁 Project Structure
```
server/
├── server.js          # Main server file
├── package.json       # Dependencies and scripts
├── .env               # Environment variables
├── test-server.js     # Server testing script
└── README.md          # This file
```

## 🔧 Configuration

### Environment Variables (.env)
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment mode (development/production)
- `FRONTEND_URL` - Frontend URL for CORS (default: http://localhost:3001)

## 📡 API Endpoints

### Main Endpoints
- `GET /` - Welcome message and server status
- `GET /api/health` - Health check endpoint
- `GET /api/test` - Test API endpoint

### Response Format
All endpoints return JSON responses with consistent structure:
```json
{
  "message": "Response message",
  "status": "OK",
  "timestamp": "2025-10-28T...",
  "data": { ... }
}
```

## 🛠️ Features

### Security & Middleware
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Morgan** - HTTP request logging
- **Express.json** - JSON body parsing
- **Express.urlencoded** - URL-encoded body parsing

### Error Handling
- Global error handling middleware
- 404 route handler
- Development vs production error responses

## 🧪 Testing

Run the test script to verify all endpoints:
```bash
node test-server.js
```

## 🌐 CORS Configuration

The server is configured to allow requests from the React frontend running on port 3001. Update the `FRONTEND_URL` environment variable if your frontend runs on a different port.

## 📝 Development Notes

- Server runs on port 5000 by default
- Configured for hot reloading with nodemon
- Environment-specific error handling
- Structured logging with Morgan
- Security headers with Helmet

## 🔄 Frontend Integration

The server is configured to work seamlessly with the React frontend. Make API calls to:
- Base URL: `http://localhost:5000`
- Health check: `http://localhost:5000/api/health`
- Test endpoint: `http://localhost:5000/api/test`