const { analyzeCode } = require('../services/codeAnalysisService');

const analyzeCodeController = async (req, res) => {
    try {
        const { code, fileName, language } = req.body;

        // Step 1: Validate request data
        if (
            typeof code !== 'string' ||
            !code.trim() ||
            typeof fileName !== 'string' ||
            typeof language !== 'string'
        ) {
            return res.status(400).json({
                success: false,
                message: 'Valid code, fileName and language are required'
            });
        }

        // Step 2: Validate supported programming languages
        const supportedLanguages = ['javascript', 'typescript'];

        if (!supportedLanguages.includes(language)) {
            return res.status(400).json({
                success: false,
                message: 'Only JavaScript and TypeScript are supported'
            });
        }

        // Step 3: Call analysis service
        const result = await analyzeCode({
            code,
            fileName,
            language
        });

        // Step 4: Send successful response
        return res.status(200).json({
            success: true,
            message: 'Code received for analysis',
            data: result
        });

    } catch (error) {
        console.error('Code analysis error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Code analysis failed',
            error: error.message
        });
    }
};

module.exports = { analyzeCodeController };