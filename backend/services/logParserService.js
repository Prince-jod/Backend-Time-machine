const LOG_LEVELS = [
    'TRACE',
    'DEBUG',
    'INFO',
    'WARN',
    'WARNING',
    'ERROR',
    'FATAL',
    'CRITICAL'
];

const parseLogLine = (line, lineNumber) => {

    const patterns = [
        // 2026-12-03 10:20:30 ERROR Database failed
        /^(\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})?)\s+\[?([A-Z]+)\]?\s+(.*)$/i,

        // [2026-12-03 10:20:30] [ERROR] Database failed
        /^\[(\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})?)\]\s+\[([A-Z]+)\]\s+(.*)$/i
    ];

    for (const pattern of patterns) {

        const match = line.match(pattern);

        if (match) {

            const [, timestamp, rawLevel, message] = match;

            const level = rawLevel.toUpperCase();

            if (!LOG_LEVELS.includes(level)) {
                break;
            }

            return {
                lineNumber,
                timestamp,
                level: level === 'WARNING' ? 'WARN' : level,
                message: message.trim(),
                raw: line,
                parsed: true
            };
        }
    }

    // Preserve unknown or malformed log entries
    return {
        lineNumber,
        timestamp: null,
        level: 'UNKNOWN',
        message: line.trim(),
        raw: line,
        parsed: false
    };
};


const parseLogFile = (content) => {

    if (typeof content !== 'string') {
        throw new Error('Log content must be a string');
    }

    const lines = content.split(/\r?\n/);

    const parsedLogs = lines
        .map((line, index) => {
            if (!line.trim()) return null;

            return parseLogLine(line.trim(), index + 1);
        })
        .filter(Boolean);

    return parsedLogs;
};


module.exports = {
    parseLogFile,
};