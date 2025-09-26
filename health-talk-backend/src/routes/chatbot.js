const express = require('express');
const router = express.Router();
const chatbotController = require('../controllers/chatbotController');

// Test Gemini API
router.post('/test', chatbotController.testGemini);

module.exports = router;