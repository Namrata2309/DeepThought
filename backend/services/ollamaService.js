// backend/services/ollamaService.js

/**
 * Sends the constructed prompt to the local Ollama instance.
 */
const generateAnalysis = async (prompt, model = 'llama3.2') => {
  const response = await fetch('http://localhost:11434/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: model,
      prompt: prompt,
      stream: false,
      format: 'json' // This tells supported Ollama models to strictly output JSON
    })
  });

  if (!response.ok) {
    throw new Error(`Ollama API error: ${response.statusText}`);
  }

  const data = await response.json();
  return data.response;
};

module.exports = { generateAnalysis };