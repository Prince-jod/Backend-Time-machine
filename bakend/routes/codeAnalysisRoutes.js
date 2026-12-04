const express = require('express');
const router = express.Router();

const {
    analyzeCodeController
} = require('../controllers/codeAnalysisController');

// Analyze code
router.post('/analyze', analyzeCodeController);

module.exports = router;