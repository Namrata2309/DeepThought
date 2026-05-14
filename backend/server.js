// backend/server.js
const express = require('express');
const cors = require('cors');
const analyzeRoute = require('./routes/analyzeRoute');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Allows frontend to bypass CORS issues
app.use(express.json()); // Parses incoming JSON payloads

// Mount Routes
app.use('/api/analyze', analyzeRoute);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'Backend is running normally' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Make sure Ollama is running before making requests!`);
});