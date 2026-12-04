const { analyzeCodeStatically } = require('./staticAnalysisService');
const { analyzeCodeWithAI } = require('./aiCodeAnalysisService');

const analyzeCode = async ({ code, fileName, language }) => {
    if (!code || typeof code !== 'string') {
        throw new Error('Code is required');
    }

    if (!fileName || !language) {
        throw new Error('File name and programming language are required');
    }

    // Step 1: Run ESLint static analysis
    const staticAnalysis = await analyzeCodeStatically(
        code,
        fileName
    );

    // Step 2: Send code and ESLint findings to Gemini
    const aiAnalysis = await analyzeCodeWithAI({
        code,
        fileName,
        language,
        staticIssues: staticAnalysis.issues
    });

    // Step 3: Combine both results
    return {
        fileName,
        language,
        staticAnalysis,
        aiAnalysis,
        summary: staticAnalysis.totalIssues > 0
            ? `${staticAnalysis.totalIssues} static issue(s) detected`
            : 'No static issues detected',
        analyzedAt: new Date()
    };
};

module.exports = { analyzeCode };