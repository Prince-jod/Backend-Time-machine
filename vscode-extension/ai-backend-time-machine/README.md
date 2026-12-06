# AI Backend Time Machine

AI-powered code analysis directly inside Visual Studio Code.

AI Backend Time Machine helps developers identify coding issues using ESLint static analysis and Google Gemini AI.

## Features

- Real-time JavaScript and TypeScript code analysis.
- ESLint-based static code analysis.
- AI-powered code analysis using Gemini.
- Error and warning diagnostics inside VS Code.
- AI-generated code improvement suggestions.
- Quick Fix functionality to apply suggested code fixes.
- Automatic analysis after typing stops.

## Requirements

- Visual Studio Code
- Node.js
- AI Backend Time Machine backend running locally or at the configured API endpoint.

## How to Use

1. Install the extension.
2. Start the AI Backend Time Machine backend.
3. Open a JavaScript or TypeScript project in VS Code.
4. Start writing or editing code.
5. Wait for automatic analysis.
6. View detected issues in the editor.
7. Use Quick Fix to apply available AI suggestions.

## How It Works

The extension sends supported source code to the AI Backend Time Machine backend.

The backend performs:
- Static analysis using ESLint.
- AI-powered analysis using Google Gemini.

The extension displays the results as VS Code diagnostics.

## Security

The extension skips sensitive files such as `.env`, credentials, and private keys. It also excludes common dependency and build folders.

## Author

AI Backend Time Machine/Prince-Baghel