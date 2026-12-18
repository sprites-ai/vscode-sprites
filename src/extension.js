'use strict';

const vscode = require('vscode');
const { SPRITES_MCP_URL, SERVER_LABEL, installUri } = require('./server');

function activate(context) {
  const version = context.extension.packageJSON.version;

  // Registers Sprites as an MCP server VS Code starts on demand (Copilot agent mode, MCP view).
  // Needs VS Code 1.101+; older builds lack the API and use the command below instead.
  if (vscode.lm && typeof vscode.lm.registerMcpServerDefinitionProvider === 'function') {
    context.subscriptions.push(
      vscode.lm.registerMcpServerDefinitionProvider('sprites', {
        provideMcpServerDefinitions: async () => [
          new vscode.McpHttpServerDefinition(SERVER_LABEL, vscode.Uri.parse(SPRITES_MCP_URL), {}, version),
        ],
      }),
    );
  }

  context.subscriptions.push(
    // Fallback: write Sprites into the user's mcp.json through VS Code's own install flow.
    vscode.commands.registerCommand('sprites.addMcpServer', async () => {
      const scheme = vscode.env.uriScheme || 'vscode';
      const opened = await vscode.env.openExternal(vscode.Uri.parse(installUri(scheme), true));
      if (!opened) {
        await vscode.env.clipboard.writeText(SPRITES_MCP_URL);
        vscode.window.showInformationMessage(
          `Copied ${SPRITES_MCP_URL}. Run "MCP: Add Server...", choose HTTP and paste it.`,
        );
      }
    }),
    vscode.commands.registerCommand('sprites.openDocs', () =>
      vscode.env.openExternal(vscode.Uri.parse('https://www.sprites.ai/mcp')),
    ),
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
