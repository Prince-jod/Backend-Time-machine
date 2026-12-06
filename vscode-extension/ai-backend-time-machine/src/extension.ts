import * as vscode from 'vscode';

const BACKEND_URL =
    'http://localhost:3000/api/code-analysis/analyze';

const diagnosticCollection =
    vscode.languages.createDiagnosticCollection('AI Time Machine');

interface StaticIssue {
    message: string;
    severity: string;
    line: number;
    column: number;
    endLine?: number;
    endColumn?: number;
    ruleId?: string | null;
}

interface AIssue {
    title: string;
    description: string;
    severity: string;
    line: number | null;
    suggestion: string;
    suggestedCode: string | null;
}

interface AIAnalysis {
    summary: string;
    issues: AIssue[];
    positiveObservations: string[];
}

interface AnalysisResult {
    success: boolean;
    message?: string;
    data?: {
        staticAnalysis?: {
            issues?: StaticIssue[];
        };
        aiAnalysis?: AIAnalysis;
    };
}

interface SuggestedFix {
    title: string;
    suggestedCode: string;
}

interface DocumentFixes {
    version: number;
    fixes: Map<string, SuggestedFix>;
}


const MAX_FILE_SIZE = 500 * 1024; // 500 KB

const BLOCKED_FOLDERS = [
    'node_modules',
    '.git',
    'dist',
    'build'
];

const BLOCKED_FILES = [
    '.env',
    '.env.local',
    '.env.production',
    'credentials.json',
    'secrets.json'
];

function isSafeDocument(document: vscode.TextDocument): boolean {

    const filePath = document.uri.fsPath
        .replace(/\\/g, '/')
        .toLowerCase();

    const fileName = filePath.split('/').pop() || '';

    // Block sensitive filenames
    if (
        BLOCKED_FILES.includes(fileName) ||
        fileName.endsWith('.pem') ||
        fileName.endsWith('.key') ||
        fileName.endsWith('.p12')
    ) {
        return false;
    }

    // Block sensitive folders
    const pathParts = filePath.split('/');

    if (
        pathParts.some(part =>
            BLOCKED_FOLDERS.includes(part)
        )
    ) {
        return false;
    }

    // Block large files
    const fileSize = Buffer.byteLength(
        document.getText(),
        'utf8'
    );

    if (fileSize > MAX_FILE_SIZE) {
        return false;
    }

    return true;
}

