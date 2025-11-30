const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test route
app.get('/', (req, res) => {
  res.json({ 
    message: '🚀 DevToDsa API is running!',
    version: '1.0.0',
    endpoints: {
      problems: '/api/problems',
      users: '/api/users',
      submissions: '/api/submissions'
    }
  });
});

// Routes
app.use('/api/problems', require('./routes/problemRoutes'));
// app.use('/api/users', require('./routes/userRoutes'));
// app.use('/api/submissions', require('./routes/submissionRoutes'));

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false,
    message: 'Something went wrong!',
    error: err.message 
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});