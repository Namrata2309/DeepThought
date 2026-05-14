// backend/utils/jsonParser.js

/**
 * Extracts and parses a JSON object from a messy LLM string.
 * It finds the first '{' and the last '}' to strip out markdown and conversational text.
 */
const parseLLMResponse = (rawString) => {
  try {
    // First, try standard parsing in case the LLM behaved perfectly
    return JSON.parse(rawString);
  } catch (initialError) {
    // If that fails, aggressively strip markdown and find the JSON bounds
    try {
      const firstBrace = rawString.indexOf('{');
      const lastBrace = rawString.lastIndexOf('}');
      
      if (firstBrace === -1 || lastBrace === -1) {
        throw new Error("No JSON object found in the response.");
      }
      
      const jsonString = rawString.substring(firstBrace, lastBrace + 1);
      return JSON.parse(jsonString);
    } catch (extractionError) {
      console.error("Failed to parse LLM output:", rawString);
      throw new Error("The AI returned an invalid format. Please try running the analysis again.");
    }
  }
};

module.exports = { parseLLMResponse };