export function activate(context: vscode.ExtensionContext) {

    console.log('AI Backend Time Machine activated!');

    const outputChannel = vscode.window.createOutputChannel(
        'AI Backend Time Machine'
    );

    context.subscriptions.push(
        diagnosticCollection,
        outputChannel
    );

    const debounceTimers = new Map<
        string,
        ReturnType<typeof setTimeout>
    >();

    const documentVersions = new Map<string, number>();

    // Store Gemini fixes separately for each document
    const documentFixes = new Map<string, DocumentFixes>();

    const supportedLanguages = [
        'javascript',
        'typescript'
    ];

    // Analyze document using our Node.js backend
    const analyzeDocument = async (
        document: vscode.TextDocument
    ) => {

        const documentUri = document.uri.toString();
        const currentVersion = document.version;

        try {

            const code = document.getText();

            if (!isSafeDocument(document)) {
    diagnosticCollection.delete(document.uri);
    documentFixes.delete(documentUri);

    outputChannel.appendLine(
        `Skipped unsafe or large file: ${document.fileName}`
    );

    return;
}

            if (!code.trim()) {
                diagnosticCollection.delete(document.uri);
                documentFixes.delete(documentUri);
                return;
            }

            outputChannel.appendLine(
                `Analyzing: ${document.fileName}`
            );

            const response = await fetch(BACKEND_URL, {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify({
                    code,
                    fileName: document.fileName,
                    language: document.languageId
                })
            });

            if (!response.ok) {
                throw new Error(
                    `Backend error: ${response.status}`
                );
            }

            const result =
                await response.json() as AnalysisResult;

            if (!result.success || !result.data) {
                throw new Error(
                    result.message || 'Invalid backend response'
                );
            }

            // Ignore outdated analysis responses
            if (
                document.version !== currentVersion ||
                documentVersions.get(documentUri) !== currentVersion
            ) {
                return;
            }

            const diagnostics: vscode.Diagnostic[] = [];

            // --------------------------------
            // 1. ESLint static analysis issues
            // --------------------------------

            const staticIssues =
                result.data.staticAnalysis?.issues || [];

            for (const issue of staticIssues) {

                const startLine = Math.max(
                    (issue.line || 1) - 1,
                    0
                );

                const startColumn = Math.max(
                    (issue.column || 1) - 1,
                    0
                );

                const endLine = Math.max(
                    (issue.endLine || issue.line || 1) - 1,
                    startLine
                );

                const endColumn = Math.max(
                    (issue.endColumn || issue.column || 1) - 1,
                    startColumn + 1
                );

                const range = new vscode.Range(
                    startLine,
                    startColumn,
                    endLine,
                    endColumn
                );

                const severity =
                    issue.severity === 'ERROR'
                        ? vscode.DiagnosticSeverity.Error
                        : vscode.DiagnosticSeverity.Warning;

                const diagnostic = new vscode.Diagnostic(
                    range,
                    issue.message,
                    severity
                );

                diagnostic.source = 'AI Backend Time Machine';
                diagnostic.code = issue.ruleId || undefined;

                diagnostics.push(diagnostic);
            }

            // --------------------------------
            // 2. Gemini AI analysis
            // --------------------------------

            const aiAnalysis = result.data.aiAnalysis;

            const fixes = new Map<string, SuggestedFix>();

            const aiIssues = aiAnalysis?.issues || [];

            aiIssues.forEach((issue, index) => {

                const lineNumber = Math.min(
                    Math.max(issue.line || 1, 1),
                    document.lineCount
                );

                const line = document.lineAt(lineNumber - 1);

                const range = line.range;

                const severity =
                    issue.severity === 'ERROR'
                        ? vscode.DiagnosticSeverity.Error
                        : issue.severity === 'WARNING'
                            ? vscode.DiagnosticSeverity.Warning
                            : vscode.DiagnosticSeverity.Information;

                const fixId = `ai-time-machine-fix-${index}`;

                const diagnostic = new vscode.Diagnostic(
                    range,
                    `${issue.title}: ${issue.description}`,
                    severity
                );

                diagnostic.source = 'AI Time Machine (Gemini)';
                diagnostic.code = fixId;

                diagnostics.push(diagnostic);

                // Store only valid, non-empty suggested code
                if (
                    typeof issue.suggestedCode === 'string' &&
                    issue.suggestedCode.trim().length > 0
                ) {
                    fixes.set(fixId, {
                        title: issue.title,
                        suggestedCode: issue.suggestedCode
                    });
                }
            });

            // Store fixes with the version they belong to
            documentFixes.set(documentUri, {
                version: currentVersion,
                fixes
            });

            // Display ESLint and Gemini diagnostics
            diagnosticCollection.set(
                document.uri,
                diagnostics
            );

            outputChannel.appendLine(
                `Analysis completed: ${diagnostics.length} issue(s) found.`
            );

            outputChannel.appendLine(
                `AI Analysis: ${JSON.stringify(
                    aiAnalysis,
                    null,
                    2
                )}`
            );

            outputChannel.show(true);

        } catch (error) {

            outputChannel.appendLine(
                `Analysis failed: ${
                    error instanceof Error
                        ? error.message
                        : String(error)
                }`
            );

            outputChannel.show(true);
        }
    };

    // --------------------------------
    // 3. Register Quick Fix command
    // --------------------------------

    const applySuggestedFixCommand =
        vscode.commands.registerCommand(
            'ai-backend-time-machine.applySuggestedFix',

            async (
                documentUri: string,
                expectedVersion: number,
                fixId: string
            ) => {

                const uri = vscode.Uri.parse(documentUri);

                const document = vscode.workspace.textDocuments.find(
                    doc => doc.uri.toString() === documentUri
                );

                if (!document) {
                    vscode.window.showErrorMessage(
                        'Document is no longer open.'
                    );
                    return;
                }

                const storedData = documentFixes.get(documentUri);

                if (
                    !storedData ||
                    storedData.version !== expectedVersion ||
                    document.version !== expectedVersion
                ) {
                    vscode.window.showWarningMessage(
                        'Your code has changed. Please wait for fresh analysis.'
                    );
                    return;
                }

                const fix = storedData.fixes.get(fixId);

                if (!fix) {
                    vscode.window.showErrorMessage(
                        'Suggested fix is no longer available.'
                    );
                    return;
                }

                // Ask the user before replacing the complete file
                const confirmation =
                    await vscode.window.showWarningMessage(
                        `Gemini suggested a fix for "${fix.title}". This will replace the complete file. Review the suggestion before applying it.`,
                        {
                            modal: true
                        },
                        'Apply Fix'
                    );

                if (confirmation !== 'Apply Fix') {
                    return;
                }

                // Check again in case the document changed
                // while the confirmation dialog was open
                if (document.version !== expectedVersion) {
                    vscode.window.showWarningMessage(
                        'Your code changed. The suggested fix was not applied.'
                    );
                    return;
                }

                const fullDocumentRange = new vscode.Range(
                    document.positionAt(0),
                    document.positionAt(document.getText().length)
                );

                const edit = new vscode.WorkspaceEdit();

                edit.replace(
                    uri,
                    fullDocumentRange,
                    fix.suggestedCode
                );

                const applied = await vscode.workspace.applyEdit(edit);

                if (applied) {
                    vscode.window.showInformationMessage(
                        'Gemini suggested fix applied successfully!'
                    );
                } else {
                    vscode.window.showErrorMessage(
                        'Could not apply the suggested fix.'
                    );
                }
            }
        );

    context.subscriptions.push(applySuggestedFixCommand);

    // --------------------------------
    // 4. Register VS Code Quick Fix provider
    // --------------------------------

    const quickFixProvider: vscode.CodeActionProvider = {

        provideCodeActions(
            document,
            range,
            context
        ) {

            const documentUri = document.uri.toString();

            const storedData = documentFixes.get(documentUri);

            if (
                !storedData ||
                storedData.version !== document.version
            ) {
                return [];
            }

            const actions: vscode.CodeAction[] = [];

            for (const diagnostic of context.diagnostics) {

                const diagnosticCode = diagnostic.code;

                if (
                    typeof diagnosticCode !== 'string' ||
                    !diagnosticCode.startsWith('ai-time-machine-fix-')
                ) {
                    continue;
                }

                const fix = storedData.fixes.get(diagnosticCode);

                if (!fix) {
                    continue;
                }

                const action = new vscode.CodeAction(
                    `AI Time Machine: Apply Fix - ${fix.title}`,
                    vscode.CodeActionKind.QuickFix
                );

                action.diagnostics = [diagnostic];

                action.isPreferred = true;

                action.command = {
                    title: 'Apply Gemini Suggested Fix',
                    command: 'ai-backend-time-machine.applySuggestedFix',
                    arguments: [
                        documentUri,
                        storedData.version,
                        diagnosticCode
                    ]
                };

                actions.push(action);
            }

            return actions;
        }
    };

    context.subscriptions.push(
        vscode.languages.registerCodeActionsProvider(
            [
                { language: 'javascript', scheme: 'file' },
                { language: 'typescript', scheme: 'file' }
            ],
            quickFixProvider,
            {
                providedCodeActionKinds: [
                    vscode.CodeActionKind.QuickFix
                ]
            }
        )
    );

    // --------------------------------
    // 5. Listen for editor changes
    // --------------------------------

    const changeListener =
        vscode.workspace.onDidChangeTextDocument(event => {

            const document = event.document;

            if (
                !supportedLanguages.includes(document.languageId)
            ) {
                return;
            }

            if (document.uri.scheme !== 'file') {
                return;
            }

            const documentUri = document.uri.toString();

            // Clear old timer
            const existingTimer =
                debounceTimers.get(documentUri);

            if (existingTimer) {
                clearTimeout(existingTimer);
            }

            // Invalidate old fixes immediately
            documentFixes.delete(documentUri);
            diagnosticCollection.delete(document.uri);

            documentVersions.set(
                documentUri,
                document.version
            );

            // Wait 1.5 seconds after typing stops
            const timer = setTimeout(() => {

                debounceTimers.delete(documentUri);

                analyzeDocument(document);

            }, 1500);

            debounceTimers.set(documentUri, timer);
        });

    context.subscriptions.push(changeListener);

    // --------------------------------
    // 6. Clean up when document closes
    // --------------------------------

    const closeListener =
        vscode.workspace.onDidCloseTextDocument(document => {

            const documentUri = document.uri.toString();

            const timer = debounceTimers.get(documentUri);

            if (timer) {
                clearTimeout(timer);
                debounceTimers.delete(documentUri);
            }

            documentVersions.delete(documentUri);
            documentFixes.delete(documentUri);

            diagnosticCollection.delete(document.uri);
        });

    context.subscriptions.push(closeListener);
}

export function deactivate() {}