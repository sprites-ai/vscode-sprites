'use strict';

// The hosted Sprites MCP server. OAuth sign-in (VS Code handles it), no API key.
const SPRITES_MCP_URL = 'https://mcp.sprites.ai/mcp';
const SERVER_NAME = 'sprites';
const SERVER_LABEL = 'Sprites';

/** The server entry VS Code writes to mcp.json for an http server. */
function serverConfig() {
  return { name: SERVER_NAME, type: 'http', url: SPRITES_MCP_URL };
}

/** VS Code's install link: vscode:mcp/install?<url-encoded JSON>. */
function installUri(scheme = 'vscode') {
  return `${scheme}:mcp/install?${encodeURIComponent(JSON.stringify(serverConfig()))}`;
}

module.exports = { SPRITES_MCP_URL, SERVER_NAME, SERVER_LABEL, serverConfig, installUri };
