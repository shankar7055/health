const { safeGenerateContent } = require('../config/gemini');

// Simple test endpoint for Gemini API
const testGemini = async (req, res) => {
  try {
    const { prompt } = req.body;
    
    console.log('Received prompt:', prompt);
    
    if (!prompt) {
      return res.status(400).json({ 
        success: false, 
        message: 'Prompt is required' 
      });
    }
    
    // Check if API key is configured
    if (!process.env.GEMINI_API_KEY) {
      console.error('GEMINI_API_KEY not found in environment variables');
      return res.status(500).json({
        success: false,
        message: 'Gemini API key not configured',
        error: 'Missing GEMINI_API_KEY environment variable'
      });
    }
    
    // Create a mental health-focused prompt for Gemini
    const mentalHealthPrompt = `You are HealthAI, an AI mental health assistant. Answer the user's mental health question in a helpful, empathetic, and concise manner (2-4 sentences). Be supportive and use plain language. Do not provide real-time medical diagnoses. 

User's question: ${prompt}

Please respond with empathy and understanding, keeping your answer concise and supportive.`;

    // Send the prompt to Gemini and get the response using our safer implementation
    const result = await safeGenerateContent(mentalHealthPrompt);
    console.log('Gemini result:', result);
    
    if (!result || !result.response) {
      throw new Error('Invalid response from Gemini API');
    }
    
    const response = result.response;
    const text = response.text();
    
    console.log('Gemini response text:', text);
    
    // Add sources and disclaimer to the response
    const sources = `
Sources:
1. National Institute of Mental Health (https://www.nimh.nih.gov/)
2. American Psychological Association (https://www.apa.org/)
3. Mental Health America (https://www.mhanational.org/)

Disclaimer: This information is for educational purposes only and is not a substitute for professional medical advice. Please consult a licensed healthcare professional for any personal mental health concerns.`;

    const fullResponse = `${text}${sources}`;
    
    res.json({
      success: true,
      response: fullResponse
    });
  } catch (error) {
    console.error('Error sending message to Gemini:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to process message',
      error: error.message 
    });
  }
};

module.exports = {
  testGemini
};