const ERROR_LEVELS = ['ERROR', 'FATAL', 'CRITICAL'];

// Normalize dynamic values in error messages
const normalizeErrorMessage = (message) => {
    return message
        .trim()
        .toLowerCase()
        .replace(/\b[0-9a-f]{8}-[0-9a-f-]{27,}\b/gi, '<uuid>')
        .replace(/\b\d+\b/g, '<number>');
};

const analyzeLogs = (logs) => {
    if (!Array.isArray(logs)) {
        throw new Error('Logs must be an array');
    }

    const levelCounts = {};
    const errorGroups = {};

    let parsedLines = 0;
    let unparsedLines = 0;

    for (const log of logs) {
        const level = log.level || 'UNKNOWN';

        levelCounts[level] = (levelCounts[level] || 0) + 1;

        if (log.parsed) {
            parsedLines++;
        } else {
            unparsedLines++;
        }

        if (ERROR_LEVELS.includes(level)) {
            const originalMessage = log.message || 'Unknown error';
            const normalizedMessage = normalizeErrorMessage(originalMessage);

            if (!errorGroups[normalizedMessage]) {
                errorGroups[normalizedMessage] = {
                    pattern: normalizedMessage,
                    count: 0,
                    occurrences: []
                };
            }

            errorGroups[normalizedMessage].count++;

            errorGroups[normalizedMessage].occurrences.push({
                originalMessage,
                lineNumber: log.lineNumber,
                timestamp: log.timestamp
            });
        }
    }

    const groupedErrors = Object.values(errorGroups)
        .sort((a, b) => b.count - a.count);

    let severity = 'LOW';

    if (levelCounts.FATAL || levelCounts.CRITICAL) {
        severity = 'CRITICAL';
    } else if (levelCounts.ERROR) {
        severity = 'HIGH';
    } else if (levelCounts.WARN || levelCounts.WARNING) {
        severity = 'MEDIUM';
    }

    return {
        summary: {
            totalLines: logs.length,
            parsedLines,
            unparsedLines,
            severity
        },
        levelCounts,
        errorGroups: groupedErrors
    };
};

module.exports = { analyzeLogs };