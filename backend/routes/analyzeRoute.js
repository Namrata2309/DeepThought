// backend/routes/analyzeRoute.js
const express = require('express');
const router = express.Router();
const { analyzeTranscript } = require('../controllers/analyzeController');

// POST /api/analyze
router.post('/', analyzeTranscript);

module.exports = router;