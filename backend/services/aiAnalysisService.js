const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const analyzeIncidentWithAI = async (incidentData) => {
    if (!process.env.GEMINI_API_KEY) {
        throw new Error('Gemini API key is missing');
    }

    const prompt = `
You are an experienced backend production incident investigator.

Analyze the following incident data:

${JSON.stringify(incidentData, null, 2)}

Your responsibilities:
1. Identify the probable root cause.
2. Explain your reasoning.
3. Provide evidence using actual log line numbers.
4. Suggest practical fixes.
5. Identify alternative possible causes.
6. Assign confidence: LOW, MEDIUM, or HIGH.

Rules:
- Never invent evidence.
- Distinguish facts from hypotheses.
- Do not claim certainty without sufficient evidence.

Return structured JSON with:
probableRootCause, reasoning, evidence, suggestedFixes,
alternativeCauses, confidence.
`;

    try {
        const response = await ai.interactions.create({
    model: 'gemini-3.5-flash-lite',
    input: prompt,
    response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
            type: 'object',
            properties: {
                probableRootCause: { type: 'string' },
                reasoning: { type: 'string' },
                evidence: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            lineNumber: { type: 'integer' },
                            observation: { type: 'string' }
                        },
                        required: ['lineNumber', 'observation']
                    }
                },
                suggestedFixes: {
                    type: 'array',
                    items: { type: 'string' }
                },
                alternativeCauses: {
                    type: 'array',
                    items: { type: 'string' }
                },
                confidence: {
                    type: 'string',
                    enum: ['LOW', 'MEDIUM', 'HIGH']
                }
            },
            required: [
                'probableRootCause',
                'reasoning',
                'evidence',
                'suggestedFixes',
                'alternativeCauses',
                'confidence'
            ]
        }
    }
});

const resultText = response.output_text;

if (!resultText) {
    throw new Error('Gemini returned an empty response');
}

const result = JSON.parse(resultText);

return result;
    } catch (error) {
        console.error('Gemini analysis failed:', error);
        throw new Error('AI incident analysis failed');
    }
};

module.exports = { analyzeIncidentWithAI };