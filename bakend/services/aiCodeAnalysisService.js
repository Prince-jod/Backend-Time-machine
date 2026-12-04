const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const analyzeCodeWithAI = async ({
    code,
    fileName,
    language,
    staticIssues
}) => {
    try {
        const prompt = `
You are an experienced software engineer and code reviewer.

Analyze the following ${language} code.

File name: ${fileName}

Code:
${code}

Static analysis issues detected by ESLint:
${JSON.stringify(staticIssues, null, 2)}

Your tasks:
1. Explain detected issues in beginner-friendly language.
2. Identify potential logical bugs.
3. Suggest practical improvements.
4. Provide a possible fix for each issue.
5. Return the COMPLETE corrected source code in suggestedCode.
6. Preserve all existing functionality and unrelated code.
7. Never remove unrelated functions, imports, or variables.
8. If you cannot confidently suggest a safe complete correction, return null.
Return ONLY valid JSON in this exact structure:

{
    "summary": "Short overall code analysis",
    "issues": [
        {
            "title": "Short issue title",
            "description": "What is wrong and why",
            "severity": "ERROR",
            "line": 1,
            "suggestion": "How to fix it",
            "suggestedCode": "Corrected code if applicable"
        }
    ],
    "positiveObservations": [
        "Something done correctly"
    ]
}

Severity must be ERROR, WARNING, or INFO.
If an exact line number cannot be determined, use null.
`;

        const response = await ai.interactions.create({
            model: 'gemini-3.5-flash-lite',
            input: prompt
        });

        const output = response.output_text;

        if (!output) {
            throw new Error('Gemini returned an empty response');
        }

        const cleanedOutput = output
            .replace(/```json/gi, '')
            .replace(/```/g, '')
            .trim();

        return JSON.parse(cleanedOutput);

    } catch (error) {
        console.error('AI code analysis error:', error.message);
        throw new Error('AI code analysis failed');
    }
};

module.exports = { analyzeCodeWithAI };