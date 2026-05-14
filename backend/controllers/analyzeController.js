// backend/controllers/analyzeController.js
const { buildSystemPrompt } = require('../services/promptBuilder');
const { generateAnalysis } = require('../services/ollamaService');
const { parseLLMResponse } = require('../utils/jsonParser');
const { AnalysisSchema } = require('../validations/analysisSchema'); // <-- 1. Import Zod Schema

const analyzeTranscript = async (req, res) => {
  const { transcript } = req.body;

  if (!transcript || transcript.trim() === '') {
    return res.status(400).json({ error: "Transcript is required." });
  }

  try {
    console.log("1. Building prompt...");
    const prompt = buildSystemPrompt(transcript);

    console.log("2. Calling Ollama...");
    const rawResponse = await generateAnalysis(prompt, 'llama3.2'); 

    console.log("3. Parsing raw JSON...");
    const parsedData = parseLLMResponse(rawResponse);

    // --- NEW ZOD VALIDATOR ---
    console.log("4. Validating and sanitizing with Zod...");
    // .parse() strips out any hallucinated extra keys and fills in missing defaults
    const validatedData = AnalysisSchema.parse(parsedData); 
    // -------------------------

    console.log("5. Success! Sending validated data to frontend.");
    res.status(200).json(validatedData);

  } catch (error) {
    console.error("Analysis Controller Error:", error.message);
    
    // If Zod catches a massive formatting error, it throws here safely.
    res.status(500).json({ 
      error: "Analysis failed or AI returned unreadable format.", 
      details: error.message 
    });
  }
};

module.exports = { analyzeTranscript };