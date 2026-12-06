const { parseLogFile } = require('../services/logParserService');
const { analyzeLogs } = require('../services/incidentService');
const { analyzeIncidentWithAI } = require('../services/aiAnalysisService');
const mongoose = require('mongoose');
const Investigation = require('../models/Investigation');
const analyzeLogFile = async (req, res) => {
    try {
        // 1. Read uploaded file
        const content = req.file.buffer.toString('utf-8');

        // 2. Parse logs
        const logs = parseLogFile(content);

        // 3. Perform traditional incident analysis
        const analysis = analyzeLogs(logs);

        // 4. Perform AI-powered root cause analysis
        const aiAnalysis = await analyzeIncidentWithAI(analysis);

        const investigation = await Investigation.create({
         user: req.user._id,
          fileName: req.file.originalname,
          fileSize: req.file.size,
            summary: analysis.summary,
              levelCounts: analysis.levelCounts,
                 errorGroups: analysis.errorGroups,
                      aiAnalysis,
                      
});

        // 5. Return combined result
        return res.status(200).json({
            success: true,
            message: 'Log file analyzed successfully',

            file: {
                originalName: req.file.originalname,
                size: req.file.size
            },

            data: {
  investigationId: investigation._id,
  ...analysis,
  aiAnalysis
}
        });

    } catch (error) {
        console.error('Investigation error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Failed to analyze log file',
            error: error.message
        });
    }
};

const getAllInvestigations = async (req, res) => {
    try {
        const investigations = await Investigation.find({
            user: req.user._id
        })
            .select('-errorGroups -aiAnalysis')
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: investigations.length,
            data: investigations
        });

    } catch (error) {
        console.error('Fetch investigations error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch investigation history'
        });
    }
};

const getInvestigationById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid investigation ID'
            });
        }

        const investigation = await Investigation.findOne({
            _id: id,
            user: req.user._id
        });

        if (!investigation) {
            return res.status(404).json({
                success: false,
                message: 'Investigation not found'
            });
        }

        return res.status(200).json({
            success: true,
            data: investigation
        });

    } catch (error) {
        console.error('Fetch investigation error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch investigation'
        });
    }
};

module.exports = {
  analyzeLogFile,
  getAllInvestigations,
  getInvestigationById
};