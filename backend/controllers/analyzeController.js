// backend/controllers/analyzeController.js
const { buildSystemPrompt } = require('../services/promptBuilder');
const { generateAnalysis } = require('../services/ollamaService');
const { parseLLMResponse } = require('../utils/jsonParser');

const analyzeTranscript = async (req, res) => {
  const { transcript } = req.body;

  if (!transcript || transcript.trim() === '') {
    return res.status(400).json({ error: "Transcript is required." });
  }

  try {
    console.log("1. Building prompt...");
    const prompt = buildSystemPrompt(transcript);

    console.log("2. Calling Ollama...");
    // You can switch this to 'mistral' if your machine handles it better
    const rawResponse = await generateAnalysis(prompt, 'llama3.2'); 

    console.log("3. Parsing response...");
    const parsedData = parseLLMResponse(rawResponse);

    // --- THE SANITIZER (Challenge 2 Fix) ---
    console.log("Sanitizing data structure...");
    
    // 1. Ensure the followUpQuestions array exists
    if (!Array.isArray(parsedData.followUpQuestions)) {
      parsedData.followUpQuestions = [];
    }

    // 2. Loop through and guarantee the keys exist to prevent frontend crashes
    parsedData.followUpQuestions = parsedData.followUpQuestions.map(q => {
      return {
        question: q.question || "Could you provide more details about this area?",
        targetGap: q.targetGap || "General",
        lookingFor: q.lookingFor || "More context needed from supervisor."
      };
    });
    // ---------------------------------------

    console.log("4. Success! Sending to frontend.");
    res.status(200).json(parsedData);

  } catch (error) {
    console.error("Analysis Controller Error:", error.message);
    res.status(500).json({ 
      error: "Analysis failed.", 
      details: error.message 
    });
  }
};

module.exports = { analyzeTranscript };