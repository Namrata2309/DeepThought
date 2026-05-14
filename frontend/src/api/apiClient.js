// frontend/src/api/apiClient.js

const API_BASE_URL = 'http://localhost:3000/api';

/**
 * Sends the transcript to the backend for LLM analysis.
 * @param {string} transcript - The raw text from the supervisor.
 * @returns {Promise<Object>} - The structured JSON analysis.
 */
export const analyzeTranscript = async (transcript) => {
  try {
    const response = await fetch(`${API_BASE_URL}/analyze`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ transcript }),
    });

    if (!response.ok) {
      // If the server returns a 400 or 500, we try to grab the specific error message
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `Server Error: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API Client Error:', error);
    // Rethrow to be caught by the React component
    throw new Error(error.message || 'Failed to connect to the backend server. Is it running?');
  }
};