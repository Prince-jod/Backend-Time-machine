const { ESLint } = require('eslint');

const analyzeCodeStatically = async (code, fileName) => {
    try {
        const eslint = new ESLint({
            overrideConfigFile: true,
            overrideConfig: [
                {
                    files: ['**/*.js'],
                    languageOptions: {
                        ecmaVersion: 'latest',
                        sourceType: 'module',
                        globals: {
                            console: 'readonly',
                            require: 'readonly',
                            module: 'readonly',
                            process: 'readonly',
                            __dirname: 'readonly',
                            exports: 'readonly'
                        }
                    },
                    rules: {
                        'no-undef': 'error',
                        'no-unused-vars': 'warn',
                        'no-unreachable': 'error',
                        'no-constant-condition': 'warn'
                    }
                }
            ]
        });

        const results = await eslint.lintText(code, {
            filePath: fileName.endsWith('.js') ? fileName : `${fileName}.js`
        });

        const issues = results.flatMap(result =>
            result.messages.map(message => ({
                ruleId: message.ruleId,
                message: message.message,
                severity: message.severity === 2 ? 'ERROR' : 'WARNING',
                line: message.line,
                column: message.column,
                endLine: message.endLine,
                endColumn: message.endColumn
            }))
        );

        return {
            totalIssues: issues.length,
            issues
        };

    } catch (error) {
        console.error('Static analysis error:', error.message);
        throw new Error('Static code analysis failed');
    }
};

module.exports = { analyzeCodeStatically };