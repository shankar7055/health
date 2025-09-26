const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
	origin: (process.env.CORS_ORIGIN
		? process.env.CORS_ORIGIN.split(',').map(s => s.trim())
		: ['http://localhost:3000', 'http://localhost:5173']),
	credentials: true
}));
app.use(express.json());
app.use(cookieParser());

// Import routes
const chatbotRoutes = require('./routes/chatbot');
const authRoutes = require('./routes/auth');

// Use routes
app.use('/api/chatbot', chatbotRoutes);
app.use('/api/auth', authRoutes);

// Basic route
app.get('/', (req, res) => {
  res.send('Health Talk API with Gemini AI is running');
});

// Connect to MongoDB if URI is provided
if (process.env.MONGODB_URI) {
	mongoose.connect(process.env.MONGODB_URI)
		.then(() => {
			console.log('Connected to MongoDB');
		})
		.catch(err => {
			console.error('MongoDB connection error:', err);
		});
} else {
	console.warn('MONGODB_URI not set; authentication routes will persist users in memory only if implemented.');
}

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});