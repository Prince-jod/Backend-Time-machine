const express = require('express');
const router = express.Router();

const uploadLogFile = require('../middleware/uploadMiddleware');
const authMiddleware = require('../middleware/authMiddleware');

const {
    analyzeLogFile,
    getAllInvestigations,
    getInvestigationById
} = require('../controllers/investigationController');

// Get all investigations (Protected)
router.get('/', authMiddleware, getAllInvestigations);

// Get investigation by ID
router.get('/:id',authMiddleware, getInvestigationById);

// Upload and analyze log file
router.post('/analyze',authMiddleware, uploadLogFile, analyzeLogFile);

module.exports = router;