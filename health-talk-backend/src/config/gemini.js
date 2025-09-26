const { GoogleGenerativeAI } = require('@google/generative-ai');
const path = require('path');

// Try multiple paths for .env file
const envPaths = [
  path.resolve(__dirname, '../../.env'),
  path.resolve(__dirname, '../.env'),
  path.resolve(process.cwd(), '.env')
];

let envLoaded = false;
for (const envPath of envPaths) {
  try {
    require('dotenv').config({ path: envPath });
    console.log(`Trying to load .env from: ${envPath}`);
    if (process.env.GEMINI_API_KEY) {
      console.log('✅ .env file loaded successfully');
      envLoaded = true;
      break;
    }
  } catch (error) {
    console.log(`❌ Could not load .env from: ${envPath}`);
  }
}

// Initialize the Gemini API with your API key
const apiKey = process.env.GEMINI_API_KEY;
console.log('API Key found:', !!apiKey);
console.log('API Key value:', apiKey ? `${apiKey.substring(0, 10)}...` : 'undefined');

if (!apiKey) {
  console.error('❌ GEMINI_API_KEY is not defined in .env file');
  console.error('Please create a .env file in the health-talk-backend directory with:');
  console.error('GEMINI_API_KEY=AIzaSyCSVrf-pKh2Q1yJPRhnW1WZb4LpXLsHMoo');
  
  // Temporary fallback - set API key directly
  console.log('🔧 Using fallback API key...');
  process.env.GEMINI_API_KEY = 'AIzaSyCSVrf-pKh2Q1yJPRhnW1WZb4LpXLsHMoo';
}

// Initialize the Gemini API with your API key (or a placeholder if missing)
const finalApiKey = process.env.GEMINI_API_KEY || apiKey || 'dummy-key';
const genAI = new GoogleGenerativeAI(finalApiKey);

// Get the Gemini Pro model
const geminiProModel = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

// Add a safety wrapper to handle potential API errors
const safeGenerateContent = async (prompt) => {
  try {
    console.log('Sending to Gemini:', prompt);
    const result = await geminiProModel.generateContent(prompt);
    console.log('Gemini API response received');
    return result;
  } catch (error) {
    console.error('Error with Gemini API:', error);
    console.error('Error details:', error.message);
    console.error('Error code:', error.code);
    
    // Return a more detailed error response
    throw new Error(`Gemini API Error: ${error.message}`);
  }
};

module.exports = {
  genAI,
  geminiProModel,
  safeGenerateContent
};