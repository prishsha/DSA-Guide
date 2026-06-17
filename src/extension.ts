import * as vscode from "vscode";

export function activate(context: vscode.ExtensionContext) {
  let disposable = vscode.commands.registerCommand(
    "dsamentor.helloWorld",
    () => {
      vscode.window.showInformationMessage(
        "Hello from my extension!"
      );
    }
  );

  context.subscriptions.push(disposable);
}

export function deactivate() {}