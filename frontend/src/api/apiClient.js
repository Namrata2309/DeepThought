const API_BASE_URL = 'http://localhost:3000/api';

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
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `Server Error: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API Client Error:', error);
    throw new Error(error.message || 'Failed to connect to the backend server. Is it running?');
  }
};