import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    let disposable = vscode.commands.registerCommand('mars.runFile', () => {
        const editor = vscode.window.activeTextEditor;
        
        if (!editor) {
            vscode.window.showErrorMessage("Please open a .mars file first!");
            return;
        }

        const filePath = editor.document.fileName;
        
        // Check if it's a Mars file
        if (!filePath.endsWith('.mars') && !filePath.endsWith('.m3')) {
            vscode.window.showErrorMessage("This is not a Mars file!");
            return;
        }

        // Get interpreter path from configuration
        const config = vscode.workspace.getConfiguration('mars');
        const interpreterPath = config.get<string>('interpreterPath') || "C:\\mars\\mars\\mars.exe";

        // Create or reuse terminal
        const terminal = vscode.window.activeTerminal || vscode.window.createTerminal("Mars");
        terminal.show();
        
        // Send command to terminal
        terminal.sendText(`& "${interpreterPath}" "${filePath}"`);
    });

    context.subscriptions.push(disposable);
}

export function deactivate() {
}